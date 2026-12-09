import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RepairChecklist from '@/components/RepairChecklist';
import { getRepairGuide, repairGuides } from '@/lib/repair-guides';
import { canonicalCodes } from '@/lib/codes';
import { codeHref } from '@/lib/slug';

const SITE_URL = 'https://www.fixcodedb.com';

function guideImageUrl(slug: string) {
    return `${SITE_URL}/guides/${slug}/image`;
}

export function generateStaticParams() {
    return repairGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const guide = getRepairGuide(slug);
    if (!guide) return { title: 'Repair guide not found', robots: { index: false, follow: true } };

    const image = { url: guideImageUrl(guide.slug), width: 1200, height: 630, alt: `Illustration for ${guide.title}` };
    return {
        title: guide.title,
        description: guide.summary,
        alternates: { canonical: `/guides/${guide.slug}` },
        openGraph: {
            type: 'article',
            title: guide.title,
            description: guide.summary,
            url: `${SITE_URL}/guides/${guide.slug}`,
            siteName: 'FixCodeDB',
            images: [image],
        },
        twitter: {
            card: 'summary_large_image',
            title: guide.title,
            description: guide.summary,
            images: [image],
        },
    };
}

export default async function RepairGuidePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guide = getRepairGuide(slug);
    if (!guide) notFound();

    const imageUrl = guideImageUrl(guide.slug);
    const relatedCodes = canonicalCodes
        .filter((item) => item.appliance.toLowerCase().includes(guide.appliance.split(/[ &]/)[0].toLowerCase()))
        .slice(0, 4);
    const relatedGuides = repairGuides
        .filter((item) => item.slug !== guide.slug && (item.appliance === guide.appliance || item.relatedSearches.some((term) => guide.relatedSearches.some((search) => search.split(' ')[0] === term.split(' ')[0]))))
        .slice(0, 3);
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.summary,
        image: imageUrl,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/guides/${guide.slug}` },
        author: { '@type': 'Organization', name: 'FixCodeDB', url: `${SITE_URL}/about` },
        publisher: { '@type': 'Organization', name: 'FixCodeDB', url: SITE_URL },
        about: [guide.appliance, ...guide.relatedSearches],
        ...(guide.updatedAt ? { dateModified: guide.updatedAt } : {}),
    };
    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Repair guides', item: `${SITE_URL}/guides` },
            { '@type': 'ListItem', position: 3, name: guide.title, item: `${SITE_URL}/guides/${guide.slug}` },
        ],
    };
    const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(guide.videoSearch)}`;

    return (
        <main id="top" className="bg-[#f7f9fc]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <section className="hub-hero">
                <div className="mx-auto max-w-5xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
                    <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300">
                        <Link href="/" className="hover:text-emerald-300">Home</Link><span className="mx-2">/</span>
                        <Link href="/guides" className="hover:text-emerald-300">Repair guides</Link><span className="mx-2">/</span>
                        <span className="font-bold text-white">{guide.appliance}</span>
                    </nav>
                    <p className="mt-6 text-xs font-black uppercase tracking-[0.15em] text-emerald-300">{guide.appliance} troubleshooting</p>
                    <h1 className="mt-2 max-w-4xl text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">{guide.title}</h1>
                    <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{guide.summary}</p>
                    <p className="mt-4 text-xs font-semibold text-slate-400">Independent troubleshooting information · Always confirm steps in your model's manual</p>
                </div>
            </section>

            <div className="mx-auto max-w-5xl space-y-5 px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
                <article className="space-y-5">
                    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <Image
                            src={imageUrl}
                            alt={`Illustration for ${guide.title}`}
                            width={1200}
                            height={630}
                            priority
                            unoptimized
                            className="h-auto w-full"
                        />
                        <figcaption className="px-4 py-2 text-xs text-slate-500">
                            Original FixCodeDB illustration for this troubleshooting topic.
                        </figcaption>
                    </figure>

                    <section className="surface-card border-l-4 border-l-emerald-500 p-5 sm:p-6">
                        <p className="text-xs font-black uppercase tracking-[0.14em] text-emerald-700">Start here</p>
                        <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950">Quick answer</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">{guide.quickAnswer}</p>
                        <details className="mt-4 border-t border-slate-100 pt-3">
                            <summary className="cursor-pointer text-sm font-bold text-slate-700">Why this problem happens</summary>
                            <p className="mt-3 text-sm leading-7 text-slate-600">{guide.intro}</p>
                        </details>
                    </section>

                    <RepairChecklist checks={guide.checks} />

                    <details className="surface-card p-5 sm:p-6">
                        <summary className="cursor-pointer text-base font-black text-slate-900">Common causes</summary>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                            {guide.causes.map((cause) => <li key={cause} className="rounded-lg bg-slate-50 px-3 py-2.5 text-sm leading-6 text-slate-700">{cause}</li>)}
                        </ul>
                    </details>

                    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                        <p className="text-xs font-black uppercase tracking-[0.14em] text-amber-800">Safety first</p>
                        <h2 className="mt-1 text-lg font-black text-slate-950">When to stop and call a professional</h2>
                        <p className="mt-2 text-sm leading-7 text-slate-700">{guide.stopWhen}</p>
                    </section>

                    {guide.faqs.length > 0 && (
                        <section className="surface-card p-5 sm:p-6">
                            <h2 className="text-lg font-black text-slate-950">Common questions</h2>
                            <div className="mt-2 divide-y divide-slate-100">
                                {guide.faqs.map((faq) => <details key={faq.question} className="py-3">
                                    <summary className="cursor-pointer text-sm font-bold text-slate-800">{faq.question}</summary>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
                                </details>)}
                            </div>
                        </section>
                    )}

                    <details className="surface-card p-5 sm:p-6">
                        <summary className="cursor-pointer text-sm font-extrabold text-slate-800">Find a video walkthrough</summary>
                        <p className="mt-3 text-sm leading-6 text-slate-600">Choose a manufacturer or qualified repair educator, and confirm the demonstration matches your exact model. Videos stay on their original channels.</p>
                        <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-lg bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700">Search YouTube videos ↗</a>
                    </details>

                    {relatedCodes.length > 0 && (
                        <section className="surface-card p-5 sm:p-6">
                            <h2 className="text-lg font-black text-slate-950">Related error codes</h2>
                            <p className="mt-1 text-sm text-slate-600">If your appliance shows a code, look it up using the exact model number.</p>
                            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                {relatedCodes.map((item) => <Link key={item.id} href={codeHref(item.brand, item.appliance, item.code)} className="rounded-lg border border-slate-200 p-3 transition hover:border-emerald-300 hover:bg-emerald-50/40"><span className="block text-xs font-bold text-slate-500">{item.brand} · {item.appliance}</span><span className="mt-1 block font-mono text-sm font-black text-slate-950">Code {item.code}</span></Link>)}
                            </div>
                        </section>
                    )}

                    {relatedGuides.length > 0 && (
                        <section>
                            <h2 className="text-lg font-black text-slate-950">Related troubleshooting guides</h2>
                            <div className="mt-3 grid gap-3 sm:grid-cols-3">
                                {relatedGuides.map((item) => <Link key={item.slug} href={`/guides/${item.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"><span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">{item.appliance}</span><span className="mt-1 block text-sm font-extrabold text-slate-900">{item.title}</span></Link>)}
                            </div>
                        </section>
                    )}
                </article>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs">
                    <Link href="/guides" className="font-extrabold text-emerald-700 hover:text-emerald-900">← Browse all repair guides</Link>
                    <Link href="/safety" className="font-bold text-slate-500 hover:text-slate-900">Repair safety information</Link>
                </div>
                <p className="text-xs leading-5 text-slate-500">FixCodeDB is an independent informational resource and is not affiliated with appliance manufacturers. Some pages may contain affiliate links; qualifying purchases may earn a commission at no additional cost to you.</p>
            </div>
        </main>
    );
}
