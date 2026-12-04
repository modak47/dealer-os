import type {PreviewModule, PreviewSnapshot} from './cms-page-renderer';

export type EditorialImageAsset = {
  id: string; path: string; width: number; height: number; alt: string; caption: string;
  generated: false; usage: 'licensed-stock-photograph'; scene: 'street'; sourceKind: 'photograph';
  sourceUrl: string; licenseUrl: string; photographer: string; sha256: string; sourceSha256: string;
  sourcePageId?: never;
};

const approvedPhotos: Readonly<Record<string, {sourceUrl: string; licenseUrl: string; photographer: string; publisher: string}>> = {
  'stock-triumph-brighton': {
    sourceUrl: 'https://unsplash.com/photos/a-red-and-black-motorcycle-parked-in-front-of-a-building-ltsqeqXTAz4',
    licenseUrl: 'https://unsplash.com/license', photographer: 'David S', publisher: 'Unsplash',
  },
  'stock-honda-cm125': {
    sourceUrl: 'https://www.pexels.com/photo/honda-125-motorcycle-parked-beside-a-shop-13114459/',
    licenseUrl: 'https://www.pexels.com/license/', photographer: 'Bruno Charlier', publisher: 'Pexels',
  },
  'stock-ktm-duke390': {
    sourceUrl: 'https://unsplash.com/photos/black-and-orange-sports-bike-HRM130IC-7A',
    licenseUrl: 'https://unsplash.com/license', photographer: 'Thomas Koppensteiner', publisher: 'Unsplash',
  },
  'stock-yamaha-sports': {
    sourceUrl: 'https://unsplash.com/photos/black-yamaha-sports-bike-parked-on-parking-lot-yvjQ9kfIEA0',
    licenseUrl: 'https://unsplash.com/license', photographer: 'Zane Lee', publisher: 'Unsplash',
  },
  'stock-kawasaki-forest': {
    sourceUrl: 'https://www.pexels.com/photo/a-green-kawasaki-ninja-8991394/',
    licenseUrl: 'https://www.pexels.com/license/', photographer: 'Alari Tammsalu', publisher: 'Pexels',
  },
  'stock-kawasaki-street': {
    sourceUrl: 'https://www.pexels.com/photo/a-green-motorcycle-parked-on-the-road-5365737/',
    licenseUrl: 'https://www.pexels.com/license/', photographer: 'Kipras Zabeliauskas', publisher: 'Pexels',
  },
};
const homepageSlots: Readonly<Record<string, readonly string[]>> = {
  'bb-guides': ['stock-triumph-brighton', 'stock-yamaha-sports', 'stock-kawasaki-forest'],
};
const innerTypes = new Set(['guide', 'faq', 'location', 'company']);

function validAsset(asset: EditorialImageAsset): boolean {
  if (!asset || typeof asset !== 'object') return false;
  const approved = approvedPhotos[asset.id];
  return Boolean(approved) && asset.generated === false && asset.usage === 'licensed-stock-photograph'
    && asset.scene === 'street' && asset.sourceKind === 'photograph' && asset.sourcePageId === undefined
    && asset.sourceUrl === approved.sourceUrl && asset.licenseUrl === approved.licenseUrl
    && asset.photographer === approved.photographer
    && typeof asset.path === 'string' && /^\/bike-buyer\/[a-zA-Z0-9/_.-]+$/.test(asset.path)
    && !asset.path.includes('..') && !asset.path.includes('//')
    && !/\/(?:private|review|preview)(?:\/|$)|(?:grey|gray)[-_ ]?van/i.test(asset.path)
    && Number.isSafeInteger(asset.width) && asset.width > 0 && asset.width <= 10000
    && Number.isSafeInteger(asset.height) && asset.height > 0 && asset.height <= 10000
    && typeof asset.alt === 'string' && Boolean(asset.alt.trim())
    && typeof asset.caption === 'string' && Boolean(asset.caption.trim()) && asset.caption.length <= 2000
    && typeof asset.sha256 === 'string' && /^[0-9a-f]{64}$/.test(asset.sha256)
    && typeof asset.sourceSha256 === 'string' && /^[0-9a-f]{64}$/.test(asset.sourceSha256);
}

function registry(assets: readonly EditorialImageAsset[]): Map<string, EditorialImageAsset> {
  const valid = assets.filter(validAsset);
  // Conflicting IDs cannot make selection depend on caller ordering.
  return new Map(valid.filter(asset => valid.filter(other => other.id === asset.id).length === 1).map(asset => [asset.id, asset]));
}

function stableHash(value: string): number {
  let hash = 2166136261;
  for (const character of value) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return hash >>> 0;
}

function homepageModule(module: PreviewModule, assets: Map<string, EditorialImageAsset>): PreviewModule {
  if (module.type === 'bb-team') {
    const asset = assets.get('stock-triumph-brighton');
    return asset ? {...module, fields: {...module.fields, imageId: asset.id, alt: asset.alt}} : module;
  }
  const slots = homepageSlots[module.type];
  if (!slots || !Array.isArray(module.fields.items)) return module;
  let changed = false;
  const items = module.fields.items.map((item: unknown, index: number) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return item;
    const asset = assets.get(slots[index]);
    if (!asset) return item;
    changed = true;
    return {...item, imageId: asset.id, alt: asset.alt};
  });
  return changed ? {...module, fields: {...module.fields, items}} : module;
}

/** Homepage-only overlay; the original three process photographs remain untouched. */
export function withEditorialImages(page: PreviewSnapshot, assets: readonly EditorialImageAsset[]): PreviewSnapshot {
  const brand = (page as PreviewSnapshot & {brandId?: string}).brandId;
  if (brand !== undefined && brand !== 'bike-buyer-uk' || page.sourceArchive) return page;
  const available = registry(assets);
  if (!available.size) return page;
  if (page.type === 'home' && page.path === '/') {
    const modules = page.modules.map(module => homepageModule(module, available));
    return modules.some((module, index) => module !== page.modules[index]) ? {...page, modules} : page;
  }
  return page;
}

export type SourceImagePin = {path: string; sha256: string};
export type AssignedEditorialImage = {
  src: string; width: number; height: number; alt: string; caption: string;
  sourcePageId?: string; sourceImageSha256?: string;
};
type Candidate = {image: AssignedEditorialImage; hash: string; sourceHash?: string; make: string; sourcePath: string; scooter: boolean};

const processPurchases = new Set([
  '/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/',
  '/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/',
  '/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/',
]);
const ownBrand = (page: PreviewSnapshot) => {
  const brand = (page as PreviewSnapshot & {brandId?: string}).brandId;
  return brand === undefined || brand === 'bike-buyer-uk';
};
const articleOf = (page: PreviewSnapshot) => page.modules.find(module => module.type === 'bb-article');
const eligible = (page: PreviewSnapshot) => ownBrand(page) && !page.sourceArchive && innerTypes.has(page.type)
  && page.path !== '/about-us/company-information/' && Boolean(articleOf(page));
const comparePath = (a: {path: string}, b: {path: string}) => a.path.localeCompare(b.path, 'en');
const compareCandidate = (a: Candidate, b: Candidate) => stableHash(a.sourcePath) - stableHash(b.sourcePath)
  || a.sourcePath.localeCompare(b.sourcePath, 'en');

function pinnedImages(pins: readonly SourceImagePin[]): Map<string, string> {
  const grouped = new Map<string, Set<string>>();
  for (const pin of pins) {
    if (!/^public\/bike-buyer\/imported\/[a-zA-Z0-9_.-]+\.(?:webp|jpe?g|png)$/.test(pin.path)
      || !/^[0-9a-f]{64}$/.test(pin.sha256)) continue;
    const path = pin.path.slice('public'.length);
    if (!grouped.has(path)) grouped.set(path, new Set());
    grouped.get(path)!.add(pin.sha256);
  }
  return new Map([...grouped].filter(([, hashes]) => hashes.size === 1).map(([path, hashes]) => [path, [...hashes][0]]));
}

function archiveCandidates(pages: readonly PreviewSnapshot[], pins: Map<string, string>): Candidate[] {
  const seenPaths = new Set<string>(), seenHashes = new Set<string>(), candidates: Candidate[] = [];
  for (const page of pages.slice().sort(comparePath)) {
    if (!ownBrand(page) || page.type !== 'purchase' || page.sourceArchive || processPurchases.has(page.path)
      || !/^\/bike\/[a-z0-9-]+\/$/.test(page.path)) continue;
    const original = articleOf(page)?.fields.image as Record<string, unknown> | undefined;
    const match = page.h1.match(/^(.+?) (motorcycle|scooter) purchased in .+$/i);
    if (!original || !match || original.generated === true
      || original.usage !== undefined && original.usage !== 'source-photograph'
      || typeof original.src !== 'string' || typeof original.width !== 'number' || typeof original.height !== 'number'
      || !Number.isSafeInteger(original.width) || !Number.isSafeInteger(original.height)
      || original.width < 1000 || original.height < 600 || original.width / original.height < 1.2
      || original.width > 10000 || original.height > 10000) continue;
    const hash = pins.get(original.src);
    if (!hash || seenPaths.has(original.src) || seenHashes.has(hash)) continue;
    seenPaths.add(original.src); seenHashes.add(hash);
    const model = match[1].trim();
    const items = page.modules.find(module => module.type === 'links')?.fields.items;
    const manufacturer = Array.isArray(items) ? items.find(item => item && typeof item.pageId === 'string'
      && /^\/sell-your-.+-(?:motorcycle|scooter)\/$/.test(item.pageId))?.pageId as string | undefined : undefined;
    const make = manufacturer?.match(/^\/sell-your-(.+)-(?:motorcycle|scooter)\/$/)?.[1] ?? model.split(' ')[0];
    candidates.push({
      image: {src: original.src, width: original.width, height: original.height,
        alt: model + ' from the Bike Buyer UK purchase archive', caption: 'Purchase archive: ' + model + '.',
        sourcePageId: page.path, sourceImageSha256: hash},
      hash, make, sourcePath: page.path, scooter: match[2].toLowerCase() === 'scooter',
    });
  }
  const groups = new Map<string, Candidate[]>();
  for (const candidate of candidates) {
    if (!groups.has(candidate.make)) groups.set(candidate.make, []);
    groups.get(candidate.make)!.push(candidate);
  }
  for (const group of groups.values()) group.sort(compareCandidate);
  const makes = [...groups.keys()].sort((a, b) => stableHash(a) - stableHash(b) || a.localeCompare(b, 'en'));
  const mixed: Candidate[] = [];
  for (let index = 0; mixed.length < candidates.length; index++)
    for (const make of makes) if (groups.get(make)![index]) mixed.push(groups.get(make)![index]);
  return mixed;
}

/** Allocate distinct, provenanced photos across the complete editorial catalogue.
 * Guides receive original purchase photos first. Other pages use approved stock
 * once each, then other archive photos; exhaustion never repeats a photo. */
export function withDistinctEditorialImages(
  pages: readonly PreviewSnapshot[], stock: readonly EditorialImageAsset[], sourcePins: readonly SourceImagePin[],
): PreviewSnapshot[] {
  const pins = pinnedImages(sourcePins), available = registry(stock);
  const archive = archiveCandidates(pages, pins);
  const stockPhotos: Candidate[] = [...available.values()].sort((a, b) => a.id.localeCompare(b.id, 'en')).map(asset => ({
    image: {src: asset.path, width: asset.width, height: asset.height, alt: asset.alt, caption: asset.caption},
    hash: asset.sha256, sourceHash: asset.sourceSha256, make: '', sourcePath: asset.sourceUrl, scooter: false,
  }));
  const used = new Set<string>(), assignments = new Map<string, AssignedEditorialImage>();
  const keys = (candidate: Candidate) => [candidate.image.src, candidate.hash, candidate.sourceHash].filter(Boolean) as string[];
  for (const page of pages.filter(eligible)) {
    const existing = articleOf(page)?.fields.image as AssignedEditorialImage | undefined;
    if (!existing) continue;
    used.add(existing.src);
    const hash = pins.get(existing.src) ?? [...available.values()].find(asset => asset.path === existing.src)?.sha256;
    if (hash) used.add(hash);
  }
  const targets = pages.filter(page => eligible(page) && !articleOf(page)!.fields.image);
  const guides = targets.filter(page => page.type === 'guide').sort((a, b) => {
    const rank = (page: PreviewSnapshot) => /piaggio/.test(page.path) ? 0 : /scooter/.test(page.path) ? 1 : 2;
    return rank(a) - rank(b) || comparePath(a, b);
  });
  function take(pool: Candidate[], predicate: (candidate: Candidate) => boolean = () => true): Candidate | undefined {
    return pool.find(candidate => predicate(candidate) && keys(candidate).every(key => !used.has(key)));
  }
  function assign(page: PreviewSnapshot, candidate: Candidate | undefined) {
    if (!candidate) return;
    keys(candidate).forEach(key => used.add(key)); assignments.set(page.path, candidate.image);
  }
  for (const page of guides) {
    const topic = /piaggio/.test(page.path) ? (candidate: Candidate) => /^Purchase archive: Piaggio MP3\b/.test(candidate.image.caption)
      : /scooter/.test(page.path) ? (candidate: Candidate) => candidate.scooter : () => true;
    assign(page, take(archive, topic) ?? take(archive));
  }
  for (const page of targets.filter(page => page.type !== 'guide').sort(comparePath))
    assign(page, take(stockPhotos) ?? take(archive));
  return pages.map(page => {
    const image = assignments.get(page.path);
    if (!image || !eligible(page) || articleOf(page)!.fields.image) return page;
    const article = articleOf(page)!;
    return {...page, modules: page.modules.map(module => module === article ? {...module, fields: {...module.fields, image}} : module)};
  });
}

