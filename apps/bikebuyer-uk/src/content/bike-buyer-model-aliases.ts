/** Explicitly reviewed equivalent model scopes, with original purchase memberships preserved by union.
 * Kept independent of the full source snapshot so public redirect handling stays small. */
export const MODEL_ARCHIVE_ALIASES=Object.freeze([
  {from:'/bike-model/bn125/',to:'/bike-model/bn-125/'},
  {from:'/bike-model/er6-f/',to:'/bike-model/er-6f/'},
  {from:'/bike-model/er6-n/',to:'/bike-model/er-6n/'},
  {from:'/bike-model/g310r/',to:'/bike-model/g-310-r/'},
  {from:'/bike-model/goldstar-650/',to:'/bike-model/gold-star-650/'},
  {from:'/bike-model/gsxr-125/',to:'/bike-model/gsx-r125/'},
  {from:'/bike-model/gsxr-600/',to:'/bike-model/gsx-r600/'},
  {from:'/bike-model/gsxs-125/',to:'/bike-model/gsx-s125/'},
  {from:'/bike-model/v11-lemans/',to:'/bike-model/v11-le-mans/'},
  {from:'/bike-model/z-125-monkey/',to:'/bike-model/z125-monkey/'},
  {from:'/bike-model/mt-125-2/',to:'/bike-model/mt-125/'},
  {from:'/bike-model/yzf-r125-2/',to:'/bike-model/yzf-r125/'},
  // Both saved scopes mean Yamaha YZF-R6; Swanley/Woking are shared, Orpington is retained in the union.
  {from:'/bike-model/yzf-r6-2/',to:'/bike-model/yzf-r6/'},
  // Owner-approved spelling corrections; each pair shares the same verified original purchase.
  {from:'/bike-model/fat-sabbeth-125/',to:'/bike-model/fat-sabbath-125/'},
  {from:'/bike-model/mastif-125/',to:'/bike-model/mastiff-125/'},
  {from:'/bike-model/gt-continetal-535/',to:'/bike-model/gt-continental-535/'},
  {from:'/bike-model/guerella-450/',to:'/bike-model/guerrilla-450/'},
] as const);

export const DEFERRED_MODEL_ARCHIVE_ALIASES:readonly {from:string;to:string;reason:string}[]=Object.freeze([]);

export function canonicalModelArchivePath(path:string):string{
  return MODEL_ARCHIVE_ALIASES.find(alias=>alias.from===path)?.to??path;
}
export function modelArchiveFamilyPaths(path:string):readonly string[]{
  const canonical=canonicalModelArchivePath(path);
  return [canonical,...MODEL_ARCHIVE_ALIASES.filter(alias=>alias.to===canonical).map(alias=>alias.from)];
}
