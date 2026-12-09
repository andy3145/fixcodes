import type { Metadata } from 'next';
import CodeExplorer from '@/components/CodeExplorer';
import { canonicalCodes, toSearchableCodes } from '@/lib/codes';

export const metadata: Metadata = {
    title: 'Search Appliance Error Codes & Troubleshooting Guides',
    description: 'Search FixCodeDB by appliance brand, model-related details, error code, symptom, likely cause, or replacement part. Browse practical troubleshooting guides and safety notes.',
    alternates: { canonical: '/search' },
};

interface SearchPageProps {
    searchParams: Promise<{ q?: string | string[] }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const params = await searchParams;
    const initialQuery = typeof params.q === 'string' ? params.q : '';

    return (
        <main className="min-h-[70vh] bg-[#f7f9fc]">
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                    <p className="section-kicker">FixCodeDB diagnostic library</p>
                    <h1 className="mt-2 max-w-3xl text-3xl font-black tracking-[-.045em] text-slate-950 sm:text-4xl">Search appliance error codes and repair guides</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">Find a guide by brand, appliance, error code, symptom, likely cause, or replacement part. Check the model-specific information and safety guidance before attempting a repair.</p>
                    <p className="mt-4 text-xs font-semibold text-slate-500">{canonicalCodes.length.toLocaleString()} published diagnostic guides in the searchable library</p>
                </div>
            </section>
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <CodeExplorer items={toSearchableCodes(canonicalCodes)} initialQuery={initialQuery} syncQueryToUrl />
            </section>
        </main>
    );
}
