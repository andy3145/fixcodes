import type { Metadata } from 'next';
import Link from 'next/link';

const PAGE_URL = 'https://www.fixcodedb.com/troubleshooting/front-load-washer-not-draining';

export const metadata: Metadata = {
    title: 'Front-Load Washer Not Draining: 6-Step Fix & Multimeter Test Guide',
    description:
        'Front-load washer full of water and not draining? Follow this easy 6-step troubleshooting guide to clean the coin trap, clear drain hose airlocks, and test the drain pump with a multimeter.',
    keywords: [
        'front load washer not draining',
        'washer won t drain water',
        'how to test washer drain pump with multimeter',
        'front load washer coin trap location',
        'washer drain pump ohms',
        'LG OE error code',
        'Samsung 5E nd error code',
        'Whirlpool F9E1 error code',
    ],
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

const BRAND_DRAIN_CODES = [
    {
        brand: 'LG',
        href: '/brand/lg',
        codes: 'OE',
        meaning: 'Drain timeout — water level did not drop within 10 minutes',
        commonFix: 'Clogged front coin trap filter or seized drain pump impeller',
    },
    {
        brand: 'Samsung',
        href: '/brand/samsung',
        codes: '5E / nd / 5C',
        meaning: 'No drain — pump failed to empty tub within 15 minutes',
        commonFix: 'Debris in debris filter, kinked drain hose, or open pump motor',
    },
    {
        brand: 'Whirlpool & Maytag',
        href: '/brand/whirlpool',
        codes: 'F9E1 / Sd',
        meaning: 'Long drain — suds lock or restricted water flow',
        commonFix: 'Excess HE detergent suds, blocked tub-to-pump hose, or bad pump',
    },
    {
        brand: 'GE',
        href: '/brand/ge',
        codes: 'E22 / E23',
        meaning: 'Drain timeout or drain pump electrical fault',
        commonFix: 'Clogged pump filter housing or broken wire at pump harness',
    },
    {
        brand: 'Bosch',
        href: '/brand/bosch',
        codes: 'E18',
        meaning: 'Pump time exceeded during drain phase',
        commonFix: 'Blocked service flap filter or jammed impeller blades',
    },
];

const FAQS = [
    {
        question: 'Why does my front-load washer hum but not drain water?',
        answer: 'A loud humming or buzzing noise during the drain cycle means the pump motor is receiving 120V power from the control board, but the impeller blades are physically jammed by a coin, hairpin, or sock—or the impeller shaft has stripped off the motor spindle. Unplug the washer and inspect the coin trap filter housing.',
    },
    {
        question: 'How many ohms should a good washer drain pump read?',
        answer: 'Most standard 120V AC washer drain pumps measure between 10 and 25 ohms (Ω) across the two motor terminals when tested with a digital multimeter. Variable-speed 3-phase DC drain pumps typically read 12 to 20 ohms across each pair of terminals. A reading of OL (open loop) means the internal winding is burned out.',
    },
    {
        question: 'Why does water keep refilling my washer tub after it drains?',
        answer: 'If clean water slowly trickles back into the drum when the washer is turned off, the cold or hot water inlet valve is failing to close completely. If dirty gray drain water flows back in, the drain hose is pushed too far down into the wall standpipe (more than 6 inches) or lacks a proper anti-siphon air gap.',
    },
    {
        question: 'How do I reset a front-load washer after clearing a drain clog?',
        answer: 'Unplug the washer from the wall outlet for 2 full minutes to discharge the main control board capacitors, plug it back in, and run a Rinse & Spin or Drain & Spin cycle with an empty drum to verify normal water flow.',
    },
];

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
                tool: [
                    { '@type': 'HowToTool', name: 'Shallow baking pan and bath towels' },
                    { '@type': 'HowToTool', name: 'Needle-nose pliers' },
                    { '@type': 'HowToTool', name: 'Digital multimeter' },
                    { '@type': 'HowToTool', name: '1/4-inch nut driver or Phillips screwdriver' },
                ],
                step: [
                    {
                        '@type': 'HowToStep',
                        position: 1,
                        name: 'Drain the drum manually using the emergency drain tube',
                        text: 'Open the lower front service flap, pull out the small black drain hose, aim it into a shallow pan, and remove the plug to empty standing water.',
                    },
                    {
                        '@type': 'HowToStep',
                        position: 2,
                        name: 'Clean the coin trap filter and check the pump impeller',
                        text: 'Unscrew the pump filter cap counterclockwise, rinse away lint and debris, and reach inside with needle-nose pliers to clear hairpins or coins around the impeller.',
                    },
                    {
                        '@type': 'HowToStep',
                        position: 3,
                        name: 'Check the drain hose for kinks and standpipe airlocks',
                        text: 'Inspect the rear corrugated drain hose for flattening and confirm it extends no more than 4 to 6 inches into the wall standpipe.',
                    },
                    {
                        '@type': 'HowToStep',
                        position: 4,
                        name: 'Inspect the black tub-to-pump rubber hose',
                        text: 'Squeeze or disconnect the thick rubber hose between the outer tub and drain pump to remove trapped socks or small garments.',
                    },
                    {
                        '@type': 'HowToStep',
                        position: 5,
                        name: 'Test the drain pump motor resistance with a multimeter',
                        text: 'Unplug the washer, disconnect the pump wire plug, and test the motor terminals on the 200-ohm scale. Replace the pump if it reads OL instead of 10 to 25 ohms.',
                    },
                    {
                        '@type': 'HowToStep',
                        position: 6,
                        name: 'Clear the water level pressure switch air tube',
                        text: 'Disconnect the thin pressure hose from the water level sensor and blow gently toward the tub to clear detergent sludge.',
                    },
                ],
            },
            {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer,
                    },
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
                    <Link href="/" className="hover:text-emerald-700">
                        Home
                    </Link>{' '}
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
                    When a front-load washing machine stops mid-cycle with standing water in the drum, the control board has usually detected a <strong className="font-bold text-slate-900">drain timeout</strong>. In more than half of all cases, you do not need to buy replacement parts—the culprit is a clogged coin trap filter, a kinked drain hose, or excess detergent suds.
                </p>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                        30-Second Symptom Match
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                        <li>
                            <strong className="text-slate-950">Loud humming or grinding, zero water moving:</strong> Foreign object jamming the drain pump impeller (Start at <a href="#step-1" className="font-semibold text-emerald-700 underline">Step 1</a>).
                        </li>
                        <li>
                            <strong className="text-slate-950">Pump runs quietly, water drains slowly or backs up:</strong> Kinked rear hose, deep standpipe airlock, or clogged tub-to-pump hose (Jump to <a href="#step-3" className="font-semibold text-emerald-700 underline">Step 3</a>).
                        </li>
                        <li>
                            <strong className="text-slate-950">Complete silence during the drain cycle:</strong> Burned-out drain pump coil or broken wire harness (Jump to <a href="#step-5" className="font-semibold text-emerald-700 underline">Step 5</a>).
                        </li>
                    </ul>
                </div>

                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                    <strong className="font-black">Safety Warning:</strong> Always unplug the washer from the 120V wall outlet before removing lower service panels or touching wiring connectors. Have bath towels and a shallow baking pan ready—a full front-load drum holds 5 to 8 gallons of water.
                </div>

                <nav aria-label="Table of contents" className="mt-8 border-y border-slate-200 py-5">
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                        In This Guide
                    </p>
                    <ol className="mt-3 grid gap-2 text-sm font-semibold text-emerald-700 sm:grid-cols-2">
                        <li><a href="#brand-codes" className="hover:underline">Common Drain Error Codes by Brand</a></li>
                        <li><a href="#step-1" className="hover:underline">1. Drain Drum &amp; Clean Coin Trap</a></li>
                        <li><a href="#step-2" className="hover:underline">2. Inspect the Pump Impeller</a></li>
                        <li><a href="#step-3" className="hover:underline">3. Check Drain Hose &amp; Standpipe</a></li>
                        <li><a href="#step-4" className="hover:underline">4. Clear the Tub-to-Pump Hose</a></li>
                        <li><a href="#step-5" className="hover:underline">5. Test Drain Pump with Multimeter</a></li>
                        <li><a href="#step-6" className="hover:underline">6. Check Pressure Switch Air Tube</a></li>
                        <li><a href="#faq" className="hover:underline">Frequently Asked Questions</a></li>
                    </ol>
                </nav>

                <div className="mt-8 space-y-9 text
