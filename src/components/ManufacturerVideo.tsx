interface ManufacturerVideoProps {
    brand: string;
    appliance: string;
    code?: string;
    videoId?: string;
    videoTitle?: string;
    videoUrl?: string;
    supportUrl?: string;
    showGeneralLibraries?: boolean;
}

const OFFICIAL_VIDEO_LIBRARIES: Record<string, { label: string; url: string; note: string }> = {
    ge: {
        label: 'GE Appliances support and troubleshooting videos',
        url: 'https://www.geappliances.com/ge/videos/support-troubleshooting-fix.htm',
        note: 'Official GE video library organized by appliance category.',
    },
    samsung: {
        label: 'Samsung Care official video playlists',
        url: 'https://www.youtube.com/@SamsungCare/playlists',
        note: 'Samsung Care is Samsung’s official support video channel, with appliance setup, maintenance, and troubleshooting playlists.',
    },
    whirlpool: {
        label: 'Whirlpool appliance product help',
        url: 'https://producthelp.whirlpool.com/',
        note: 'Whirlpool Product Help provides official appliance troubleshooting and product guidance.',
    },
    lg: {
        label: 'LG official help library and video tutorials',
        url: 'https://www.lg.com/us/support/help-library',
        note: 'LG’s official Help Library links to how-to and troubleshooting video tutorials.',
    },
};

function getOfficialLibrary(brand: string) {
    const normalized = brand.trim().toLowerCase();
    if (normalized.includes('ge ') || normalized === 'ge' || normalized.includes('general electric')) return OFFICIAL_VIDEO_LIBRARIES.ge;
    if (normalized === 'lg' || normalized.startsWith('lg ')) return OFFICIAL_VIDEO_LIBRARIES.lg;
    if (normalized.includes('samsung')) return OFFICIAL_VIDEO_LIBRARIES.samsung;
    if (normalized.includes('whirlpool')) return OFFICIAL_VIDEO_LIBRARIES.whirlpool;
    return undefined;
}

function extractYouTubeId(value?: string): string | undefined {
    if (!value) return undefined;
    try {
        const url = new URL(value);
        const host = url.hostname.replace(/^www\./, '').toLowerCase();
        if (host === 'youtu.be') {
            const id = url.pathname.split('/').filter(Boolean)[0];
            return id && /^[\w-]{11}$/.test(id) ? id : undefined;
        }
        if (!['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) return undefined;
        const id = url.searchParams.get('v')
            || url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:$|\/)/)?.[1];
        return id && /^[\w-]{11}$/.test(id) ? id : undefined;
    } catch {
        return undefined;
    }
}

export default function ManufacturerVideo({
    brand,
    appliance,
    code,
    videoId,
    videoTitle,
    videoUrl,
    supportUrl,
    showGeneralLibraries = false,
}: ManufacturerVideoProps) {
    const library = getOfficialLibrary(brand);
    const validVideoId = videoId && /^[\w-]{11}$/.test(videoId) ? videoId : undefined;
    const embedId = validVideoId || extractYouTubeId(videoUrl);
    const officialUrl = videoUrl || (validVideoId ? `https://www.youtube.com/watch?v=${validVideoId}` : undefined);
    const hasVideoReference = Boolean(embedId || officialUrl);
    const hasResource = Boolean(hasVideoReference || library || supportUrl || showGeneralLibraries);

    if (!hasResource) return null;

    return (
        <section className="surface-card overflow-hidden p-5 sm:p-7" aria-labelledby="manufacturer-video-heading">
            <p className="text-xs font-black uppercase tracking-[0.15em] text-orange-800">Official video resources</p>
            <h2 id="manufacturer-video-heading" className="mt-2 text-xl font-black tracking-tight text-slate-950">
                {embedId
                    ? (videoTitle || `${brand} ${appliance} troubleshooting video`)
                    : hasVideoReference
                        ? (videoTitle || `Official ${brand} video resource`)
                        : 'Watch the manufacturer’s guidance'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
                {embedId
                    ? `This manufacturer video is embedded using a verified YouTube video ID. Confirm it applies to your exact model${code ? ` and ${code} fault` : ''} before following any repair procedure.`
                    : hasVideoReference
                        ? 'Open the linked manufacturer video resource in a new tab. Confirm the exact model and follow the appliance manual’s safety instructions.'
                        : `No individual video has been verified for this ${appliance.toLowerCase()}${code ? ` ${code} code` : ' repair topic'}. Use the manufacturer’s official resource below rather than an unrelated video.`}
            </p>
            {embedId && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                    <div className="aspect-video">
                        <iframe
                            className="h-full w-full"
                            src={`https://www.youtube-nocookie.com/embed/${embedId}`}
                            title={videoTitle || `${brand} official appliance repair video`}
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
                {officialUrl && (
                    <a href={officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-4 py-2.5 text-center text-xs font-extrabold text-white transition hover:bg-orange-800">
                        {embedId ? 'Open video on YouTube ↗' : 'Open official video resource ↗'}
                    </a>
                )}
                {library && (
                    <a href={library.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-center text-xs font-extrabold text-orange-900 transition hover:bg-orange-100">
                        {library.label} ↗
                    </a>
                )}
                {supportUrl && supportUrl !== library?.url && (
                    <a href={supportUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-center text-xs font-extrabold text-slate-700 transition hover:bg-slate-50">
                        Open cited support reference ↗
                    </a>
                )}
            </div>
            {library && !embedId && <p className="mt-3 text-xs leading-5 text-slate-500">{library.note} Always match the guidance to the model number and follow the manual’s safety instructions.</p>}
            {showGeneralLibraries && !library && (
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {Object.values(OFFICIAL_VIDEO_LIBRARIES).map((resource) => (
                        <a key={resource.url} href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-extrabold text-orange-900 transition hover:bg-orange-100">
                            {resource.label} ↗
                        </a>
                    ))}
                </div>
            )}
        </section>
    );
}
