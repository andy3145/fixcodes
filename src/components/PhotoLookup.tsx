'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';

type Match = { type: 'code' | 'guide'; label: string; detail: string; href: string };
type LookupResult = {
    detected: { appliance: string | null; brand: string | null; model_number: string | null; error_code: string | null; confidence: number };
    matches: Match[];
    searchUrl: string | null;
    note: string;
};

function Icon({ name }: { name: 'camera' | 'upload' | 'spark' | 'check' }) {
    const paths = {
        camera: <><path d="M14 5h-4l-1.5 2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.5L14 5Z" /><circle cx="12" cy="13" r="3.2" /></>,
        upload: <><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" /><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" /></>,
        spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
        check: <path d="m5 12 4 4L19 6" />,
    };
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">{paths[name]}</svg>;
}

export default function PhotoLookup() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState('');
    const [consented, setConsented] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState<LookupResult | null>(null);

    useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

    const chooseFile = (next: File | undefined) => {
        if (!next) return;
        if (!next.type.startsWith('image/')) { setFile(null); setPreview(''); setConsented(false); setError('Choose an image file, such as a JPG, PNG, or WebP.'); return; }
        if (next.size > 12 * 1024 * 1024) { setFile(null); setPreview(''); setConsented(false); setError('That image is larger than 12 MB. Choose a smaller photo.'); return; }
        setFile(next);
        setPreview(URL.createObjectURL(next));
        setConsented(false);
        setError('');
        setResult(null);
    };

    const prepareImage = async (source: File): Promise<Blob> => {
        const bitmap = await createImageBitmap(source);
        const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Your browser could not prepare this image. Try a JPG or PNG.');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error('Could not prepare this image.')), 'image/jpeg', 0.82));
        if (blob.size > 4 * 1024 * 1024) throw new Error('The compressed image is still too large. Try a closer, smaller photo.');
        return blob;
    };

    const analyze = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!file || !consented || loading) return;
        setLoading(true);
        setError('');
        setResult(null);
        try {
            const prepared = await prepareImage(file);
            const form = new FormData();
            form.append('image', prepared, 'appliance-photo.jpg');
            const response = await fetch('/api/photo-lookup', { method: 'POST', body: form });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Photo lookup is temporarily unavailable. Try searching by code or symptom.');
            setResult(data as LookupResult);
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setFile(null);
        setPreview('');
        setResult(null);
        setError('');
        setConsented(false);
        if (inputRef.current) inputRef.current.value = '';
    };

    return (
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f8fafc] shadow-[0_24px_70px_rgba(15,23,42,.08)]">
            <div className="grid lg:grid-cols-[.92fr_1.08fr]">
                <div className="relative isolate overflow-hidden bg-[#0d1b2d] px-7 py-9 text-white sm:px-10 sm:py-12">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-emerald-200/15 shadow-[0_0_0_35px_rgba(16,185,129,.035),0_0_0_75px_rgba(16,185,129,.025)]" />
                    <p className="text-[11px] font-black uppercase tracking-[.2em] text-emerald-300">Visual appliance search</p>
                    <h2 className="mt-4 max-w-lg text-3xl font-black leading-[1.08] tracking-[-.045em] sm:text-4xl">Show us what you’re seeing.</h2>
                    <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">Take a photo of the error display, model label, or appliance. We’ll read what’s visible and look for the closest matching FixCodeDB guides.</p>
                    <div className="mt-8 space-y-4">
                        {[
                            ['01', 'Error display', 'Capture the code exactly as it appears.'],
                            ['02', 'Model label', 'Include the full model number if possible.'],
                            ['03', 'Appliance', 'A clear view helps identify the appliance type.'],
                        ].map(([number, title, description]) => (
                            <div key={number} className="flex items-start gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-300/20 bg-emerald-300/10 text-[10px] font-black text-emerald-200">{number}</span>
                                <div><p className="text-sm font-extrabold text-white">{title}</p><p className="mt-1 text-xs leading-5 text-slate-400">{description}</p></div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-9 flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-semibold text-slate-400">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-300/10 text-emerald-200"><Icon name="spark" /></span>
                        Private photo analysis · No public photo gallery
                    </div>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
                    {!result ? (
                        <form onSubmit={analyze}>
                            <div className="flex items-center justify-between gap-3">
                                <div><p className="text-xs font-black uppercase tracking-[.16em] text-emerald-700">Start with a picture</p><h3 className="mt-1 text-xl font-black tracking-tight text-slate-950">Upload or take a photo</h3></div>
                                <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-bold text-slate-500">JPG · PNG · WebP</span>
                            </div>
                            <input ref={inputRef} type="file" accept="image/*" capture="environment" className="sr-only" onChange={(event) => chooseFile(event.target.files?.[0])} aria-label="Choose an appliance photo" />
                            {preview ? (
                                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                                    <div className="relative flex min-h-52 items-center justify-center bg-slate-100 p-3">
                                        <img src={preview} alt="Selected appliance photo preview" className="max-h-64 max-w-full rounded-xl object-contain" />
                                    </div>
                                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">
                                        <span className="truncate text-xs font-bold text-slate-600">{file?.name}</span>
                                        <button type="button" onClick={reset} className="shrink-0 text-xs font-extrabold text-rose-700 hover:text-rose-800">Remove photo</button>
                                    </div>
                                </div>
                            ) : (
                                <button type="button" onClick={() => inputRef.current?.click()} className="mt-6 flex min-h-52 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white px-5 py-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                    <svg viewBox="0 0 260 150" role="img" aria-label="Illustration of a washing machine and a model label being scanned" className="mb-1 h-28 w-60 max-w-full">
                                        <defs>
                                            <linearGradient id="washerBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dbe7e5" /></linearGradient>
                                            <linearGradient id="washerGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e0f2fe" /><stop offset="1" stopColor="#94a3b8" /></linearGradient>
                                        </defs>
                                        <ellipse cx="112" cy="137" rx="74" ry="7" fill="#cbd5e1" opacity=".55" />
                                        <rect x="62" y="10" width="101" height="122" rx="13" fill="url(#washerBody)" stroke="#94a3b8" strokeWidth="2" />
                                        <rect x="73" y="21" width="79" height="22" rx="6" fill="#15283b" />
                                        <rect x="81" y="28" width="26" height="7" rx="2" fill="#34d399" />
                                        <circle cx="137" cy="32" r="5" fill="#64748b" />
                                        <circle cx="112" cy="88" r="34" fill="#b8c8d2" stroke="#64748b" strokeWidth="3" />
                                        <circle cx="112" cy="88" r="26" fill="url(#washerGlass)" stroke="#f8fafc" strokeWidth="3" />
                                        <path d="M92 94c8-15 23-20 39-12 5 3 8 7 10 12-6 13-17 20-30 19-9-1-16-8-19-19Z" fill="#d1fae5" opacity=".85" />
                                        <path d="M94 73c10-9 23-11 34-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".9" />
                                        <rect x="178" y="40" width="57" height="71" rx="8" fill="#fff" stroke="#cbd5e1" strokeWidth="2" transform="rotate(5 178 40)" />
                                        <rect x="187" y="54" width="38" height="7" rx="2" fill="#0f766e" opacity=".9" transform="rotate(5 187 54)" />
                                        <path d="M187 70h35M187 79h29M187 88h33" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
                                        <path d="M38 36V21h16M184 21h16v15M38 111v15h16M200 111v15h-16" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M49 68h12M49 78h8" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
                                        <circle cx="216" cy="28" r="4" fill="#34d399" />
                                    </svg>
                                    <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon name="camera" /></span>
                                    <span className="mt-3 text-sm font-black text-slate-900">Take a photo or choose a file</span>
                                    <span className="mt-1 text-xs text-slate-500">On a phone, your camera can open automatically.</span>
                                </button>
                            )}
                            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl bg-white p-3 text-xs leading-5 text-slate-600 ring-1 ring-slate-200">
                                <input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600" />
                                <span>I agree to send this image to OpenAI for one-time analysis to identify visible appliance details. I have reviewed the <Link href="/privacy" className="font-bold text-emerald-800 underline">Privacy Policy</Link>.</span>
                            </label>
                            {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold leading-6 text-rose-800">{error}</p>}
                            <button type="submit" disabled={!file || !consented || loading} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-emerald-900/10 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none">
                                {loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Reading your photo…</> : <>Find my repair guide <span aria-hidden="true">→</span></>}
                            </button>
                            <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">Images are resized in your browser to remove embedded photo metadata before upload. FixCodeDB does not keep the uploaded image.</p>
                        </form>
                    ) : (
                        <div aria-live="polite">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[.16em] text-emerald-700"><Icon name="check" /> Photo analyzed</div>
                            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Here’s what we could read.</h3>
                            <div className="mt-5 grid grid-cols-2 gap-2">
                                {[
                                    ['Appliance', result.detected.appliance],
                                    ['Brand', result.detected.brand],
                                    ['Model', result.detected.model_number],
                                    ['Error code', result.detected.error_code],
                                ].filter((item) => item[1]).map(([label, value]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p><p className="mt-1 break-words text-sm font-extrabold text-slate-900">{value}</p></div>)}
                            </div>
                            <p className="mt-4 text-xs leading-5 text-slate-500">{result.note}</p>
                            {result.matches.length > 0 ? (
                                <div className="mt-5 space-y-2">
                                    <p className="text-xs font-black uppercase tracking-wider text-slate-500">Closest library matches</p>
                                    {result.matches.map((match) => <Link key={match.href} href={match.href} className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"><span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">{match.type === 'code' ? 'Error code guide' : 'Repair guide'}</span><span className="mt-1 block text-sm font-extrabold text-slate-900">{match.label}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{match.detail}</span></Link>)}
                                </div>
                            ) : <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">We couldn’t confidently match this photo to a specific guide. Try a closer photo of the display or model label, or search the library manually.</p>}
                            {result.searchUrl && <Link href={result.searchUrl} className="mt-4 inline-flex text-sm font-extrabold text-emerald-800 underline">Search the library using detected details →</Link>}
                            <div className="mt-6 flex flex-wrap items-center gap-3"><button type="button" onClick={reset} className="rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700">Try another photo</button><Link href="/safety" className="text-xs font-bold text-slate-500 underline">Repair safety guidance</Link></div>
                        </div>
                    )}
                </div>
            </div>
            <div className="border-t border-slate-200 bg-white px-6 py-4 sm:px-9">
                <p className="text-[11px] leading-5 text-slate-500">Photo lookup is an informational aid, not a diagnosis. Image recognition can misread text or identify the wrong model. Verify every code and model number against the appliance label and manufacturer documentation before acting or ordering parts. For gas, electrical, refrigerant, or other hazardous work, stop and contact a qualified professional.</p>
            </div>
        </div>
    );
}
