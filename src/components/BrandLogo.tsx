'use client';

import { useState } from 'react';

interface BrandLogoProps {
    brand: string;
}

const LOGO_SLUGS: Record<string, string> = {
    bosch: 'bosch',
    carrier: 'carrier',
    daikin: 'daikin',
    frigidaire: 'frigidaire',
    ge: 'ge',
    haier: 'haier',
    kitchenaid: 'kitchenaid',
    lg: 'lg',
    maytag: 'maytag',
    'mitsubishi electric': 'mitsubishielectric',
    panasonic: 'panasonic',
    samsung: 'samsung',
    sharp: 'sharp',
    whirlpool: 'whirlpool',
};

const BRAND_COLORS: Record<string, string> = {
    bosch: '#e60012',
    bryant: '#c62828',
    carrier: '#005a9c',
    daikin: '#0072bc',
    frigidaire: '#004b87',
    ge: '#1b4e9b',
    goodman: '#bd1e2d',
    haier: '#0072ce',
    kenmore: '#b51f2a',
    kitchenaid: '#a6192e',
    lg: '#a50034',
    lennox: '#164f9a',
    maytag: '#173a63',
    'mitsubishi electric': '#d71920',
    panasonic: '#c41230',
    rheem: '#c41230',
    samsung: '#1428a0',
    sharp: '#d71920',
    trane: '#c41230',
    whirlpool: '#174ea6',
    york: '#005a9c',
};

function getInitials(brand: string): string {
    const words = brand.trim().split(/\s+/).filter(Boolean);
    if (words.length > 1) return words.map((word) => word[0]).join('').slice(0, 2).toUpperCase();
    return brand.slice(0, 2).toUpperCase();
}

export default function BrandLogo({ brand }: BrandLogoProps) {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);
    const key = brand.trim().toLowerCase();
    const slug = LOGO_SLUGS[key];
    const color = BRAND_COLORS[key] || '#475569';
    const logoUrl = slug ? `https://cdn.simpleicons.org/${slug}/${color.replace('#', '')}` : undefined;

    return (
        <span
            className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            aria-hidden="true"
        >
            <span
                className={`absolute inset-0 flex items-center justify-center text-sm font-black tracking-tight transition-opacity ${loaded ? 'opacity-0' : 'opacity-100'}`}
                style={{ color, backgroundColor: `${color}12` }}
            >
                {getInitials(brand)}
            </span>
            {logoUrl && !failed && (
                <img
                    src={logoUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setLoaded(true)}
                    onError={() => setFailed(true)}
                    className={`relative h-8 w-8 object-contain transition-opacity ${loaded ? 'opacity-100' : 'opacity-0'}`}
                />
            )}
        </span>
    );
}
