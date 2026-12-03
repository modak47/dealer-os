import catalogue from '../../data/bike-buyer/motorcycle-catalogue.json' with {type:'json'};

/** The API owns this immutable registry; callers can choose a make, never supply catalogue records. */
export type MotorcycleCatalogueResponse={available:true;makes:string[];models:string[];make:string|null};
const makeKey=(value:string)=>value.normalize('NFC').trim().replace(/\s+/gu,' ').toLocaleLowerCase('en-GB');
const records=new Map(catalogue.makes.map(record=>[makeKey(record.name),{name:record.name,models:Object.freeze([...record.models])}]));
export const motorcycleMakes:readonly string[]=Object.freeze(catalogue.makes.map(record=>record.name));

export function motorcycleCatalogue(make?:string|null):MotorcycleCatalogueResponse{
 const record=make?records.get(makeKey(make)):undefined;
 return {available:true,makes:[...motorcycleMakes],models:record?[...record.models]:[],make:record?.name??null};
}
