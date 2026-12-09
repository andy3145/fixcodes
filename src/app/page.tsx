import type { Metadata } from 'next';
import Link from 'next/link';
import CodeExplorer from '@/components/CodeExplorer';
import PhotoLookup from '@/components/PhotoLookup';
import { canonicalCodes, getAppliances, getBrands, toSearchableCodes } from '@/lib/codes';
import { applianceHref, brandHref, codeHref, symptomHref } from '@/lib/slug';
import { symptoms } from '@/lib/symptoms';
import { repairGuides } from '@/lib/repair-guides';

export const metadata: Metadata = {
    title: 'Appliance Error Codes, Troubleshooting & Repair Guides',
    description:
        'Look up appliance error codes by brand, model, or symptom. Understand what the code means, check common causes, follow safe troubleshooting steps, and verify parts before ordering.',
    alternates: { canonical: '/' },
};

function countByBrand(brand: string): number {
    return canonicalCodes.filter((item) => item.brand === brand).length;
}

function countByAppliance(appliance: string): number {
    return canonicalCodes.filter((item) => item.appliance === appliance).length;
}

function applianceMark(appliance: string): string {
    const value = appliance.toLowerCase();
    if (value.includes('washer')) return 'W';
    if (value.includes('dryer')) return 'D';
    if (value.includes('refrigerator') || value.includes('freezer')) return 'R';
    if (value.includes('dishwasher')) return 'DW';
    if (value.includes('oven') || value.includes('range') || value.includes('cooktop')) return 'C';
    if (value.includes('microwave')) return 'M';
    return appliance.slice(0, 1).toUpperCase();
}

interface HomeProps {
    searchParams: Promise<{ q?: string | string[] }>;
}

export default async function Home({ searchParams }: HomeProps) {
    const params = await searchParams;
    const initialQuery = typeof params.q === 'string' ? params.q : '';
    const brands = getBrands();
    const appliances = getAppliances();
    const featuredGuides = canonicalCodes.slice(0, 6);

    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'FixCodeDB',
        url: 'https://www.fixcodedb.com',
        description: 'Appliance error code lookup, troubleshooting guidance, and repair references.',
        potentialAction: {
            '@type': 'SearchAction',
            target: 'https://www.fixcodedb.com/?q={search_term_string}',
            'query-input': 'required name=search_term_string',
        },
        publisher: {
            '@type': 'Organization',
            name: 'FixCodeDB',
            url: 'https://www.fixcodedb.com',
        },
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />

            <main>
                <section className="hub-hero">
                    <div aria-hidden="true" className="soft-grid absolute inset-0 opacity-30" />
                    <div aria-hidden="true" className="absolute -left-36 top-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
                    <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
                        <div className="mx-auto max-w-4xl text-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/[0.07] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.13em] text-emerald-200 shadow-sm backdrop-blur">
                                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,.12)]" />
                                Your appliance repair starting point
                            </div>

                            <h1 className="mt-7 text-balance text-4xl font-black leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.5rem]">
                                Find the problem.
                                <span className="block bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-200 bg-clip-text text-transparent">Fix it with confidence.</span>
                            </h1>

                            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                                Search an error code, appliance, brand, or symptom. Find clear explanations, safe first checks, and practical repair guidance.
                            </p>
                        </div>

                        <div className="mx-auto mt-9 max-w-4xl rounded-[1.4rem] border border-white/15 bg-white/[0.97] p-2 shadow-[0_22px_65px_rgba(0,0,0,.24)] sm:mt-10 sm:p-2.5">
                            <CodeExplorer items={toSearchableCodes(canonicalCodes)} compact initialQuery={initialQuery} syncQueryToUrl />
                            <div className="flex flex-col gap-2 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs leading-5 text-slate-500">Showing a quick preview of matching guides.</p>
                                <Link href="/search" className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700">Open full code search →</Link>
                            </div>
                        </div>

                        <div className="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-semibold text-slate-300">
                            <span><strong className="text-white">{canonicalCodes.length.toLocaleString()}</strong> error codes</span>
                            <span className="hidden h-1 w-1 rounded-full bg-emerald-400 sm:block" />
                            <span><strong className="text-white">{brands.length}</strong> brands</span>
                            <span className="hidden h-1 w-1 rounded-full bg-emerald-400 sm:block" />
                            <span><strong className="text-white">{appliances.length}</strong> appliance types</span>
                            <span className="hidden h-1 w-1 rounded-full bg-emerald-400 sm:block" />
                            <span>Model-aware part guidance</span>
                        </div>
                    </div>
                </section>

                <section id="photo-lookup" className="home-section-glow scroll-mt-24 bg-white py-12 sm:py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <PhotoLookup />
                    </div>
                </section>

                <section className="home-section-wash border-b border-slate-200">
                    <div className="mx-auto grid max-w-7xl gap-5 px-4 py-7 sm:grid-cols-3 sm:px-6 lg:px-8">
                        <HowItWorks number="01" title="Find your code" text="Search the display code or describe what the appliance is doing." />
                        <HowItWorks number="02" title="Understand the fault" text="Review likely causes and work through the checks in a sensible order." />
                        <HowItWorks number="03" title="Choose your next step" text="Know when a part may be needed—and when it is safer to call a pro." />
                    </div>
                </section>

                <section className="home-section-glow bg-white py-12 sm:py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 rounded-[1.6rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                            <div className="max-w-2xl">
                                <p className="section-kicker">New repair library</p>
                                <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Step-by-step guides for common appliance problems</h2>
                                <p className="mt-2 text-sm leading-6 text-slate-600">Use interactive checklists, understand likely causes, and find model-specific video resources.</p>
                            </div>
                            <Link href="/guides" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700">Explore all repair guides →</Link>
                        </div>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {repairGuides.slice(0, 4).map((guide) => (
                                <Link key={guide.slug} href={`/guides/${guide.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-md">
                                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">{guide.appliance}</span>
                                    <h3 className="mt-2 text-sm font-extrabold leading-5 text-slate-900">{guide.title}</h3>
                                    <span className="mt-3 inline-block text-xs font-bold text-emerald-700">Read guide →</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="common-problems" className="home-section-pattern scroll-mt-24 bg-[#f7f9fc] py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHeading
                            eyebrow="Start with what you notice"
                            title="Troubleshoot by symptom"
                            description="No error code? Choose the problem you’re seeing and explore the checks and related codes."
                        />
                        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                            {symptoms.map((symptom, index) => (
                                <Link key={symptom.slug} href={symptomHref(symptom.slug)} className="group flex min-h-44 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_3px_14px_rgba(15,23,42,.025)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_14px_35px_rgba(15,23,42,.08)]">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">{String(index + 1).padStart(2, '0')}</span>
                                    <h3 className="mt-4 text-sm font-extrabold leading-5 text-slate-900 group-hover:text-emerald-800">{symptom.shortTitle}</h3>
                                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{symptom.description}</p>
                                    <span className="mt-auto pt-4 text-xs font-extrabold text-emerald-700">Troubleshoot <span aria-hidden="true">→</span></span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="browse-appliances" className="home-section-glow scroll-mt-24 bg-white py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <SectionHeading eyebrow="Explore the library" title="Choose your appliance" description="Go straight to error codes and troubleshooting guides for your appliance type." />
                            <p className="pb-1 text-sm font-bold text-slate-400">{appliances.length} categories</p>
                        </div>
                        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {appliances.map((appliance) => (
                                <Link key={appliance} href={applianceHref(appliance)} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-lg hover:shadow-slate-900/5">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-sm font-black tracking-tight text-slate-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">{applianceMark(appliance)}</span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-extrabold text-slate-900 group-hover:text-emerald-800">{appliance}</span>
                                        <span className="mt-1 block text-xs font-semibold text-slate-500">{countByAppliance(appliance)} diagnostic {countByAppliance(appliance) === 1 ? 'guide' : 'guides'}</span>
                                    </span>
                                    <span className="text-lg text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-emerald-700" aria-hidden="true">→</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="more-equipment" className="home-section-glow scroll-mt-24 bg-white py-14 sm:py-18">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <SectionHeading eyebrow="Expanded home equipment library" title="More than error codes" description="Explore practical troubleshooting hubs for equipment that does not always use a digital fault code—from freezers and water heaters to sump pumps and garage door openers." />
                            <Link href="/equipment" className="inline-flex shrink-0 items-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700">Browse all equipment →</Link>
                        </div>
                        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                { title: 'Freezers & ice makers', text: 'Cooling, frost, water supply and ice production.', href: '/equipment/freezer' },
                                { title: 'Water heaters & filters', text: 'Hot water, pressure, filtration and leaks.', href: '/equipment/water-heater' },
                                { title: 'Garage door openers', text: 'Remotes, safety sensors and reversal symptoms.', href: '/equipment/garage-door-opener' },
                                { title: 'Vacuum & air quality', text: 'Suction, filters, airflow and humidity.', href: '/equipment/vacuum-cleaner' },
                            ].map((item) => (
                                <Link key={item.href} href={item.href} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg">
                                    <h3 className="font-extrabold text-slate-950">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
                                    <span className="mt-4 inline-flex text-xs font-extrabold text-emerald-700">Explore guide →</span>
                                </Link>
                            ))}
                        </div>
                        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
                            <div><p className="text-xs font-black uppercase tracking-[.14em] text-emerald-800">Repair tool buying guides</p><h3 className="mt-1 text-lg font-black text-slate-950">Meters, hand tools & inspection equipment</h3><p className="mt-1 text-sm text-slate-600">Learn what to compare, how tools are intended to be used, and their safety limitations.</p></div>
                            <Link href="/tools" className="inline-flex shrink-0 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-extrabold text-emerald-900 hover:bg-emerald-100">Browse repair tools →</Link>
                        </div>
                    </div>
                </section>

                <section id="browse-brands" className="home-section-pattern scroll-mt-24 border-y border-slate-200 bg-[#f7f9fc] py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHeading eyebrow="Find your manufacturer" title="Browse appliance brands" description="Choose a brand to narrow the library to its available appliance codes and repair guides." />
                        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {brands.map((brand, index) => (
                                <Link
                                    key={brand}
                                    href={brandHref(brand)}
                                    className="group relative isolate flex min-h-28 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,.04)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_16px_34px_rgba(15,23,42,.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                                >
                                    <span aria-hidden="true" className="pointer-events-none absolute -right-5 -top-7 -z-10 h-24 w-24 rounded-full bg-gradient-to-br from-emerald-100 to-cyan-50 opacity-80 transition-transform duration-300 group-hover:scale-150" />
                                    <span className="flex items-start justify-between gap-2">
                                        <span className="text-[10px] font-black uppercase tracking-[.16em] text-emerald-700">Appliance brand</span>
                                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-extrabold tabular-nums text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-800">{countByBrand(brand)} codes</span>
                                    </span>
                                    <span className="mt-4 block text-base font-black leading-tight tracking-[-.025em] text-slate-900 transition-colors group-hover:text-emerald-800 sm:text-lg">{brand}</span>
                                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 transition-colors group-hover:text-emerald-700">Browse diagnostics <span aria-hidden="true">→</span></span>
                                </Link>
                            ))}
                        </div>
                        <p className="mt-5 text-xs leading-5 text-slate-500">FixCodeDB is an independent informational resource and is not affiliated with or endorsed by the appliance manufacturers listed.</p>
                    </div>
                </section>

                <section className="home-section-pattern border-t border-slate-200 bg-[#f7f9fc] py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHeading eyebrow="Explore the database" title="Appliance error code guides" description="Open a diagnostic guide for the code on your display. Each guide covers what it means, likely causes, checks, safety notes, and part-fit considerations." />
                        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {featuredGuides.map((item) => (
                                <Link key={item.id} href={codeHref(item.brand, item.appliance, item.code)} className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/5">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">{item.brand}</span>
                                        <span className="text-xs font-bold text-slate-400">{item.appliance}</span>
                                    </div>
                                    <h3 className="mt-4 text-xl font-black tracking-tight text-slate-950 group-hover:text-emerald-700">Code {item.code}</h3>
                                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{item.description}</p>
                                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700">View diagnosis <span aria-hidden="true">→</span></span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="home-section-wash bg-white py-14">
                    <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-black tracking-tight text-slate-950">A clearer place to start when an appliance stops working.</h2>
                        <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-slate-600">FixCodeDB brings error-code lookup, symptom-based troubleshooting, appliance and brand directories, model-number help, and repair-safety guidance together in one searchable reference.</p>
                        <Link href="/#diagnostic-search" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-emerald-700">Search FixCodeDB <span aria-hidden="true">→</span></Link>
                    </div>
                </section>
            </main>
        </>
    );
}

function HowItWorks({ number, title, text }: { number: string; title: string; text: string }) {
    return (
        <div className="flex gap-4 px-1 sm:px-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xs font-black text-emerald-800">{number}</span>
            <div>
                <h2 className="text-sm font-extrabold text-slate-900">{title}</h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">{text}</p>
            </div>
        </div>
    );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
    return (
        <div className="max-w-2xl">
            <p className="section-kicker">{eyebrow}</p>
            <h2 className="mt-2 text-3xl font-black tracking-[-.04em] text-slate-950 sm:text-4xl">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">{description}</p>
        </div>
    );
}
