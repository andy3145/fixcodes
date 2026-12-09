import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Affiliate Disclosure',
    description: 'Learn how FixCodeDB affiliate links work, including eBay Partner Network links and how commissions support the site.',
    alternates: { canonical: '/affiliate-disclosure' },
};

export default function AffiliateDisclosurePage() {
    return (
        <main className="bg-slate-50 py-12 sm:py-16">
            <article className="surface-card mx-auto max-w-3xl px-6 py-8 sm:px-9 sm:py-10">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">Transparency</p>
                <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] text-slate-950">Affiliate Disclosure</h1>
                <p className="mt-3 text-sm text-slate-500">Last updated: December 9, 2026</p>
                <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
                    <section>
                        <h2 className="text-lg font-black text-slate-950">How affiliate links support FixCodeDB</h2>
                        <p className="mt-2">Some links on FixCodeDB are affiliate links, including links to eBay through the eBay Partner Network. If you click one of these links and make a qualifying purchase, FixCodeDB may earn a commission. This does not add a fee to your purchase.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">What the links lead to</h2>
                        <p className="mt-2">Many links open an eBay search-results page for a part, supply, or tool category rather than a single verified product listing. Search results, inventory, prices, sellers, shipping terms, and return policies can change. Always compare the listing details and confirm exact appliance-model compatibility with the manufacturer or an authorized parts source before ordering.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Editorial independence</h2>
                        <p className="mt-2">Affiliate relationships do not establish that a part is faulty, make a repair necessary, or replace the diagnostic checks in our guides. An error code is not proof that a particular component has failed. Follow the troubleshooting information and safety guidance before deciding whether to buy anything.</p>
                    </section>
                    <section>
                        <h2 className="text-lg font-black text-slate-950">Questions or corrections</h2>
                        <p className="mt-2">If you have a question about an affiliate link or believe a product search is misleading, please contact us through the <a href="/contact" className="font-semibold text-emerald-700 underline">Contact page</a>.</p>
                    </section>
                </div>
            </article>
        </main>
    );
}
