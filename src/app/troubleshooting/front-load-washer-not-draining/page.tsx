import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_DRAIN_CODES, FAQS, GUIDE_STEPS } from '@/lib/washer-drain-guide';

const PAGE_URL = 'https://www.fixcodedb.com/troubleshooting/front-load-washer-not-draining';

export const metadata: Metadata = {
    title: 'Front-Load Washer Not Draining: 6-Step Fix & Multimeter Test Guide',
    description:
        'Front-load washer full of water and not draining? Follow this easy 6-step troubleshooting guide to clean the coin trap, clear drain hose airlocks, and test the drain pump with a multimeter.',
    alternates: { canonical: '/troubleshooting/front-load-washer-not-draining' },
    openGraph: {
        title: 'Front-Load Washer Not Draining: 6-Step Fix & Multimeter Test Guide',
        description:
            'Step-by-step homeowner guide for washers stuck with standing water: coin trap cleaning, standpipe airlock checks, multimeter ohm testing, and brand error code lookup.',
        url: PAGE_URL,
        siteName: 'FixCodeDB',
        type: 'article',
    },
};

export default function FrontLoadWasherNotDrainingGuide() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'HowTo',
                name: 'How to Fix a Front-Load Washer That Will Not Drain',
                description:
                    'Step-by-step diagnostic guide to drain standing water, clean the pump filter, inspect the drain hose, and test the drain pump motor with a multimeter.',
                totalTime: 'PT35M',
                step: GUIDE_STEPS.map((s, idx) => ({
                    '@type': 'HowToStep',
                    position: idx + 1,
                    name: s.title,
                    text: `${s.intro} ${s.bullets.join(' ')}`,
                })),
            },
            {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                })),
            },
        ],
    };

    return (
        <main className="bg-slate-50 py-12 sm:py-16">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <article className="surface-card mx-auto max-w-3xl px-6 py-8 sm:px-9 sm:py-10">
                <nav className="text-xs font-bold text-slate-500" aria-label="Breadcrumb">
                    <Link href="/" className="hover:text-emerald-700">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-slate-700">Front-Load Washer Not Draining</span>
                </nav>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-emerald-700">
                    <span>Troubleshooting Guide</span>
                    <span>•</span>
                    <span>Washers</span>
                    <span>•</span>
                    <span className="text-slate-500">Updated Dec 2026</span>
                </div>

                <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] text-slate-950 sm:text-4xl">
                    Front-Load Washer Not Draining: 6-Step Fix &amp; Multimeter Test Guide
                </h1>

                <p className="mt-4 text-base leading-7 text-slate-600">
                    When a front-load washing machine stops mid-cycle with standing water in the drum, the control board has usually detected a <strong className="font-bold text-slate-900">drain timeout</strong>. In more than half of all cases, you do not need replacement parts—the culprit is a clogged coin trap filter, a kinked drain hose, or excess detergent suds.
                </p>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                        30-Second Symptom Match
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                        <li>
                            <strong className="text-slate-950">Loud humming or grinding, zero water moving:</strong> Object jamming the pump impeller (<a href="#step-1" className="font-semibold text-emerald-700 underline">Step 1</a>).
                        </li>
                        <li>
                            <strong className="text-slate-950">Pump runs quietly, water drains slowly or backs up:</strong> Kinked hose or standpipe airlock (<a href="#step-3" className="font-semibold text-emerald-700 underline">Step 3</a>).
                        </li>
                        <li>
                            <strong className="text-slate-950">Complete silence during the drain cycle:</strong> Burned-out pump coil or broken wire (<a href="#step-5" className="font-semibold text-emerald-700 underline">Step 5</a>).
                        </li>
                    </ul>
                </div>

                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                    <strong className="font-black">Safety Warning:</strong> Always unplug the washer from the 120V wall outlet before removing lower service panels or touching wiring connectors. Have bath towels and a shallow pan ready—a full drum holds 5 to 8 gallons of water.
                </div>

                <div className="mt-8 space-y-9 text-sm leading-7 text-slate-600">
                    <section id="brand-codes" className="scroll-mt-8">
                        <h2 className="text-xl font-black text-slate-950">
                            Common Front-Load Washer Drain Error Codes
                        </h2>
                        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="border-b border-slate-200 bg-slate-100 font-black text-slate-900">
                                    <tr>
                                        <th className="px-4 py-3">Brand</th>
                                        <th className="px-4 py-3">Code</th>
                                        <th className="px-4 py-3">Most Common Cause</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {BRAND_DRAIN_CODES.map((row) => (
                                        <tr key={row.brand}>
                                            <td className="px-4 py-3 font-bold text-slate-950">
                                                <Link href={row.href} className="text-emerald-700 underline hover:text-emerald-800">
                                                    {row.brand}
                                                </Link>
                                            </td>
                                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{row.codes}</td>
                                            <td className="px-4 py-3 text-slate-600">{row.commonFix}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {GUIDE_STEPS.map((step) => (
                        <section key={step.id} id={step.id} className="scroll-mt-8">
                            <h2 className="text-xl font-black text-slate-950">{step.title}</h2>
                            <p className="mt-2">{step.intro}</p>
                            <ul className="mt-3 list-disc space-y-2 pl-5">
                                {step.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                ))}
                            </ul>
                        </section>
                    ))}

                    <section id="faq" className="scroll-mt-8 border-t border-slate-200 pt-8">
                        <h2 className="text-xl font-black text-slate-950">Frequently Asked Questions</h2>
                        <div className="mt-4 space-y-5">
                            {FAQS.map((faq) => (
                                <div key={faq.question} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                                    <h3 className="text-base font-black text-slate-950">{faq.question}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                        <h2 className="text-base font-black text-slate-950">Look Up Your Exact Washer Error Code</h2>
                        <p className="mt-1 text-sm text-slate-700">
                            Need model-specific part numbers or reset sequences? Search your brand&apos;s diagnostic database:
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            <Link
                                href="/#diagnostic-search"
                                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-black text-white hover:bg-emerald-800"
                            >
                                Search Error Codes
                            </Link>
                            <Link
                                href="/model-number"
                                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-black text-slate-900 hover:border-emerald-300"
                            >
                                Find Your Model Number
                            </Link>
                        </div>
                    </section>
                </div>
            </article>
        </main>
    );
}
