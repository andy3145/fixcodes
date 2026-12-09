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
        label: 'Samsung Care appliance videos and support',
        url: 'https://www.samsung.com/us/support/home-appliances/home-appliance-accessories/',
        note: 'Samsung support pages provide Samsung Care videos and appliance tutorials.',
    },
    whirlpool: {
        label: 'Whirlpool appliance videos and product help',
        url: 'https://producthelp.whirlpool.com/',
        note: 'Whirlpool Product Help includes manufacturer video tutorials and model-specific support.',
    },
    'lg': {
        label: 'LG support videos and tutorials',
        url: 'https://www.lg.com/us/support',
        note: 'LG support links to its official how-to and troubleshooting video tutorials.',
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
    const officialUrl = videoUrl || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : undefined);
    const hasVerifiedVideo = Boolean(videoId || videoUrl);
    const verifiedEmbed = Boolean(videoId);

    if (!hasVerifiedVideo && !library && !supportUrl && !showGeneralLibraries) return null;

    return (
        <section className="surface-card overflow-hidden p-5 sm:p-7" aria-labelledby="manufacturer-video-heading">
            <p className="text-xs font-black uppercase tracking-[0.15em] text-blue-700">Official video resources</p>
            <h2 id="manufacturer-video-heading" className="mt-2 text-xl font-black tracking-tight text-slate-950">
                {hasVerifiedVideo ? (videoTitle || `${brand} ${appliance} troubleshooting video`) : 'Watch the manufacturer’s guidance'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
                {hasVerifiedVideo
                    ? `This video is listed as a manufacturer-published resource. Confirm it applies to your exact model${code ? ` and ${code} fault` : ''} before following any repair procedure.`
                    : `We only embed videos after verifying that they were published by the manufacturer. No exact video is currently verified for this ${appliance.toLowerCase()}${code ? ` ${code} code` : ' repair topic'}, so use the official resource below rather than an unrelated video.`}
            </p>
            {verifiedEmbed && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                    <div className="aspect-video">
                        <iframe
                            className="h-full w-full"
                            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                            title={videoTitle || `${brand} official appliance repair video`}
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
                {officialUrl && (
                    <a href={officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-blue-800">
                        Open original manufacturer video ↗
                    </a>
                )}
                {library && (
                    <a href={library.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-extrabold text-blue-800 transition hover:bg-blue-100">
                        {library.label} ↗
                    </a>
                )}
                {supportUrl && (
                    <a href={supportUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-700 transition hover:bg-slate-50">
                        Open cited support reference ↗
                    </a>
                )}
            </div>
            {library && !verifiedEmbed && <p className="mt-3 text-xs leading-5 text-slate-500">{library.note} Always match the video to the model number and follow the manual’s safety instructions.</p>}
            {showGeneralLibraries && !library && (
                <div className="mt-4 flex flex-wrap gap-3">
                    {Object.values(OFFICIAL_VIDEO_LIBRARIES).map((resource) => (
                        <a key={resource.url} href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-extrabold text-blue-800 transition hover:bg-blue-100">
                            {resource.label} ↗
                        </a>
                    ))}
                </div>
            )}
        </section>
    );
}
