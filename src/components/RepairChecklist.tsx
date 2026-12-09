'use client';

import { useMemo, useState } from 'react';

export default function RepairChecklist({ checks }: { checks: { title: string; detail: string; result: string }[] }) {
    const [completed, setCompleted] = useState<string[]>([]);
    const progress = useMemo(() => checks.length ? Math.round((completed.length / checks.length) * 100) : 0, [completed.length, checks.length]);

    function toggle(title: string) {
        setCompleted((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
    }

    return (
        <section className="surface-card overflow-hidden" aria-labelledby="checklist-heading">
            <div className="border-b border-slate-100 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.14em] text-emerald-700">Try these first</p>
                        <h2 id="checklist-heading" className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Troubleshooting steps</h2>
                        <p className="mt-1 text-sm text-slate-600">Open a step for details and mark it complete as you go.</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold tabular-nums text-emerald-800">{completed.length}/{checks.length} done</span>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }} />
                </div>
            </div>
            <ol className="divide-y divide-slate-100">
                {checks.map((check, index) => {
                    const done = completed.includes(check.title);
                    return (
                        <li key={check.title} className="px-5 py-4 sm:px-6">
                            <div className="flex items-start gap-3">
                                <input aria-label={`Mark ${check.title} complete`} type="checkbox" checked={done} onChange={() => toggle(check.title)} className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
                                <div className="min-w-0 flex-1">
                                    <details className="group">
                                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-slate-900 marker:hidden">
                                            <span className={done ? 'text-slate-400 line-through' : ''}>{index + 1}. {check.title}</span>
                                            <span aria-hidden="true" className="shrink-0 text-lg font-normal text-emerald-700 transition group-open:rotate-45">+</span>
                                        </summary>
                                        <div className="pb-1 pt-3">
                                            <p className="text-sm leading-6 text-slate-600">{check.detail}</p>
                                            <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600"><strong className="text-slate-800">What it means:</strong> {check.result}</p>
                                        </div>
                                    </details>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ol>
            {completed.length > 0 && (
                <div className="flex justify-end border-t border-slate-100 px-5 py-3 sm:px-6">
                    <button type="button" onClick={() => setCompleted([])} className="text-xs font-bold text-slate-500 hover:text-slate-900">Reset progress</button>
                </div>
            )}
        </section>
    );
}
