// Rebuilds zoom-games.js, the list of Steam games that ZOOM Platform also sells:
//   node update-zoom-games.mjs
// ZOOM Platform doesn't publish Steam IDs, so games are matched by title and then checked by
// developer or publisher. Pairs that fail the check are printed and left out; add the correct
// ones to CONFIRMED.
import { writeFileSync } from 'node:fs';

const ZOOM = 'https://www.zoom-platform.com';

/** Pairs checked by hand: Steam app ID → ZOOM Platform slug. */
const CONFIRMED = {
  1630: 'disciples-2-gold', // sold as Rise of the Elves
  1620: 'jagged-alliance-2',
  1930: 'two-worlds-epic-edition',
  3810: 'bloodrayne-1',
  3820: 'bloodrayne-2',
  12320: 'sacred-gold',
  63910: 'kings-bounty-crossworlds-goty-edition',
  254840: 'ground-control-2-operation-exodus-special-edition',
  281220: 'bloodrayne-betrayal',
  283270: 'jagged-alliance',
  289800: 'dracula-1-resurrection',
  294770: 'haegemonia-gold-edition',
  323250: 'hexus',
  493320: 'killing-time',
  612520: 'sudden-strike-2-total-victory',
  623920: 'chicago-1930-prohibition',
  633950: 'fall-of-light',
  1028760: 'snow-battle-princess-sayuki',
  1105460: 'flight-of-the-amazon-queen',
  1437760: 'peripeteia',
  2152730: 'actua-tennis',
  2497510: 'detective-montgomery-fox-the-case-of-the-diamond-necklace',
  2765600: 'schrodingers-cat-experiment',
  2799350: 'emperor-of-the-fading-suns-enhanced-edition',
  3843560: 'combat-mission-barbarossa-to-berlin',
  3843570: 'combat-mission-afrika-korps',
};

const NOT_GAMES = /\(DLC\)|soundtrack|e-?book|art book|comic book|digital deluxe content/i;

async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url);
    if (response.ok) return response.json();
    if (response.status === 404) return null;
    if (attempt === 4) throw new Error(`HTTP ${response.status}: ${url}`);
    await new Promise((resolve) => setTimeout(resolve, attempt * 20_000));
  }
}

/** Array.map for async callbacks, five at a time. */
async function mapAsync(items, callback) {
  const results = [];
  const queue = items.entries();
  const worker = async () => {
    for (const [index, item] of queue) results[index] = await callback(item);
  };
  await Promise.all(Array.from({ length: 5 }, worker));
  return results;
}

/** The whole catalog. The search only answers to a browser session, so this starts one. */
async function getCatalog() {
  const session = await fetch(`${ZOOM}/public/searchfilters`);
  const cookies = session.headers.getSetCookie().map((cookie) => cookie.split(';')[0]);
  const token = cookies.find((cookie) => cookie.startsWith('XSRF-TOKEN=')).slice('XSRF-TOKEN='.length);
  const catalog = [];
  for (let page = 0; ; page++) {
    const response = await fetch(`${ZOOM}/search`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Cookie: cookies.join('; '),
        'X-XSRF-TOKEN': decodeURIComponent(token),
      },
      body: JSON.stringify({ search_type: 'search', page, text: '' }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.url}`);
    const products = await response.json();
    if (!products.length) return catalog;
    catalog.push(...products);
  }
}

const ROMAN = { ii: 2, iii: 3, iv: 4, v: 5, vi: 6 };

const normalize = (title) =>
  title
    .replace(/[™®©]/g, '')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’\p{M}]/gu, '')
    .split(/[^\p{L}\p{N}]+/u)
    .map((word) => ROMAN[word] ?? word)
    .join('');

const withoutBrackets = (title) => title.replace(/\s*\([^)]*\)/g, '').trim();
const withoutEdition = (title) =>
  withoutBrackets(title).replace(/\s*(:|\s[-–])\s[^:–]*\b(edition|goty|cut|package|plus)\b.*$/i, '');

const GENERIC_WORDS = new Set(['the', 'jordan', 'digital', 'team', 'studio', 'games', 'game', 'big', 'red', 'black']);

/** The first distinctive word: "Rebellion" and "Rebellion Developments" are the same company. */
const companyKey = (name) => {
  const words = name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const index = words.findIndex((word) => !GENERIC_WORDS.has(word));
  return words.slice(0, index + 1).join(' ') || name;
};

async function findSteamGame(product) {
  const titles = [...new Set([product.name, withoutBrackets(product.name), withoutEdition(product.name)])];
  for (const [index, title] of titles.entries()) {
    const params = new URLSearchParams({ term: title, cc: 'us', l: 'english' });
    const { items } = await getJson(`https://store.steampowered.com/api/storesearch/?${params}`);
    const match = items.find((item) => item.type === 'app' && normalize(item.name) === normalize(title));
    if (match) return { appId: match.id, steamTitle: match.name, rank: index };
  }
  return null;
}

const companies = ({ developers = [], publishers = [] }) =>
  [...developers, ...publishers].map((company) => company.name ?? company);

async function check({ slug, appId }) {
  const { product } = await getJson(`${ZOOM}/public/product/${slug}`);
  const zoomCompanies = companies(product);
  const keys = new Set(zoomCompanies.map(companyKey));
  const isKnown = (name) => keys.has(companyKey(name));

  // GOG's database comes first because Steam allows only about 200 of these requests in 5 minutes.
  const gog = await getJson(`https://gamesdb.gog.com/platforms/steam/external_releases/${appId}`);
  if (gog && companies(gog.game).some(isKnown)) return { ok: true };
  const steam = await getJson(`https://store.steampowered.com/api/appdetails?appids=${appId}&cc=us&l=english`);
  const steamCompanies = companies(steam[appId].data ?? {});
  return { ok: steamCompanies.some(isKnown), zoomCompanies, steamCompanies };
}

const catalog = (await getCatalog()).filter(({ name }) => !NOT_GAMES.test(name));
const confirmedSlugs = new Set(Object.values(CONFIRMED));
const found = await mapAsync(catalog, async (product) => {
  if (confirmedSlugs.has(product.slug)) return null;
  const game = await findSteamGame(product);
  return game && { ...game, slug: product.slug, zoomTitle: product.name };
});

// If several editions match one Steam game, the closest title wins.
const pairs = new Map();
for (const pair of found.filter(Boolean).sort((a, b) => a.rank - b.rank)) {
  if (!(pair.appId in CONFIRMED) && !pairs.has(pair.appId)) pairs.set(pair.appId, pair);
}

const games = { ...CONFIRMED };
await mapAsync([...pairs.values()], async (pair) => {
  const { ok, zoomCompanies, steamCompanies } = await check(pair);
  if (ok) games[pair.appId] = pair.slug;
  else {
    console.log(`${pair.appId}: '${pair.slug}', // ${pair.zoomTitle} [${zoomCompanies}] = ${pair.steamTitle} [${steamCompanies}]`);
  }
});

const lines = Object.entries(games).map(([appId, slug]) => `  ${appId}: '${slug}',\n`);
writeFileSync(
  new URL('zoom-games.js', import.meta.url),
  `// Steam app ID → ZOOM Platform slug. Generated by update-zoom-games.mjs.\nconst ZOOM_GAMES = {\n${lines.join('')}};\n`,
);
console.log(`${catalog.length} games on ZOOM Platform, ${lines.length} matched to Steam`);
