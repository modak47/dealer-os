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
  'bb-process': ['stock-honda-cm125', 'stock-ktm-duke390', 'stock-kawasaki-street'],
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

function choose(path: string, assets: Map<string, EditorialImageAsset>): EditorialImageAsset | undefined {
  const ordered = [...assets.values()].sort((a, b) => a.id.localeCompare(b.id, 'en'));
  let hash = 2166136261;
  for (const character of path) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return ordered.length ? ordered[(hash >>> 0) % ordered.length] : undefined;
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

/** Only the six approved licensed photographs can enter these presentation overlays. */
export function withEditorialImages(page: PreviewSnapshot, assets: readonly EditorialImageAsset[]): PreviewSnapshot {
  const brand = (page as PreviewSnapshot & {brandId?: string}).brandId;
  if (brand !== undefined && brand !== 'bike-buyer-uk' || page.sourceArchive) return page;
  const available = registry(assets);
  if (!available.size) return page;
  if (page.type === 'home' && page.path === '/') {
    const modules = page.modules.map(module => homepageModule(module, available));
    return modules.some((module, index) => module !== page.modules[index]) ? {...page, modules} : page;
  }
  if (!innerTypes.has(page.type) || page.path === '/about-us/company-information/') return page;
  const article = page.modules.find(module => module.type === 'bb-article');
  if (!article || article.fields.image) return page;
  // Generic stock imagery makes no scooter, collection, ownership or location claim.
  const asset = choose(page.path, available);
  if (!asset) return page;
  const image = {src: asset.path, width: asset.width, height: asset.height, alt: asset.alt, caption: asset.caption};
  return {...page, modules: page.modules.map(module => module === article ? {...module, fields: {...module.fields, image}} : module)};
}

