import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
const read = name => JSON.parse(fs.readFileSync(new URL(`../${name}`, import.meta.url),'utf8'));
const summary=read('data/relevance-summary.json');
const historical=read('data/historical-relevance.json');
const expanded=read('data/reviewed-search-completion-2026-09-07.json');
const refreshed=read('data/reviewed-refresh-2026-10-12.json');
const additions=read('data/reviewed-additions-2026-10-27.json');
const november=read('data/reviewed-additions-2026-11-14.json');
const december=read('data/reviewed-additions-2026-12-08.json');
const followup=read('data/reviewed-editorial-2026-12-08.json');
const decemberAudit=read('public-data/search-refresh-2026-12-08.json');
const audit=read('public-data/relevance-audit-2026-09-08.json');
test('every published capability has exactly one auditable relevance decision',()=>{
 const all=[...Object.values(historical),...expanded.map(c=>c.relevance)];
 assert.equal(all.length,6227);
 assert.equal(new Set(all.map(r=>r.id)).size,6227);
 assert.equal(all.some(r=>r.id==='RWE-0115'),false);
 assert.equal(audit.records.length,6227);
 for(const decision of ['Core','Archive','Borderline']) assert.equal(all.filter(r=>r.decision===decision).length,audit.counts[decision]);
 assert.equal(Object.values(audit.counts).reduce((a,b)=>a+b,0),6227);
 const indexed=new Map(audit.records.map(r=>[r.id,r]));
 for(const r of all){assert.ok(r.rationale.length>30);assert.deepEqual(r,indexed.get(r.id));}
});
test('adjacent disaster discoveries remain available outside core',()=>{
 const earthquakes=expanded.filter(c=>/earthquake/i.test(c.name+' '+c.summary));
 assert.ok(earthquakes.length>0);
 const general=earthquakes.filter(c=>!/(epidemiolog|health impact|health outcome)/i.test(c.summary));
 assert.ok(general.length>0);
 for(const c of general) assert.notEqual(c.relevance.decision,'Core',c.id+' '+c.name);
 assert.equal(historical['RWE-0204'].decision,'Archive');
 assert.equal(historical['RWE-0843'].decision,'Core');
});
test('website data contains only core records while the audit and workbook retain the full history',()=>{
 const browser=read('public/data/core-catalogue.json');
 assert.deepEqual(browser,[...expanded.filter(c=>c.relevance.decision==='Core'),...refreshed,...additions,...november,...december,...followup]);
 assert.equal(browser.length+Object.values(historical).filter(r=>r.decision==='Core').length,summary.counts.Core);
 assert.equal(fs.existsSync(new URL('../public/data/reviewed-search-completion-2026-09-07.json',import.meta.url)),false);
 assert.equal(fs.existsSync(new URL('../public/public-data/relevance-audit-2026-09-08.json',import.meta.url)),false);
});
test('refresh cards have unique stable identities and dated primary evidence without renewing historical reviews',()=>{
 const oldIds=new Set([...Object.keys(historical),...expanded.map(c=>c.id)]);
 const oldUrls=new Set(expanded.map(c=>c.url.toLowerCase().replace(/\/$/,'')));
 assert.equal(new Set(refreshed.map(c=>c.id)).size,refreshed.length);
 assert.equal(new Set(refreshed.map(c=>c.url.toLowerCase())).size,refreshed.length);
 for(const c of refreshed){
  assert.ok(!oldIds.has(c.id));assert.ok(!oldUrls.has(c.url.toLowerCase()));
  assert.equal(c.relevance.decision,'Core');assert.equal(c.relevance.reviewedAt,'2026-10-12');
  assert.equal(c.relevance.evidenceLevel,'fresh-primary');assert.match(c.primaryBlobSHA,/^[a-f0-9]{40}$/);
  assert.match(c.primaryTextSHA256,/^[a-f0-9]{64}$/);assert.ok(c.primarySourceURLs.length);
  assert.equal(c.runtime,'Not independently runtime tested');
  assert.equal(c.publicSourceVerified,true);
 }
 assert.equal(summary.counts.Core,audit.counts.Core+refreshed.length+additions.length+november.length+december.length+followup.length);
 assert.equal(summary.totalReviewed,audit.totalReviewed+refreshed.length+additions.length+november.length+december.length+followup.length);
 assert.equal(summary.historicalRelevanceAsOf,audit.asOf);
});
test('requested regulatory additions preserve ownership and hybrid resource types',()=>{
 assert.equal(additions.length,2);
 const intel=additions.find(c=>c.name==='RegIntel-MCP');
 const reg4rwe=additions.find(c=>c.name==='Reg4RWE');
 assert.equal(intel.favorite,true);
 assert.equal(reg4rwe.favorite,false);
 for(const c of additions){
  assert.equal(c.category,'Regulatory & Product Data');
  assert.equal(c.relevance.reviewedAt,'2026-10-27');
  assert.equal(c.relevance.decision,'Core');
  assert.equal(c.runtime,'Not independently runtime tested');
  assert.ok(c.primarySourceURLs.includes(c.url+'/blob/main/README.md'));
  assert.ok(!refreshed.some(old=>old.id===c.id||old.url===c.url));
 }
});

test('all Core cards have exactly one approved browsing category',()=>{
 const {categories, assignments, discoveryTags}=read('data/core-classification.json');
 const expected=[...Object.values(historical).filter(r=>r.decision==='Core').map(r=>r.id),...read('public/data/core-catalogue.json').map(c=>c.id)];
 assert.equal(categories.length,9);
 assert.deepEqual(Object.keys(assignments).sort(),expected.sort());
 assert.deepEqual(new Set(Object.values(assignments)),new Set(categories));
 assert.ok(Object.keys(discoveryTags).every(id=>Object.hasOwn(assignments,id)));
 assert.equal(assignments['RWE-6977'],'Study Design & Analysis');
 assert.equal(assignments['RWE-6982'],'Evidence Review & Synthesis');
 assert.equal(assignments['RWE-6983'],'Data Preparation, Standards & Terminology');
 assert.equal(assignments['RWE-6986'],'Clinical Trial Registries & Results');
});

test('December cards retain unique identities and the published TRIPOD runtime evidence',()=>{
 const previous=[...Object.keys(historical),...expanded.map(c=>c.id),...refreshed.map(c=>c.id),...additions.map(c=>c.id),...november.map(c=>c.id)];
 const ids=[...previous,...december.map(c=>c.id)];
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(decemberAudit.counts.newCoreCards,december.length);
 assert.equal(decemberAudit.counts.coreTotal+followup.length,summary.counts.Core);
 const tripod=december.filter(c=>c.favorite);
 assert.deepEqual(tripod.map(c=>c.name),['TRIPOD+AI MCP','TRIPOD-LLM MCP','TRIPOD-SRMA MCP']);
 for(const card of tripod){
  assert.ok(card.tags.includes('MCP Skills extension'));
  const runtime=decemberAudit.tripodRuntime.modern[card.repository.split('/').at(-1)];
  assert.equal(runtime.tools.length,11);
  assert.ok(runtime.skillsList&&runtime.skillGet&&runtime.skillRead);
 }
});


test('December editorial follow-up preserves published IDs and records net additions',()=>{
 const audit=read('public-data/review-follow-up-2026-12-08.json');
 assert.deepEqual(audit,read('public/public-data/review-follow-up-2026-12-08.json'));
 assert.deepEqual(audit.editorialFollowUp.dispositions,{Held:115,Excluded:216,Included:87,Reconciled:20});
 assert.equal(audit.editorialFollowUp.netNewCoreCards,95);
 assert.equal(audit.publicCoreAfterFollowUp,4400);
 const core=read('public/data/core-catalogue.json');
 assert.equal(new Set(core.map(c=>c.id)).size,core.length);
 assert.deepEqual(audit.candidates.filter(c=>c.disposition==='Included').map(c=>c.registryId).sort(),followup.map(c=>c.id));
 for(const card of december.filter(c=>c.id==='RWE-6990'||c.id==='RWE-6991'||c.id==='RWE-6992')){
  assert.equal(core.find(c=>c.id===card.id).favorite,true);
 }
 assert.equal(core.filter(c=>c.favorite && /tripod-/i.test(c.url)).length,3);
});
