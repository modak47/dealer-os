import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {importMotorcycleCatalogue} from '../scripts/import-motorcycle-catalogue.mjs';
import {motorcycleCatalogue,motorcycleMakes} from '../src/content/motorcycle-catalogue.ts';
import {GET} from '../src/app/api/bike-buyer/catalogue/route.ts';

test('the supplied catalogue retains only reviewed source pairs with traceable corrections and exclusions',()=>{
 const data=JSON.parse(readFileSync(new URL('../data/bike-buyer/motorcycle-catalogue.json',import.meta.url),'utf8'));
 assert.equal(data.source.sha256,'fa532219a86c9243b836a4b9a01fbbe73687aff643f7d2defbbc640194c00834');
 assert.equal(data.source.bytes,32844);assert.equal(data.source.rows,1776);
 assert.equal(data.totals.inputRows,1776);assert.equal(data.totals.models,1768);
 assert.equal(data.totals.makes,98);assert.equal(data.totals.correctedRows,161);
 assert.equal(data.exclusions.length,7);assert.equal(data.duplicates.length,1);
 assert.deepEqual(data.exclusions.map(row=>row.line),[358,380,381,1280,1306,1307,1308]);
 assert.equal(data.duplicates[0].make,'Royal Enfield');assert.equal(data.duplicates[0].model,'Interceptor 650');
 assert.equal(data.makes.reduce((count,make)=>count+make.models.length,0),1768);
 assert.ok(motorcycleMakes.includes('Royal Alloy'));assert.ok(motorcycleMakes.includes('Royal Enfield'));
 assert.ok(motorcycleMakes.includes('Moto Guzzi'));assert.ok(motorcycleMakes.includes('Moto Morini'));
 for(const invalid of ['19','Royal','Moto','MV','FB','Gas','GS','Gold','Golden','Super','Scutum'])assert.ok(!motorcycleMakes.includes(invalid));
 assert.ok(motorcycleCatalogue('Kawasaki').models.includes('Vulcan S Café'));
});

test('the importer conservatively repairs split makes without merging distinct makes or inventing uncertain models',()=>{
 const source='19\tRoyal Enfield Interceptor 650\nRoyal\tEnfield Interceptor 650\nRoyal\tAlloy GP 125\nMoto\tGuzzi V7\nMoto\tMorini X-Cape 650\nGS\tAdventure\nGold\tWing\nSuper\tDuke R\nGolden\tLion EV 3000\nKawasaki\tVulcan S Café';
 const data=importMotorcycleCatalogue(source);
 assert.equal(data.totals.models,5);assert.equal(data.exclusions.length,4);assert.equal(data.duplicates.length,1);
 assert.deepEqual(data.makes.find(make=>make.name==='Moto Guzzi').models,['V7']);
 assert.deepEqual(data.makes.find(make=>make.name==='Moto Morini').models,['X-Cape 650']);
 assert.equal(data.makes.find(make=>make.name==='Royal Enfield').models.filter(model=>model==='Interceptor 650').length,1);
 assert.throws(()=>importMotorcycleCatalogue('Honda\tCB500\textra'),/exactly two/);
 assert.throws(()=>importMotorcycleCatalogue('Honda\t'),/empty or invalid/);
 assert.throws(()=>importMotorcycleCatalogue('19\tUnknown motorcycle'),/represented safely/);
});

test('catalogue lookup is canonical and scoped, with no all-model fallback or mutable shared result',()=>{
 const base=motorcycleCatalogue();assert.equal(base.available,true);assert.deepEqual(base.models,[]);assert.equal(base.make,null);
 const yamaha=motorcycleCatalogue('  yAmAhA ');assert.equal(yamaha.make,'Yamaha');assert.equal(yamaha.models.length,171);assert.ok(yamaha.models.includes('MT-07'));assert.ok(!yamaha.models.includes('CB500'));
 assert.equal(motorcycleCatalogue('Royal   Enfield').make,'Royal Enfield');
 for(const make of ['unknown','__proto__','constructor','Moto','Royal','19'])assert.deepEqual(motorcycleCatalogue(make).models,[]);
 yamaha.models.length=0;yamaha.makes.length=0;assert.equal(motorcycleCatalogue('Yamaha').models.length,171);assert.ok(motorcycleCatalogue().makes.length>80);
});

test('HTTP catalogue validates input and returns only the selected make models with private noindex caching',async()=>{
 const request=query=>new Request(`https://bikebuyer.example.invalid/api/bike-buyer/catalogue${query}`);
 const base=await GET(request(''));assert.equal(base.status,200);assert.deepEqual((await base.json()).models,[]);
 const selected=await GET(request('?make=yamaha'));const body=await selected.json();assert.equal(body.make,'Yamaha');assert.equal(body.models.length,171);
 assert.match(selected.headers.get('cache-control'),/^private/);assert.match(selected.headers.get('x-robots-tag'),/noindex/);
 for(const query of ['?make=unknown','?make=__proto__','?make=']){const response=await GET(request(query));assert.equal(response.status,200);assert.deepEqual((await response.json()).models,[]);}
 for(const query of ['?make='+encodeURIComponent('a'.repeat(81)),'?make=Honda%00','?make=%0AHonda','?make=Honda&make=Yamaha']){const response=await GET(request(query));assert.equal(response.status,400);assert.equal(response.headers.get('cache-control'),'no-store');}
});
