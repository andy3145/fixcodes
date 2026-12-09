import { getRepairGuide } from '@/lib/repair-guides';

export const revalidate = 86400;

function escapeXml(value: string) {
    const entities: Record<string, string> = {
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
    };
    return value.replace(/[<>&"']/g, (character) => entities[character] ?? character);
}

function wrapTitle(value: string, maxLength = 34) {
    const words = value.split(/\s+/);
    const lines: string[] = [];
    let line = '';

    for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (candidate.length > maxLength && line) {
            lines.push(line);
            line = word;
        } else {
            line = candidate;
        }
    }
    if (line) lines.push(line);
    return lines.slice(0, 3);
}

function applianceIllustration(appliance: string) {
    const name = appliance.toLowerCase();
    if (name.includes('washer') || name.includes('dishwasher') || name.includes('dryer') || name.includes('freezer')) {
        return `<rect x="0" y="0" width="190" height="230" rx="18" fill="#fff" stroke="#0f766e" stroke-width="8"/><rect x="18" y="20" width="154" height="28" rx="6" fill="#d1fae5"/><circle cx="95" cy="137" r="63" fill="#ecfeff" stroke="#0f766e" stroke-width="9"/><circle cx="95" cy="137" r="39" fill="#bae6fd" stroke="#0f766e" stroke-width="5"/><circle cx="145" cy="34" r="5" fill="#059669"/>`;
    }
    if (name.includes('refrigerator') || name.includes('ice maker')) {
        return `<rect x="18" y="0" width="154" height="230" rx="16" fill="#fff" stroke="#0f766e" stroke-width="8"/><path d="M18 108H172" stroke="#0f766e" stroke-width="7"/><path d="M145 36V84M145 130V198" stroke="#0f766e" stroke-width="8" stroke-linecap="round"/>`;
    }
    if (name.includes('oven') || name.includes('range') || name.includes('microwave') || name.includes('air fryer')) {
        return `<rect x="0" y="0" width="190" height="230" rx="18" fill="#fff" stroke="#0f766e" stroke-width="8"/><rect x="18" y="18" width="154" height="34" rx="7" fill="#d1fae5"/><circle cx="45" cy="35" r="7" fill="#059669"/><circle cx="95" cy="35" r="7" fill="#059669"/><circle cx="145" cy="35" r="7" fill="#059669"/><rect x="20" y="72" width="150" height="135" rx="10" fill="#ecfeff" stroke="#0f766e" stroke-width="6"/>`;
    }
    if (name.includes('furnace') || name.includes('air conditioner') || name.includes('dehumidifier') || name.includes('heat pump')) {
        return `<rect x="0" y="0" width="190" height="230" rx="18" fill="#fff" stroke="#0f766e" stroke-width="8"/><rect x="22" y="25" width="146" height="180" rx="10" fill="#ecfeff" stroke="#0f766e" stroke-width="5"/><path d="M42 58H148M42 78H148M42 98H148M42 118H148M42 138H148M42 158H148M42 178H148" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>`;
    }
    if (name.includes('water heater') || name.includes('sump pump')) {
        return `<rect x="30" y="8" width="130" height="214" rx="55" fill="#fff" stroke="#0f766e" stroke-width="8"/><path d="M65 8V-12H125V8M95 222V242" stroke="#0f766e" stroke-width="8" stroke-linecap="round"/><path d="M58 76H132M58 98H132" stroke="#bae6fd" stroke-width="8" stroke-linecap="round"/>`;
    }
    if (name.includes('garage door')) {
        return `<rect x="0" y="15" width="190" height="200" rx="12" fill="#fff" stroke="#0f766e" stroke-width="8"/><path d="M12 70H178M12 125H178M12 180H178" stroke="#0f766e" stroke-width="7"/><path d="M95 15V215" stroke="#d1fae5" stroke-width="5"/>`;
    }
    if (name.includes('vacuum')) {
        return `<path d="M55 30Q95 0 135 30L150 130Q150 160 120 160H70Q40 160 40 130Z" fill="#fff" stroke="#0f766e" stroke-width="8"/><path d="M92 160V210L160 226" stroke="#0f766e" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="95" cy="80" r="24" fill="#d1fae5" stroke="#0f766e" stroke-width="6"/>`;
    }
    if (name.includes('coffee maker')) {
        return `<path d="M38 24H152L140 125H50Z" fill="#fff" stroke="#0f766e" stroke-width="8"/><rect x="28" y="130" width="134" height="84" rx="14" fill="#ecfeff" stroke="#0f766e" stroke-width="8"/><path d="M75 130V178Q95 198 115 178V130" fill="#bae6fd" stroke="#0f766e" stroke-width="5"/>`;
    }
    if (name.includes('garbage disposal')) {
        return `<path d="M38 25H152L140 85H50Z" fill="#d1fae5" stroke="#0f766e" stroke-width="8"/><rect x="48" y="85" width="94" height="130" rx="22" fill="#fff" stroke="#0f766e" stroke-width="8"/><circle cx="95" cy="145" r="30" fill="#ecfeff" stroke="#0f766e" stroke-width="6"/><path d="M70 145H120M95 120V170" stroke="#0f766e" stroke-width="5"/>`;
    }
    return `<rect x="12" y="15" width="166" height="200" rx="18" fill="#fff" stroke="#0f766e" stroke-width="8"/><rect x="32" y="38" width="126" height="26" rx="7" fill="#d1fae5"/><circle cx="95" cy="135" r="52" fill="#ecfeff" stroke="#0f766e" stroke-width="8"/>`;
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guide = getRepairGuide(slug);
    if (!guide) return new Response('Not found', { status: 404 });

    const titleLines = wrapTitle(guide.title);
    const titleMarkup = titleLines.map((line, index) =>
        `<text x="470" y="${268 + index * 58}" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="800" fill="#0f172a">${escapeXml(line)}</text>`
    ).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(guide.title)}</title>
  <desc id="desc">Original FixCodeDB illustration for ${escapeXml(guide.appliance)} troubleshooting.</desc>
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8fafc"/><stop offset="1" stop-color="#ecfdf5"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#0f172a" flood-opacity=".12"/></filter></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1070" cy="65" r="220" fill="#d1fae5" opacity=".7"/>
  <circle cx="80" cy="610" r="210" fill="#ccfbf1" opacity=".55"/>
  <rect x="66" y="60" width="1068" height="510" rx="34" fill="#fff" filter="url(#shadow)"/>
  <rect x="108" y="104" width="270" height="420" rx="28" fill="#f0fdfa"/>
  <g transform="translate(148 192) scale(1.18)"><g>${applianceIllustration(guide.appliance)}</g></g>
  <rect x="470" y="145" width="280" height="42" rx="21" fill="#d1fae5"/>
  <text x="610" y="173" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="800" letter-spacing="2" fill="#047857">${escapeXml(guide.appliance.toUpperCase())}</text>
  ${titleMarkup}
  <text x="470" y="470" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#475569">Clear steps · Likely causes · Safety-first checks</text>
  <rect x="470" y="505" width="190" height="7" rx="4" fill="#10b981"/>
  <text x="470" y="545" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#047857">FIXCODEDB.COM</text>
</svg>`;

    return new Response(svg, {
        headers: {
            'Content-Type': 'image/svg+xml; charset=utf-8',
            'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
            'X-Content-Type-Options': 'nosniff',
        },
    });
}
