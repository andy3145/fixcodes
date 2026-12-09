'use client';

import { useMemo, useState } from 'react';

export default function RepairChecklist({ checks }: { checks: { title: string; detail: string; result: string }[] }) {
    const [completed, setCompleted] = useState<string[]>([]);
    const progress = useMemo(() => Math.round((completed.length / checks.length) * 100), [completed.length, checks.length]);

    function toggle(title: string) {
        setCompleted((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
    }

    return (
        <section className="surface-card overflow-hidden" aria-labelledby="checklist-heading">
            <div className="border-b border-slate-100 bg-emerald-50/60 p-6 sm:p-7">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-emerald-800">Interactive troubleshooting</p>
                <h2 id="checklist-heading" className="mt-2 text-2xl font-black tracking-tight text-slate-950">Work through the checks</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">Mark each step as you complete it. Your progress stays in this page while it is open.</p>
                <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-xs font-extrabold text-slate-600">{completed.length} of {checks.length} completed</span>
                    <span className="text-xs font-black tabular-nums text-emerald-800">{progress}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-emerald-100">
                    <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }} />
                </div>
            </div>
            <ol className="divide-y divide-slate-100">
                {checks.map((check, index) => {
                    const done = completed.includes(check.title);
                    return (
                        <li key={check.title} className="p-5 sm:p-6">
                            <label className="flex cursor-pointer items-start gap-3">
                                <input type="checkbox" checked={done} onChange={() => toggle(check.title)} className="mt-1 h-5 w-5 shrink-0 accent-emerald-600" />
                                <span className="min-w-0 flex-1">
                                    <span className={`block text-sm font-black ${done ? 'text-slate-400 line-through' : 'text-slate-950'}`}>{index + 1}. {check.title}</span>
                                    <span className="mt-1.5 block text-sm leading-6 text-slate-600">{check.detail}</span>
                                </span>
                            </label>
                            <div className="ml-8 mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                                <p className="text-[10px] font-black uppercase tracking-wider text-emerald-800">What this tells you</p>
                                <p className="mt-1 text-xs leading-5 text-slate-600">{check.result}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
            {completed.length > 0 && (
                <div className="flex justify-end border-t border-slate-100 p-4">
                    <button type="button" onClick={() => setCompleted([])} className="rounded-lg px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900">Reset checklist</button>
                </div>
            )}
        </section>
    );
}
