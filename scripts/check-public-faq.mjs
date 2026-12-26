import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const root='storefront/';
const db=JSON.parse(readFileSync(root+'knowledge/garakmall-public-facts-v1.json','utf8'));
const guide=readFileSync(root+'market-guide.html','utf8');
assert.equal(db.entries.length,12);
for(let i=0;i<12;i++){assert.ok(guide.includes('id="garak-faq-'+(i+1)+'"'));assert.ok(guide.includes(db.entries[i].question));}
for(const [path,n] of Object.entries({'prices.html':3,'coupons.html':5,'market-map.html':6,'category/seafood.html':10,'community/merchants.html':9,'merchant-center.html':11,'index.html':2})){
 const html=readFileSync(root+path,'utf8');
 assert.ok(html.includes('/market-guide.html#garak-faq-'+n),path);
 assert.ok(html.includes(db.entries[n-1].question),path);
}
console.log('Public FAQ source and 7 pages passed');
