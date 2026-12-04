import snapshots from '../../data/bike-buyer/staged-pages.json' with {type:'json'};

type SourceRoute={path:string;sourceArchive?:boolean};

/** Exact saved taxonomy routes only. Commercial make/location landings are not this policy. */
export const SOURCE_TAXONOMY_PATHS:readonly string[]=Object.freeze(
  (snapshots as readonly SourceRoute[]).filter(page=>page.sourceArchive===true).map(page=>page.path).sort(),
);
const taxonomyPaths=new Set(SOURCE_TAXONOMY_PATHS);
/** Six source-backed purchase galleries approved for future production indexing on 4 December 2026. */
export const APPROVED_GALLERY_INDEX_PATHS=Object.freeze([
 '/bike-model/honda/','/bike-model/yamaha/','/bike-model/sinnis/',
 '/bike-model/cb125f/','/bike-model/cb125r/','/bike-model/cb500x/',
] as const);
const approvedGalleryPaths=new Set<string>(APPROVED_GALLERY_INDEX_PATHS);
const taxonomyPolicy=Object.freeze({index:false,follow:true,reason:'source-taxonomy-awaiting-review'} as const);
const approvedGalleryPolicy=Object.freeze({index:true,follow:true,reason:'owner-approved-source-gallery'} as const);
export function taxonomySeoPolicy(path:string){return taxonomyPaths.has(path)?approvedGalleryPaths.has(path)?approvedGalleryPolicy:taxonomyPolicy:null;}
export {MODEL_ARCHIVE_ALIASES,DEFERRED_MODEL_ARCHIVE_ALIASES,canonicalModelArchivePath,modelArchiveFamilyPaths} from './bike-buyer-model-aliases.ts';
