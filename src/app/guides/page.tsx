import type { Metadata } from 'next';
import Link from 'next/link';
import GuideExplorer, { type GuideCardItem } from '@/components/GuideExplorer';
import { repairGuides } from '@/lib/repair-guides';
import { symptoms } from '@/lib/symptoms';

export const metadata: Metadata = {
    title: 'Appliance Repair Guides: Common Problems & Troubleshooting',
    description: 'Browse practical appliance repair guides for washers, dryers, refrigerators, dishwashers, ovens, ranges, freezers, and microwaves. Follow safe checks and find model-specific help.',
    alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
    const items: GuideCardItem[] = [
        ...symptoms.map((topic) => ({
            title: topic.shortTitle,
            appliance: topic.appliance || 'Appliance',
            description: topic.description,
            href: `/symptom/${topic.slug}`,
            kind: 'Symptom guide' as const,
            searchTerms: [topic.title, topic.shortTitle],
        })),
        ...repairGuides.map((guide) => ({
            title: guide.title,
            appliance: guide.appliance,
            description: guide.summary,
            href: `/guides/${guide.slug}`,
            kind: 'Repair guide' as const,
            searchTerms: guide.relatedSearches,
        })),
    ];

    const popular = [
        { title: 'Refrigerator not cooling', href: '/symptom/refrigerator-not-cooling', text: 'Temperature, airflow, condenser area, and cooling-system clues.' },
        { title: 'Washer not draining', href: '/symptom/washer-not-draining', text: 'Drain filter, hose routing, pump symptoms, and common drain codes.' },
        { title: 'Dryer not heating', href: '/symptom/dryer-not-heating', text: 'Airflow, heating circuit symptoms, and safe first checks.' },
        { title: 'Dishwasher not draining', href: '/symptom/dishwasher-not-draining', text: 'Standing water, filter blockage, drain hose, and pump clues.' },
    ];

    return (
        <main className="bg-[#f7f9fc]">
            <section className="hub-hero">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                    <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300"><Link href="/" className="hover:text-emerald-300">Home</Link><span className="mx-2">/</span><span className="font-bold text-white">Repair guides</span></nav>
                    <div className="mt-8 max-w-3xl">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-300">FixCodeDB repair library</p>
                        <h1 className="mt-3 text-4xl font-black tracking-[-0.045em] text-white sm:text-6xl">Appliance troubleshooting guides that start with the symptom.</h1>
                        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">Find practical first checks for common appliance problems, understand what the results mean, and know when a repair is no longer a safe DIY job.</p>
                        <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold text-slate-200">
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">{items.length} symptom and repair guides</span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Interactive checklists</span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Video resources</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <section aria-labelledby="popular-heading">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="section-kicker">Common starting points</p>
                            <h2 id="popular-heading" className="mt-2 text-2xl font-black tracking-tight text-slate-950">Popular appliance problems</h2>
                        </div>
                        <Link href="/#diagnostic-search" className="text-xs font-extrabold text-emerald-700 hover:text-emerald-900">Search error codes →</Link>
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {popular.map((item) => (
                            <Link key={item.href} href={item.href} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg">
                                <h3 className="font-black text-slate-950">{item.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                                <span className="mt-4 inline-block text-xs font-extrabold text-emerald-700">Read guide →</span>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="mt-12" aria-labelledby="all-guides-heading">
                    <p className="section-kicker">Search the library</p>
                    <h2 id="all-guides-heading" className="mb-5 mt-2 text-2xl font-black tracking-tight text-slate-950">Find a guide for your appliance</h2>
                    <GuideExplorer items={items} />
                </section>

                <section className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6">
                    <h2 className="text-lg font-black text-slate-950">A note about repair safety</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-700">These guides focus on visible, user-level checks. Unplug or isolate an appliance before any permitted cleaning or inspection that requires access; never bypass safety interlocks. Gas, refrigerant, microwave high-voltage, and live electrical work should be left to qualified professionals.</p>
                    <Link href="/safety" className="mt-3 inline-block text-xs font-extrabold text-amber-900 underline underline-offset-4">Read the safety guide</Link>
                </section>
            </div>
        </main>
    );
}
