/** Public-source snapshots for protected design previews, not approved CMS facts. Relations are explicit. */
export type ArchiveRecord = {
  id: string; brandId: string; title: string; makeId: string; modelId: string;
  locationId: string; coverageId: string; locationLabel: string; image: string;
  pageId: string; makePageId: string; makeLabel: string; locationPageId: string; locationPageLabel: string; review: 'pending';
};
export const archiveRecords: ArchiveRecord[] = [
  { id:'bmw-brighton',makePageId:'/sell-your-bmw-motorcycle/',makeLabel:'BMW',locationPageId:'/sell-my-bike-in-brighton/',locationPageLabel:'Brighton',brandId:'bike-buyer-uk',title:'BMW R1200GS',makeId:'bmw',modelId:'bmw-r1200gs',locationId:'brighton',coverageId:'east-sussex',locationLabel:'Brighton',image:'bmw-bike',pageId:'/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/',review:'pending' },
  { id:'ducati-brighton',makePageId:'/sell-your-ducati-motorcycle/',makeLabel:'Ducati',locationPageId:'/sell-my-bike-in-brighton/',locationPageLabel:'Brighton',brandId:'bike-buyer-uk',title:'Ducati Monster S2R 1000',makeId:'ducati',modelId:'ducati-monster-s2r-1000',locationId:'brighton',coverageId:'east-sussex',locationLabel:'Brighton',image:'hero',pageId:'/bike/ducati-monster-s2r-1000-motorcycle-purchased-in-brighton-sussex/',review:'pending' },
  { id:'honda-guildford',makePageId:'/sell-your-honda-motorcycle/',makeLabel:'Honda',locationPageId:'/sell-my-bike-in-surrey/',locationPageLabel:'Surrey',brandId:'bike-buyer-uk',title:'Honda CB1000R',makeId:'honda',modelId:'honda-cb1000r',locationId:'guildford',coverageId:'surrey',locationLabel:'Guildford',image:'honda-bike',pageId:'/bike/honda-cb1000r-motorcycle-purchased-in-guildford-surrey/',review:'pending' },
  { id:'yamaha-petersfield',makePageId:'/sell-your-yamaha-motorcycle/',makeLabel:'Yamaha',locationPageId:'/sell-my-bike-in-hampshire/',locationPageLabel:'Hampshire',brandId:'bike-buyer-uk',title:'Yamaha MT-09',makeId:'yamaha',modelId:'yamaha-mt09',locationId:'petersfield',coverageId:'hampshire',locationLabel:'Petersfield',image:'yamaha-bike',pageId:'/bike/yamaha-mt-09-motorcycle-purchased-in-petersfield-hampshire/',review:'pending' },
];
export function selectArchiveRecords(records: readonly ArchiveRecord[], options: { brandId: string; locationId?: string; coverageId?: string; makeId?: string; modelId?: string; excludeId?: string; count?: number }): ArchiveRecord[] {
  const seen = new Set<string>();
  return records.filter(r => {
    if(r.brandId !== options.brandId || r.id === options.excludeId || seen.has(r.id)) return false;
    if(options.locationId && r.locationId !== options.locationId) return false;
    if(options.coverageId && r.coverageId !== options.coverageId) return false;
    if(options.makeId && r.makeId !== options.makeId) return false;
    if(options.modelId && r.modelId !== options.modelId) return false;
    seen.add(r.id); return true;
  }).slice(0,Math.max(0,Math.min(options.count ?? 3,12)));
}
