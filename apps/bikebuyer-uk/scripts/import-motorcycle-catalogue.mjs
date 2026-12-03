import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

/** Only repair explicit, reviewed manufacturer prefixes already present in the supplied rows. */
const splitMakes=[
 ['Benda','Moto','Benda Moto'],
 ['Bluroc','Motorcycles','Bluroc Motorcycles'],
 ['Fantic','Motor','Fantic Motor'],
 ['FB','Mondial','FB Mondial'],
 ['Firefly','Motorcycles','Firefly Motorcycles'],
 ['Gas','Gas','Gas Gas'],
 ['Herald','Motor Co','Herald Motor Co'],
 ['Mash','Motorcycles','Mash Motorcycles'],
 ['MV','Agusta','MV Agusta'],
 ['Moto','Guzzi','Moto Guzzi'],
 ['Moto','Morini','Moto Morini'],
 ['Royal','Alloy','Royal Alloy'],
 ['Royal','Enfield','Royal Enfield'],
 ['Super','Soco','Super Soco'],
 ['Taiwan','Golden Bee','Taiwan Golden Bee'],
 ['WK','Bikes','WK Bikes'],
];
const ambiguousRows=new Map([
 ['GS\tAdventure','Manufacturer/model fragment: the supplied pair does not identify a make or complete model reliably.'],
 ['Gold\tWing','Manufacturer/model fragment: do not infer Honda or a particular Gold Wing model.'],
 ['Super\tAdventure R','Manufacturer/model fragment: do not infer KTM or an engine/model variant.'],
 ['Super\tAdventure S','Manufacturer/model fragment: do not infer KTM or an engine/model variant.'],
 ['Super\tDuke R','Manufacturer/model fragment: do not infer KTM or an engine/model variant.'],
 ['Golden\tLion EV 3000','Ambiguous manufacturer split: retain for owner review rather than guessing Golden Lion.'],
 ['Scutum\tSEAT MO eScooter 125','Unresolved cross-brand pair: do not reassign the supplied Scutum make to SEAT or Silence.'],
]);
const clean=value=>value.normalize('NFC').trim().replace(/\s+/gu,' ');
const key=value=>value.toLocaleLowerCase('en-GB');
const compare=new Intl.Collator('en-GB',{numeric:true,sensitivity:'base'}).compare;

export function importMotorcycleCatalogue(input,{sourceName='Pasted text.txt'}={}){
 const bytes=Buffer.isBuffer(input)?input:Buffer.from(input,'utf8');
 const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes).replace(/^\uFEFF/,'');
 const exclusions=[],normalizations=[],duplicates=[],pairs=new Map(),makes=new Map();
 let inputRows=0;
 for(const [index,line] of text.split(/\r?\n/u).entries()){
  if(!line.trim())continue;
  inputRows++;
  const columns=line.split('\t');
  if(columns.length!==2)throw new Error(`Source line ${index+1} must contain exactly two tab-separated columns.`);
  const original={make:columns[0],model:columns[1]},row={make:clean(columns[0]),model:clean(columns[1])};
  if(!row.make||!row.model||/[\u0000-\u001f\u007f]/u.test(row.make+row.model))throw new Error(`Source line ${index+1} has an empty or invalid make/model.`);
  const excludedReason=ambiguousRows.get(`${row.make}\t${row.model}`);
  if(excludedReason){exclusions.push({line:index+1,...original,reason:excludedReason});continue;}
  let rule;
  if(row.make==='19'&&row.model==='Royal Enfield Interceptor 650'){
   row.make='Royal Enfield';row.model='Interceptor 650';rule='Recover the fully named Royal Enfield pair from the stray numeric first-column row.';
  }else{
   const split=splitMakes.find(([make,prefix])=>row.make===make&&row.model.startsWith(prefix+' '));
   if(split){row.make=split[2];row.model=row.model.slice(split[1].length+1);rule=`Move the explicit ${split[1]} manufacturer prefix from the model column.`;}
  }
  if(row.make.length>80||row.model.length>120||/^\d+$/u.test(row.make))throw new Error(`Source line ${index+1} cannot be represented safely.`);
  if(!rule&&(row.make!==original.make||row.model!==original.model))rule='Trim/collapse whitespace and normalize Unicode NFC without changing model spelling.';
  if(rule)normalizations.push({line:index+1,original,normalized:{...row},reason:rule});
  const pairKey=`${key(row.make)}\t${key(row.model)}`,existing=pairs.get(pairKey);
  if(existing){duplicates.push({line:index+1,...row,keptLine:existing.line,reason:'Duplicate normalized make/model pair; preserve one selectable option.'});continue;}
  pairs.set(pairKey,{line:index+1,...row});
  const makeKey=key(row.make),make=makes.get(makeKey)??{name:row.make,models:[]};
  make.models.push(row.model);makes.set(makeKey,make);
 }
 const catalogueMakes=[...makes.values()].sort((a,b)=>compare(a.name,b.name)).map(make=>({...make,models:make.models.sort(compare)}));
 return {
  schemaVersion:1,
  source:{kind:'user-provided-tsv',name:sourceName,sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length,rows:inputRows},
  policy:{version:1,description:'Only user-provided pairs; reviewed split-brand repairs, conservative ambiguity quarantine and case-insensitive pair deduplication. No external catalogue, invented manufacturer assignment or model enrichment.',splitMakes:splitMakes.map(([fromMake,modelPrefix,toMake])=>({fromMake,modelPrefix,toMake}))},
  totals:{inputRows,acceptedRows:inputRows-exclusions.length,makes:catalogueMakes.length,models:pairs.size,correctedRows:normalizations.length,excludedRows:exclusions.length,duplicateRows:duplicates.length},
  normalizations,exclusions,duplicates,makes:catalogueMakes,
 };
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2),check=args.includes('--check'),source=args.find(arg=>arg!=='--check');
 if(!source)throw new Error('Usage: node scripts/import-motorcycle-catalogue.mjs <source.tsv> [--check]');
 const result=importMotorcycleCatalogue(fs.readFileSync(source),{sourceName:path.basename(source)});
 const output=new URL('../data/bike-buyer/motorcycle-catalogue.json',import.meta.url),json=JSON.stringify(result,null,2)+'\n';
 if(check){if(fs.readFileSync(output,'utf8').replace(/\r\n/gu,'\n')!==json)throw new Error('Generated catalogue differs from the supplied source and reviewed policy.');}
 else fs.writeFileSync(output,json);
 console.log(JSON.stringify({check:'user_supplied_motorcycle_catalogue',matches:true,...result.totals,sourceSha256:result.source.sha256}));
}
