import type { MetadataRoute } from 'next';
import {
    canonicalCodes,
    codesForAppliance,
    codesForBrand,
    codesForBrandAppliance,
    getAppliances,
    getBrands,
} from '@/lib/codes';
import { symptoms } from '@/lib/symptoms';
import { repairGuides } from '@/lib/repair-guides';
import { equipmentGuides } from '@/lib/equipment-catalog';
import { toolGuides } from '@/lib/tool-catalog';
import {
    applianceHref,
    brandApplianceHref,
    brandHref,
    codeHref,
    symptomHref,
} from '@/lib/slug';

const BASE_URL = 'https://www.fixcodedb.com';
const SITE_UPDATED = '2026-12-09';
const MIN_GUIDES_FOR_SITEMAP = 8;

function latestUpdated(items: { updatedAt?: string }[]): string {
    return items
        .map((item) => item.updatedAt)
        .filter((value): value is string => Boolean(value))
        .sort()
        .at(-1) || SITE_UPDATED;
}

export default function sitemap(): MetadataRoute.Sitemap {
    const codeUrls: MetadataRoute.Sitemap = canonicalCodes.map((item) => ({
        url: `${BASE_URL}${codeHref(item.brand, item.appliance, item.code)}`,
        lastModified: item.updatedAt || SITE_UPDATED,
    }));

    const brandUrls: MetadataRoute.Sitemap = getBrands()
        .map((brand) => ({ brand, items: codesForBrand(brand) }))
        .filter(({ items }) => items.length >= MIN_GUIDES_FOR_SITEMAP)
        .map(({ brand, items }) => ({
            url: `${BASE_URL}${brandHref(brand)}`,
            lastModified: latestUpdated(items),
        }));

    const applianceUrls: MetadataRoute.Sitemap = getAppliances()
        .map((appliance) => ({ appliance, items: codesForAppliance(appliance) }))
        .filter(({ items }) => items.length >= MIN_GUIDES_FOR_SITEMAP)
        .map(({ appliance, items }) => ({
            url: `${BASE_URL}${applianceHref(appliance)}`,
            lastModified: latestUpdated(items),
        }));

    const brandAppliancePairs = Array.from(
        new Set(canonicalCodes.map((item) => `${item.brand}|||${item.appliance}`)),
    );

    const brandApplianceUrls: MetadataRoute.Sitemap = brandAppliancePairs
        .map((pair) => {
            const [brand, appliance] = pair.split('|||');
            const items = codesForBrandAppliance(brand, appliance);
            return { brand, appliance, items };
        })
        .filter(({ items }) => items.length >= MIN_GUIDES_FOR_SITEMAP)
        .map(({ brand, appliance, items }) => ({
            url: `${BASE_URL}${brandApplianceHref(brand, appliance)}`,
            lastModified: latestUpdated(items),
        }));

    const symptomUrls: MetadataRoute.Sitemap = symptoms.map((symptom) => ({
        url: `${BASE_URL}${symptomHref(symptom.slug)}`,
        lastModified: SITE_UPDATED,
    }));

    const repairGuideUrls: MetadataRoute.Sitemap = repairGuides.map((guide) => ({
        url: `${BASE_URL}/guides/${guide.slug}`,
        lastModified: guide.updatedAt || SITE_UPDATED,
        images: [`${BASE_URL}/guides/${guide.slug}/image`],
    }));

    return [
        { url: BASE_URL, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/about`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/model-number`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/safety`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/privacy`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/affiliate-disclosure`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/terms`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/contact`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/guides`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/equipment`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/tools`, lastModified: SITE_UPDATED },
        { url: `${BASE_URL}/troubleshooting/front-load-washer-not-draining`, lastModified: SITE_UPDATED },
        ...brandUrls,
        ...applianceUrls,
        ...brandApplianceUrls,
        ...symptomUrls,
        ...repairGuideUrls,
        ...equipmentGuides.map((item) => ({ url: `${BASE_URL}/equipment/${item.slug}`, lastModified: SITE_UPDATED })),
        ...toolGuides.map((item) => ({ url: `${BASE_URL}/tools/${item.slug}`, lastModified: SITE_UPDATED })),
        ...codeUrls,
    ];
}
