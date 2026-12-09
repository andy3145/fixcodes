import type { Metadata } from 'next';
import Link from 'next/link';
import GuideExplorer, { type GuideCardItem } from '@/components/GuideExplorer';
import { repairGuides } from '@/lib/repair-guides';
import { symptoms } from '@/lib/symptoms';

export const metadata: Metadata = {
    title: 'Home Appliance & Equipment Troubleshooting Guides | FixCodeDB',
    description: 'Find clear troubleshooting help for refrigerators, dishwashers, ovens, washers, dryers, air conditioners, furnaces, water heaters, garage door openers, vacuums, and more.',
    alternates: { canonical: '/guides' },
    openGraph: { title: 'Home Appliance & Equipment Troubleshooting Guides', description: 'Practical first checks, repair safety advice, and troubleshooting guides for everyday home equipment.', url: 'https://www.fixcodedb.com/guides', siteName: 'FixCodeDB', type: 'website' },
};

const categories = [
    { title: 'Kitchen', terms: ['Refrigerator', 'Dishwasher', 'Oven', 'Microwave', 'Garbage disposal', 'Coffee maker', 'Air fryer'] },
    { title: 'Laundry', terms: ['Washer', 'Dryer'] },
    { title: 'Heating, cooling & air quality', terms: ['Air conditioner', 'Furnace', 'Dehumidifier'] },
    { title: 'Plumbing & water', terms: ['Water heater', 'Sump pump'] },
    { title: 'Home & cleaning equipment', terms: ['Garage door opener', 'Vacuum cleaner'] },
];

export default async function GuidesPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
    const params = await searchParams;
    const initialQuery = typeof params.q === 'string' ? params.q : '';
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
        { title: 'Refrigerator not cooling', href: '/symptom/refrigerator-not-cooling', text: 'Cooling problems, airflow, and temperature checks.' },
        { title: 'Dishwasher smells bad', href: '/guides/dishwasher-smells-bad', text: 'Filters, standing water, and drain odors.' },
        { title: 'Oven not heating', href: '/guides/oven-not-heating', text: 'Settings, power, and safe first checks.' },
        { title: 'Air conditioner not cooling', href: '/guides/air-conditioner-not-cooling', text: 'Thermostats, filters, and airflow.' },
        { title: 'Water heater no hot water', href: '/guides/water-heater-no-hot-water', text: 'Common causes for gas and electric models.' },
        { title: 'Garage door opener not working', href: '/guides/garage-door-opener-not-working', text: 'Remote, power, and safety sensor checks.' },
    ];

    return (
        <main className="bg-[#f7f9fc]">
            <section className="hub-hero">
                <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8">
                    <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300"><Link href="/" className="hover:text-emerald-300">Home</Link><span className="mx-2">/</span><span className="font-bold text-white">Troubleshooting guides</span></nav>
                    <div className="mt-7 max-w-3xl">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-300">The FixCodeDB repair library</p>
                        <h1 className="mt-2 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">Find out why it stopped working.</h1>
                        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">Straightforward troubleshooting for the appliances and home equipment you use every day. Start with the symptom, try safe checks, and know when to call a professional.</p>
                        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-200">
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">{items.length} guides</span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Simple step-by-step checks</span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">Safety-first advice</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
                <section aria-labelledby="popular-heading">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="section-kicker">Quick starting points</p>
                            <h2 id="popular-heading" className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Common home repair problems</h2>
                        </div>
                        <Link href="/#diagnostic-search" className="text-xs font-extrabold text-emerald-700 hover:text-emerald-900">Look up an error code →</Link>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {popular.map((item) => (
                            <Link key={item.href} href={item.href} className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
                                <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-emerald-800">{item.title}</h3>
                                <p className="mt-1 text-xs leading-5 text-slate-600">{item.text}</p>
                                <span className="mt-3 inline-block text-xs font-bold text-emerald-700">View troubleshooting steps →</span>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="mt-10 grid gap-4 md:grid-cols-2" aria-label="More repair resources">
                    <Link href="/equipment" className="group rounded-2xl border border-emerald-100 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg">
                        <p className="text-[10px] font-black uppercase tracking-[.14em] text-emerald-700">Equipment directory</p>
                        <h2 className="mt-2 text-xl font-black text-slate-950 group-hover:text-emerald-800">Browse 16 more appliance & home-equipment hubs</h2>
                        <p className="mt-2 text-sm leading-6 text-slate-600">Freezers, ice makers, water heaters, sump pumps, garage door openers, vacuums, air quality equipment, and more.</p>
                        <span className="mt-4 inline-flex text-xs font-extrabold text-emerald-700">Explore equipment →</span>
                    </Link>
                    <Link href="/tools" className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg">
                        <p className="text-[10px] font-black uppercase tracking-[.14em] text-emerald-700">Tool buying guides</p>
                        <h2 className="mt-2 text-xl font-black text-slate-950 group-hover:text-emerald-800">Compare 17 repair tools & instruments</h2>
                        <p className="mt-2 text-sm leading-6 text-slate-600">Meters, hand tools, inspection equipment, thermometers, plumbing tools, and cleanup gear—with safe-use limitations.</p>
                        <span className="mt-4 inline-flex text-xs font-extrabold text-emerald-700">Explore tools →</span>
                    </Link>
                </section>

                <section className="mt-10" aria-labelledby="categories-heading">
                    <p className="section-kicker">Browse by area of the home</p>
                    <h2 id="categories-heading" className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">What are you troubleshooting?</h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {categories.map((category) => {
                            const matches = items.filter((item) => category.terms.some((term) => item.appliance.toLowerCase().includes(term.toLowerCase())));
                            return (
                                <section key={category.title} className="rounded-xl border border-slate-200 bg-white p-4">
                                    <h3 className="text-sm font-black text-slate-900">{category.title}</h3>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {category.terms.map((term) => {
                                            const count = items.filter((item) => item.appliance.toLowerCase().includes(term.toLowerCase())).length;
                                            if (!count) return null;
                                            return <Link key={term} href={`/guides?q=${encodeURIComponent(term)}#all-guides`} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800">{term} <span className="text-slate-400">{count}</span></Link>;
                                        })}
                                    </div>
                                    <p className="mt-3 text-[11px] text-slate-500">{matches.length} related troubleshooting {matches.length === 1 ? 'guide' : 'guides'}</p>
                                </section>
                            );
                        })}
                    </div>
                </section>

                <section id="all-guides" className="mt-10 scroll-mt-24" aria-labelledby="all-guides-heading">
                    <p className="section-kicker">Search all topics</p>
                    <h2 id="all-guides-heading" className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Find a specific problem or appliance</h2>
                    <p className="mt-2 mb-4 max-w-2xl text-sm leading-6 text-slate-600">Search by appliance, symptom, or the way you would describe the problem. You can narrow the results by appliance type.</p>
                    <GuideExplorer key={initialQuery} items={items} initialQuery={initialQuery} />
                </section>

                <section className="mt-9 rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h2 className="text-sm font-black text-slate-950">Repair safety matters</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-700">These guides focus on user-level checks. Gas, refrigerant, microwave high-voltage, live electrical, and high-tension mechanical repairs should be handled by qualified professionals.</p>
                    <Link href="/safety" className="mt-2 inline-block text-xs font-extrabold text-amber-900 underline underline-offset-4">Read the safety guide</Link>
                </section>
            </div>
        </main>
    );
}
