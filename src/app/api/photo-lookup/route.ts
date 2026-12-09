import { NextResponse } from 'next/server';
import { canonicalCodes } from '@/lib/codes';
import { repairGuides } from '@/lib/repair-guides';
import { codeHref } from '@/lib/slug';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const requestCounts = new Map<string, { count: number; resetAt: number }>();
const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

type VisionResult = {
    appliance?: unknown;
    brand?: unknown;
    model_number?: unknown;
    error_code?: unknown;
    confidence?: unknown;
    search_terms?: unknown;
};

function cleanText(value: unknown, max = 100): string | null {
    if (typeof value !== 'string') return null;
    const clean = value.replace(/[\u0000-\u001f\u007f]/g, '').trim();
    return clean ? clean.slice(0, max) : null;
}

function normalized(value: string): string {
    return value.toLocaleLowerCase().replace(/[^a-z0-9]/g, '');
}

function makeMatches(result: {
    appliance: string | null;
    brand: string | null;
    errorCode: string | null;
    searchTerms: string[];
}) {
    const codeMatches = result.errorCode
        ? canonicalCodes.filter((item) => {
            const codeMatch = normalized(item.code) === normalized(result.errorCode!) ||
                (item.aliasCodes ?? []).some((alias) => normalized(alias) === normalized(result.errorCode!));
            const brandMatch = !result.brand || normalized(item.brand).includes(normalized(result.brand)) || normalized(result.brand).includes(normalized(item.brand));
            const applianceMatch = !result.appliance || normalized(item.appliance).includes(normalized(result.appliance)) ||
                normalized(result.appliance).includes(normalized(item.appliance));
            return codeMatch && brandMatch && applianceMatch;
        }).slice(0, 5).map((item) => ({
            type: 'code' as const,
            label: `${item.brand} · ${item.appliance} · ${item.code}`,
            detail: item.description,
            href: codeHref(item.brand, item.appliance, item.code),
        }))
        : [];

    if (codeMatches.length) return codeMatches;

    const terms = result.searchTerms.map(normalized).filter((term) => term.length > 2);
    const guideMatches = repairGuides
        .map((guide) => {
            const applianceMatch = !result.appliance ||
                normalized(guide.appliance).includes(normalized(result.appliance)) ||
                normalized(result.appliance).includes(normalized(guide.appliance));
            if (!applianceMatch) return { guide, score: -1 };
            const haystack = normalized([guide.title, guide.summary, guide.intro, ...guide.relatedSearches].join(' '));
            const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
            return { guide, score };
        })
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(({ guide }) => ({
            type: 'guide' as const,
            label: guide.title,
            detail: guide.summary,
            href: `/guides/${guide.slug}`,
        }));

    return guideMatches;
}

export async function POST(request: Request) {
    const origin = request.headers.get('origin');
    if (origin) {
        try {
            if (new URL(origin).origin !== new URL(request.url).origin) {
                return NextResponse.json({ error: 'This request is not allowed.' }, { status: 403 });
            }
        } catch {
            return NextResponse.json({ error: 'This request is not allowed.' }, { status: 403 });
        }
    }

    const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const now = Date.now();
    const currentLimit = requestCounts.get(forwardedFor);
    if (currentLimit && currentLimit.resetAt > now && currentLimit.count >= 5) {
        return NextResponse.json({ error: 'Too many photo lookups. Please wait a few minutes and try again.' }, { status: 429 });
    }
    if (!currentLimit || currentLimit.resetAt <= now) {
        requestCounts.set(forwardedFor, { count: 1, resetAt: now + 10 * 60 * 1000 });
    } else {
        currentLimit.count += 1;
    }

    // Per-instance only: configure a durable Vercel/edge rate limit before
    // promoting photo lookup to high-volume use.
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        return NextResponse.json(
            { error: 'Photo lookup is not connected yet. Please use the search box while this feature is being configured.' },
            { status: 503 },
        );
    }

    let formData: FormData;
    try {
        formData = await request.formData();
    } catch {
        return NextResponse.json({ error: 'Could not read that upload. Please choose a JPG, PNG, or WebP photo.' }, { status: 400 });
    }

    const image = formData.get('image');
    if (!(image instanceof File)) {
        return NextResponse.json({ error: 'Choose a photo before continuing.' }, { status: 400 });
    }
    if (!allowedTypes.has(image.type)) {
        return NextResponse.json({ error: 'Use a JPG, PNG, or WebP image.' }, { status: 415 });
    }
    if (image.size < 1 || image.size > MAX_IMAGE_BYTES) {
        return NextResponse.json({ error: 'The prepared image must be smaller than 4 MB.' }, { status: 413 });
    }

    try {
        const base64 = Buffer.from(await image.arrayBuffer()).toString('base64');
        const dataUrl = `data:${image.type};base64,${base64}`;
        const prompt = `Read this appliance photo for FixCodeDB, an independent appliance troubleshooting reference. Identify only details clearly visible in the image. This is not a repair diagnosis. Do not infer an internal fault, recommend replacing a part, or invent a code/model. If text is unclear, return null for that field. Normalize the appliance to a common type such as Washer, Dryer, Refrigerator, Dishwasher, Oven, Range, Microwave, HVAC, Water Heater, or Other. Return JSON with exactly these keys: appliance (string or null), brand (string or null), model_number (string or null), error_code (string or null; only a clearly visible display code), confidence (number from 0 to 1 reflecting how clearly the visible details were read), search_terms (array of 2 to 5 short plain-language terms that describe visible symptoms or the appliance). Never guess serial numbers. Do not return personal information. If the photo is unrelated to an appliance or too unclear, use null fields and an empty search_terms array.`;

        const upstream = await fetch('https://api.openai.com/v1/responses', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'gpt-5.4-mini',
                store: false,
                max_output_tokens: 350,
                input: [{
                    role: 'user',
                    content: [
                        { type: 'input_text', text: prompt },
                        { type: 'input_image', image_url: dataUrl, detail: 'high' },
                    ],
                }],
                text: { format: { type: 'json_object' } },
            }),
            cache: 'no-store',
            signal: AbortSignal.timeout(45000),
        });

        if (!upstream.ok) {
            return NextResponse.json({ error: 'The image reader could not process this photo right now. Please try again or search by code.' }, { status: 502 });
        }

        const payload = await upstream.json() as {
            output_text?: string;
            output?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
        };
        const outputText = payload.output_text ?? payload.output
            ?.filter((item) => item.type === 'message')
            .flatMap((item) => item.content ?? [])
            .find((item) => item.type === 'output_text')?.text;
        if (typeof outputText !== 'string') {
            return NextResponse.json({ error: 'We could not read the analysis result. Try a clearer photo.' }, { status: 502 });
        }

        const parsed = JSON.parse(outputText) as VisionResult;
        const appliance = cleanText(parsed.appliance, 50);
        const brand = cleanText(parsed.brand, 60);
        const modelNumber = cleanText(parsed.model_number, 80);
        const errorCode = cleanText(parsed.error_code, 40);
        const confidence = typeof parsed.confidence === 'number'
            ? Math.min(1, Math.max(0, parsed.confidence))
            : 0;
        const searchTerms = Array.isArray(parsed.search_terms)
            ? parsed.search_terms.map((term) => cleanText(term, 60)).filter((term): term is string => Boolean(term)).slice(0, 5)
            : [];

        const matches = makeMatches({ appliance, brand, errorCode, searchTerms });
        const query = [errorCode, brand, appliance, modelNumber, ...searchTerms].filter(Boolean).join(' ').slice(0, 180);
        const searchUrl = query ? `/?q=${encodeURIComponent(query)}#diagnostic-search` : null;

        return NextResponse.json({
            detected: {
                appliance,
                brand,
                model_number: modelNumber,
                error_code: errorCode,
                confidence,
            },
            matches,
            searchUrl,
            note: confidence >= 0.75
                ? 'These are library matches based on visible text and appliance details—not a confirmed diagnosis. Verify the model and code before taking action.'
                : 'Some details may be unclear or misread. Treat these as possible matches only and verify the code and model on the appliance.',
        }, {
            headers: {
                'Cache-Control': 'no-store, max-age=0',
                'X-Content-Type-Options': 'nosniff',
            },
        });
    } catch {
        return NextResponse.json({ error: 'Photo lookup is temporarily unavailable. Try again or search by code or symptom.' }, { status: 500 });
    }
}
