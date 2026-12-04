import snapshots from '../../data/bike-buyer/staged-pages.json' with {type:'json'};

type SourceRoute={path:string;sourceArchive?:boolean};

/** Exact saved taxonomy routes only. Commercial make/location landings are not this policy. */
export const SOURCE_TAXONOMY_PATHS:readonly string[]=Object.freeze(
  (snapshots as readonly SourceRoute[]).filter(page=>page.sourceArchive===true).map(page=>page.path).sort(),
);
const taxonomyPaths=new Set(SOURCE_TAXONOMY_PATHS);
const taxonomyPolicy=Object.freeze({index:false,follow:true,reason:'source-taxonomy-awaiting-review'} as const);
export function taxonomySeoPolicy(path:string){return taxonomyPaths.has(path)?taxonomyPolicy:null;}
export {MODEL_ARCHIVE_ALIASES,DEFERRED_MODEL_ARCHIVE_ALIASES,canonicalModelArchivePath,modelArchiveFamilyPaths} from './bike-buyer-model-aliases.ts';
