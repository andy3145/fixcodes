'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

export interface GuideCardItem {
    title: string;
    appliance: string;
    description: string;
    href: string;
    kind: 'Symptom guide' | 'Repair guide';
    searchTerms?: string[];
}

export default function GuideExplorer({ items }: { items: GuideCardItem[] }) {
    const [query, setQuery] = useState('');
    const [appliance, setAppliance] = useState('All appliances');
    const appliances = useMemo(
        () => ['All appliances', ...Array.from(new Set(items.map((item) => item.appliance))).sort()],
        [items],
    );
    const filtered = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        return items.filter((item) => {
            const matchesAppliance = appliance === 'All appliances' || item.appliance === appliance;
            const haystack = `${item.title} ${item.appliance} ${item.description} ${(item.searchTerms ?? []).join(' ')}`.toLowerCase();
            return matchesAppliance && (!normalized || haystack.includes(normalized));
        });
    }, [items, query, appliance]);

    return (
        <section aria-label="Search repair guides">
            <div className="surface-card grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-5">
                <label className="block">
                    <span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500">Search by problem or appliance</span>
                    <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Try “leaking”, “not heating”, or “ice maker”…"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    />
                </label>
                <label className="block">
                    <span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500">Appliance</span>
                    <select
                        value={appliance}
                        onChange={(event) => setAppliance(event.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    >
                        {appliances.map((name) => <option key={name} value={name}>{name}</option>)}
                    </select>
                </label>
                <p className="text-xs font-semibold text-slate-500 sm:col-span-2" aria-live="polite">
                    Showing {filtered.length} of {items.length} guides
                </p>
            </div>

            {filtered.length > 0 ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((item) => (
                        <Link key={item.href} href={item.href} className="group flex min-h-52 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_3px_14px_rgba(15,23,42,.025)] transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-800">{item.kind}</span>
                                <span className="text-[11px] font-bold text-slate-400">{item.appliance}</span>
                            </div>
                            <h2 className="mt-4 text-lg font-black leading-6 tracking-tight text-slate-950 group-hover:text-emerald-700">{item.title}</h2>
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p>
                            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-extrabold text-emerald-700">Open guide <span aria-hidden="true">→</span></span>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                    <p className="font-bold text-slate-800">No guides match that search.</p>
                    <p className="mt-1 text-sm text-slate-500">Try a broader symptom or choose another appliance.</p>
                    <button type="button" onClick={() => { setQuery(''); setAppliance('All appliances'); }} className="mt-4 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700">Clear filters</button>
                </div>
            )}
        </section>
    );
}
