import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RepairChecklist from '@/components/RepairChecklist';
import { getRepairGuide, repairGuides } from '@/lib/repair-guides';
import { canonicalCodes } from '@/lib/codes';
import { codeHref } from '@/lib/slug';

const SITE_URL = 'https://www.fixcodedb.com';

export function generateStaticParams() {
    return repairGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const guide = getRepairGuide(slug);
    if (!guide) return { title: 'Repair guide not found' };
    return {
        title: guide.title,
        description: guide.summary,
        alternates: { canonical: `/guides/${guide.slug}` },
        openGraph: { type: 'article', title: guide.title, description: guide.summary, url: `${SITE_URL}/guides/${guide.slug}` },
    };
}

export default async function RepairGuidePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guide = getRepairGuide(slug);
    if (!guide) notFound();

    const relatedCodes = canonicalCodes
        .filter((item) => item.appliance.toLowerCase().includes(guide.appliance.split(/[ &]/)[0].toLowerCase()))
        .slice(0, 6);
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.summary,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/guides/${guide.slug}` },
        author: { '@type': 'Organization', name: 'FixCodeDB', url: `${SITE_URL}/about` },
        publisher: { '@type': 'Organization', name: 'FixCodeDB', url: SITE_URL },
        about: [guide.appliance, ...guide.relatedSearches],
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
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                    <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300"><Link href="/" className="hover:text-emerald-300">Home</Link><span className="mx-2">/</span><Link href="/guides" className="hover:text-emerald-300">Repair guides</Link><span className="mx-2">/</span><span className="font-bold text-white">{guide.appliance}</span></nav>
                    <div className="mt-7 max-w-4xl">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-300">{guide.appliance} troubleshooting</p>
                        <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">{guide.title}</h1>
                        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{guide.summary}</p>
                        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-200">
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Step-by-step checks</span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Model-specific cautions</span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Updated December 2026</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
                <article className="min-w-0 space-y-6">
                    <section className="surface-card p-6 sm:p-7">
                        <p className="text-xs font-black uppercase tracking-[0.15em] text-emerald-700">Quick answer</p>
                        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">What to check first</h2>
                        <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">{guide.quickAnswer}</p>
                    </section>

                    <section className="surface-card p-6 sm:p-7">
                        <p className="text-xs font-black uppercase tracking-[0.15em] text-emerald-700">Understand the symptom</p>
                        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Why this problem happens</h2>
                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{guide.intro}</p>
                    </section>

                    <RepairChecklist checks={guide.checks} />

                    <section className="surface-card p-6 sm:p-7">
                        <p className="text-xs font-black uppercase tracking-[0.15em] text-emerald-700">Likely causes</p>
                        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">What may be behind the problem</h2>
                        <ol className="mt-5 space-y-3">
                            {guide.causes.map((cause, index) => <li key={cause} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-xs font-black text-white">{index + 1}</span><span className="pt-0.5 text-sm font-semibold leading-6 text-slate-700">{cause}</span></li>)}
                        </ol>
                    </section>

                    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                        <p className="text-xs font-black uppercase tracking-[0.15em] text-amber-800">Know when to stop</p>
                        <h2 className="mt-2 text-xl font-black text-slate-950">When to call a qualified technician</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-700">{guide.stopWhen}</p>
                    </section>

                    <section className="surface-card p-6 sm:p-7">
                        <p id="video" className="text-xs font-black uppercase tracking-[0.15em] text-emerald-700">Video learning</p>
                        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Watch a model-specific walkthrough</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-600">Video demonstrations can help with visual identification. Choose a result from the manufacturer or a qualified repair educator, then confirm it matches your exact model. FixCodeDB links to YouTube search results; videos remain on their original channels.</p>
                        <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700">Find video guides on YouTube <span aria-hidden="true">↗</span></a>
                    </section>

                    {guide.faqs.length > 0 && (
                        <section className="surface-card p-6 sm:p-7">
                            <p className="text-xs font-black uppercase tracking-[0.15em] text-emerald-700">Common questions</p>
                            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Frequently asked questions</h2>
                            <div className="mt-5 divide-y divide-slate-100">
                                {guide.faqs.map((faq) => <details key={faq.question} className="group py-4 first:pt-0 last:pb-0"><summary className="cursor-pointer list-none pr-6 text-sm font-extrabold text-slate-900 marker:hidden">{faq.question}<span className="float-right text-emerald-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p></details>)}
                            </div>
                        </section>
                    )}

                    {relatedCodes.length > 0 && (
                        <section className="surface-card p-6 sm:p-7">
                            <p className="text-xs font-black uppercase tracking-[0.15em] text-emerald-700">Related diagnostics</p>
                            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Look up an error code</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">If your appliance displays a code, use the exact code and model to narrow the diagnosis.</p>
                            <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                {relatedCodes.map((item) => <Link key={item.id} href={codeHref(item.brand, item.appliance, item.code)} className="rounded-xl border border-slate-200 p-3 transition hover:border-emerald-300 hover:bg-emerald-50/40"><span className="block text-xs font-bold text-slate-500">{item.brand} · {item.appliance}</span><span className="mt-1 block font-mono text-sm font-black text-slate-950">Code {item.code}</span></Link>)}
                            </div>
                        </section>
                    )}
                </article>

                <aside className="space-y-4">
                    <div className="surface-card p-5">
                        <p className="text-xs font-black uppercase tracking-wider text-emerald-700">In this guide</p>
                        <nav className="mt-3 space-y-2 text-sm font-bold text-slate-700" aria-label="On this page">
                            <a className="block hover:text-emerald-700" href="#top">Quick answer</a>
                            <a className="block hover:text-emerald-700" href="#checklist-heading">Interactive checks</a>
                            <a className="block hover:text-emerald-700" href="#video">Video guides</a>
                        </nav>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <p className="text-xs font-black uppercase tracking-wider text-slate-500">Need an error code?</p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">Search the brand, appliance, and code to find a dedicated diagnostic page.</p>
                        <Link href="/#diagnostic-search" className="mt-4 inline-flex rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700">Search error codes</Link>
                    </div>
                    <p className="px-1 text-xs leading-5 text-slate-500">Affiliate disclosure: Some diagnostic pages may include affiliate links. Purchases through qualifying links may earn FixCodeDB a commission at no extra cost to you.</p>
                </aside>
            </div>
        </main>
    );
}
