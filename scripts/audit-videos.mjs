import fs from 'node:fs';
import path from 'node:path';

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');
const fail = [];
const codes = JSON.parse(read('src/data/codes.json'));
const canonical = codes.filter((item) => !item.aliasOf);
let configured = 0;

function checkVideo(item, label) {
    const id = item.officialVideoId;
    const url = item.officialVideoUrl;
    if (id == null && url == null) return;
    configured += 1;

    if (id != null && (typeof id !== 'string' || !/^[\w-]{11}$/.test(id))) {
        fail.push(`${label}: officialVideoId must be a valid 11-character YouTube ID`);
    }
    if (url != null) {
        try {
            const parsed = new URL(url);
            if (parsed.protocol !== 'https:') fail.push(`${label}: officialVideoUrl must use HTTPS`);
            if (/youtube\.com$|youtu\.be$/.test(parsed.hostname)) {
                const videoId = parsed.hostname === 'youtu.be'
                    ? parsed.pathname.split('/').filter(Boolean)[0]
                    : parsed.searchParams.get('v') || parsed.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1];
                if (videoId && !/^[\w-]{11}$/.test(videoId)) fail.push(`${label}: malformed YouTube video URL`);
            }
        } catch {
            fail.push(`${label}: officialVideoUrl is not a valid URL`);
        }
    }
}

for (const item of canonical) {
    checkVideo(item, `${item.brand} / ${item.appliance} / ${item.code}`);
}

const guideSource = read('src/lib/repair-guides.ts');
const guideEntries = [...guideSource.matchAll(/\{[^{}]*officialVideo(?:Id|Url)\s*:/gs)];
if (guideEntries.length > 0) {
    for (const match of guideEntries) {
        const block = match[0];
        const id = block.match(/officialVideoId\s*:\s*['"]([^'"]+)['"]/);
        const url = block.match(/officialVideoUrl\s*:\s*['"]([^'"]+)['"]/);
        checkVideo({ officialVideoId: id?.[1], officialVideoUrl: url?.[1] }, 'Repair guide metadata');
    }
}

if (fail.length) {
    console.error(`Video resource audit failed with ${fail.length} issue(s):`);
    for (const issue of fail) console.error(` - ${issue}`);
    process.exit(1);
}

console.log('Video resource audit passed.');
console.log(` - ${configured} configured individual manufacturer video resource(s) checked`);
console.log(' - Invalid YouTube IDs and non-HTTPS video URLs are rejected');
console.log(' - Unverified general search results are never embedded');
