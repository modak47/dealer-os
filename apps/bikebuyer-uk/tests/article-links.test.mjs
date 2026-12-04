import test from 'node:test';
import assert from 'node:assert/strict';
import {articleLinkMatches} from '../src/content/bike-buyer-article-links.ts';
import {preservedArticleBlocks} from '../src/content/bike-buyer-preservation.ts';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

function renderedText(block,matches){let cursor=0,text='';for(const match of matches){text+=block.text.slice(cursor,match.start)+match.text;cursor=match.end;}return text+block.text.slice(cursor);}
test('non-breaking whitespace matches use exact original labels and UTF-16 cursor positions',()=>{
 const block={text:'🏍 First AJS bike. Next\u00a0Honda\u202fbike.',links:[{text:'First\u00a0AJS\u00a0bike',href:'/first/'},{text:'Next Honda bike',href:'/next/'}]};
 const matches=articleLinkMatches(block);assert.equal(matches.length,2);assert.equal(matches[0].start,3);assert.equal(matches[0].text,'First AJS bike');assert.equal(matches[1].text,'Next\u00a0Honda\u202fbike');
 assert.ok(matches.every(match=>block.text.slice(match.start,match.end)===match.text));assert.equal(renderedText(block,matches),block.text);
});
test('ordered repeated labels never overlap or move surrounding body text',()=>{
 const block={text:'AJS bike, then AJS\u00a0bike and a final sentence.',links:[{text:'AJS\u00a0bike',href:'/first/'},{text:'AJS bike',href:'/second/'},{text:'missing label',href:'/absent/'}]};
 const matches=articleLinkMatches(block);assert.deepEqual(matches.map(match=>match.href),['/first/','/second/']);assert.ok(matches[1].start>=matches[0].end);assert.equal(renderedText(block,matches),block.text);
});
test('different whitespace run lengths map to the exact original span without shifting later anchors',()=>{
 const block={text:'🏍 Five easy steps. Then AJS\u00a0\t  motorcycles, and Honda bike.',links:[{text:'Five  easy\u00a0\u00a0steps',href:'/steps/'},{text:'AJS motorcycles',href:'/ajs/'},{text:'Honda  bike',href:'/honda/'}]};
 const matches=articleLinkMatches(block);assert.deepEqual(matches.map(match=>match.text),['Five easy steps','AJS\u00a0\t  motorcycles','Honda bike']);assert.equal(matches[2].start,block.text.indexOf('Honda bike'));assert.equal(renderedText(block,matches),block.text);
});
test('editorial replacementLinks are matched without resurrecting removed source claims',()=>{
 const page={path:'/example/',type:'guide',modules:[{type:'bb-article',fields:{blocks:[{tag:'p',text:'Old source claim',links:[{text:'Old source claim',href:'/old/'}]}],corrections:[{original:'Old source claim',replacement:'How do you pay for AJS motorcycles?',replacementLinks:[{text:'How do you pay for\u00a0AJS\u00a0motorcycles?',href:'/faqs/payment-and-collection/'}]}]}}]};
 const block=preservedArticleBlocks(page)[0],matches=articleLinkMatches(block);assert.deepEqual(matches.map(match=>({text:match.text,href:match.href})),[{text:'How do you pay for AJS motorcycles?',href:'/faqs/payment-and-collection/'}]);assert.equal(renderedText(block,matches),block.text);
});
test('all617 effective pages retain their exact text and every previously matched article link',()=>{
 const code=`const {stagedPages}=require('./src/content/bike-buyer-staging.ts'),{preservedArticleBlocks}=require('./src/content/bike-buyer-preservation.ts'),{articleLinkMatches}=require('./src/content/bike-buyer-article-links.ts');let gained=0,lost=0,textChanged=0;for(const page of stagedPages)for(const block of preservedArticleBlocks(page)){const matches=articleLinkMatches(block);let rendered='',cursor=0;for(const m of matches){rendered+=block.text.slice(cursor,m.start)+m.text;cursor=m.end;}rendered+=block.text.slice(cursor);if(rendered!==block.text)textChanged++;cursor=0;const old=new Set();for(const[i,l]of(block.links??[]).entries()){const label=l.text.trim(),at=block.text.indexOf(label,cursor);if(!label||at<0)continue;old.add(i);cursor=at+label.length;}for(const i of old)if(!matches.some(m=>m.index===i))lost++;gained+=matches.filter(m=>!old.has(m.index)).length;}console.log(JSON.stringify({pages:stagedPages.length,gained,lost,textChanged}));`;
 const result=JSON.parse(execFileSync(process.execPath,['--import','tsx','-e',code],{cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8'}));
 // The approved Auto Trader replacement uses matching labels throughout;
 // its six former whitespace-repair cases no longer belong to the source corpus.
 assert.deepEqual(result,{pages:617,gained:918,lost:0,textChanged:0});
});
