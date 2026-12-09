import fs from 'node:fs';
import path from 'node:path';

const read = (file) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');
const fail = [];
const codes = JSON.parse(read('src/data/codes.json'));
const canonical = codes.filter((item) => !item.aliasOf);
const recommended = canonical.filter((item) => item.replacementPartRecommended !== false);

const required = {
  mkcid: '1',
  mkrid: '711-53200-19255-0',
  campid: '5339190484',
  toolid: '10001',
  mkevt: '1',
};

for (const item of recommended) {
  const label = `${item.brand} / ${item.appliance} / ${item.code}`;
  const raw = item.affiliateLinks?.ebay?.url;
  if (!raw) {
    fail.push(`${label}: missing eBay affiliate URL`);
    continue;
  }

  let url;
  try {
    url = new URL(raw);
  } catch {
    fail.push(`${label}: malformed affiliate URL`);
    continue;
  }

  if (url.protocol !== 'https:' || url.hostname !== 'www.ebay.com' || !url.pathname.startsWith('/sch/')) {
    fail.push(`${label}: expected an HTTPS eBay search URL`);
  }

  for (const [key, value] of Object.entries(required)) {
    if (url.searchParams.get(key) !== value) {
      fail.push(`${label}: ${key} must equal ${value}`);
    }
  }

  if (!url.searchParams.get('customid')) {
    fail.push(`${label}: missing customid`);
  }
}

const equipment = read('src/lib/equipment-catalog.ts');
const tools = read('src/lib/tool-catalog.ts');
const equipmentPage = read('src/app/equipment/[slug]/page.tsx');
const toolPage = read('src/app/tools/[slug]/page.tsx');

const equipmentCount = (equipment.match(/productQuery:/g) || []).length;
const toolCount = (tools.match(/query:'/g) || []).length;

if (equipmentCount < 1) fail.push('Equipment catalog has no product comparison queries');
if (toolCount < 1) fail.push('Tool catalog has no product comparison queries');

function checkTemplate(label, source, customId) {
  for (const [key, value] of Object.entries(required)) {
    if (!source.includes(`${key}=${value}`)) {
      fail.push(`${label}: missing or incorrect ${key} tracking parameter`);
    }
  }
  if (!source.includes(`customid=${customId}`)) fail.push(`${label}: incorrect customid`);
  if (!source.includes('rel="sponsored noopener noreferrer"')) fail.push(`${label}: affiliate link must use sponsored rel`);
  if (!source.includes('Affiliate disclosure:')) fail.push(`${label}: visible nearby affiliate disclosure missing`);
}

checkTemplate('Equipment links', equipmentPage, 'fixcodedb-equipment');
checkTemplate('Tool links', toolPage, 'fixcodedb-tools');

if (fail.length) {
  console.error(`Affiliate audit failed with ${fail.length} issue(s):`);
  for (const issue of fail) console.error(` - ${issue}`);
  process.exit(1);
}

console.log('Affiliate audit passed.');
console.log(` - ${recommended.length} canonical product recommendations checked`);
console.log(` - ${equipmentCount} equipment product searches configured`);
console.log(` - ${toolCount} tool product searches configured`);
console.log(' - EPN campaign and required tracking parameters verified');
console.log(' - sponsored link attributes and visible disclosures verified');
