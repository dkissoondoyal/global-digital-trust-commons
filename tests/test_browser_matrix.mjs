import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import axe from 'axe-core';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const engines={chromium,firefox,webkit};
const engine=process.env.GDTC_BROWSER;
assert.ok(Object.hasOwn(engines,engine),'GDTC_BROWSER must be chromium, firefox or webkit');
const base=resolve(import.meta.dirname,'../prototype/remediation');
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'];
const widths=[320,390,768,1280];

async function visit(browser,name,fn){
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const requests=[],errors=[];
 page.on('request',r=>{if(/^https?:/i.test(r.url()))requests.push(r.url());});
 page.on('pageerror',e=>errors.push(e.message));
 await page.route(/^https?:/i,r=>r.abort());
 try{
   await page.goto(pathToFileURL(join(base,name)).href);
   await fn(page);
   assert.deepEqual(requests,[],'unexpected HTTP(S) request');
   assert.deepEqual(errors,[],'unexpected JavaScript error');
 }finally{await page.close();}
}
async function assertLayout(page,context) {
 for(const width of widths){
   await page.setViewportSize({width,height:900});
   const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth}));
   assert.ok(size.scroll<=size.viewport+1,context+' overflow at '+width+': '+JSON.stringify(size));
 }
}
async function audit(page,context){
 // Playwright only injects the accessibility engine in the test context.
 // Do not bypass CSP or add axe to the application payload.
 await page.evaluate(axe.source);
 const result=await page.evaluate(async tags=>{
   const r=await window.axe.run(document,{runOnly:{type:'tag',values:tags}});
   return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>v.id),passes:r.passes.length};
 },tags);
 assert.ok(result.passes>0,'axe did not run');
 console.log('AXE '+engine+' '+context+' '+JSON.stringify(result));
 assert.deepEqual(result.violations,[],context);
}
async function tabTo(page,selector){
 await page.keyboard.press('Tab');
 assert.equal(await page.locator(selector).evaluate(e=>e===document.activeElement),true,'Tab target '+selector);
 assert.ok(await page.locator(selector).evaluate(e=>getComputedStyle(e).outlineStyle!=='none'),'focus indicator '+selector);
}

test(engine+': knowledge EN/FR, keyboard, reflow, automated accessibility',async()=>{
 const browser=await engines[engine].launch({headless:true});
 try{await visit(browser,'index.html',async page=>{
   for(const lang of ['en','fr']){
     await page.locator('#lang').selectOption(lang);
     assert.equal(await page.locator('html').getAttribute('lang'),lang);
     assert.equal(await page.getByRole('region',{name:lang==='en'?'Illustrative assessment':'Évaluation illustrative'}).count(),1);
     assert.equal(await page.getByRole('combobox').count(),2);
     for(const id of ['hsts','dmarc','mfa']){
       await page.locator('#control').selectOption(id);
       await page.locator('#show').click();
       assert.equal(await page.locator('#output article').count(),1);
       assert.equal(await page.locator('#output ol li').count(),3);
       assert.equal(await page.locator('#output a').count(),id==='dmarc'?3:1);
       assert.match(await page.getByRole('status').innerText(),lang==='fr'?/Conseils affichés/:/Guidance displayed/);
       // GH04.5: French safety guidance must retain the English safeguards.
       if(lang==='fr'&&id==='hsts'){
         const actions=await page.locator('#output ol').innerText();
         assert.match(actions,/sous-domaines.*retour arrière/);
         assert.match(actions,/navigation et les redirections/);
       }
       if(lang==='fr'&&id==='dmarc'){
         assert.match(await page.locator('#output ol').innerText(),/uniquement après avoir validé les flux de courriels légitimes/);
         assert.match(await page.locator('#output article').innerText(),/rapports agrégés \(RFC 9990\) au fil du temps/);
       }
       await assertLayout(page,'knowledge '+lang+' '+id);
       await audit(page,'knowledge '+lang+' '+id);
     }
   }
   await page.locator('#lang').focus();
   await tabTo(page,'#control');await tabTo(page,'#show');
   await page.keyboard.press('Enter');
   await tabTo(page,'#output a');
   await page.keyboard.press('Shift+Tab');
   assert.equal(await page.locator('#show').evaluate(e=>e===document.activeElement),true);
 })}finally{await browser.close();}
});

test(engine+': evidence EN/FR, local sample/import/rejection, reflow, automated accessibility',async()=>{
 const browser=await engines[engine].launch({headless:true});
 try{await visit(browser,'integrated.html',async page=>{
   const fixture={schema_version:'0.2-experimental',source:'x'.repeat(512),findings:[
     {control_id:'hsts',status:'not_observed',evidence_type:'user_supplied_http_headers'},
     {control_id:'csp',status:'requires_review',evidence_type:'user_supplied_http_headers'},
     {control_id:'nosniff',status:'observed_review_configuration',evidence_type:'user_supplied_http_headers'}
   ]};
   const file=buffer=>({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(buffer)});
   for(const lang of ['en','fr']){
     await page.locator('#language').selectOption(lang);
     assert.equal(await page.locator('html').getAttribute('lang'),lang);
     assert.equal(await page.getByRole('region',{name:lang==='en'?'Local evidence and guided remediation':'Preuves locales et remédiation guidée'}).count(),1);
     if(lang==='fr'){
       assert.match(await page.locator('#instructions').innerText(),/évaluation hors ligne des en-têtes HTTP/);
       assert.match(await page.locator('#instructions').innerText(),/session du navigateur/);
     }
     await page.locator('#sample').click();
     assert.equal(await page.locator('#results article').count(),3);
     assert.match(await page.getByRole('status').innerText(),lang==='fr'?/Exemple fictif/:/Fictional sample/);
     await assertLayout(page,'sample '+lang);await audit(page,'sample '+lang);
     await page.locator('#file').setInputFiles(file(JSON.stringify(fixture)));
     await page.locator('#results article').first().waitFor();
     assert.equal(await page.locator('#results article').count(),3);
     assert.match(await page.getByRole('status').innerText(),lang==='fr'?/non vérifiés indépendamment/:/not independently verified/);
     await assertLayout(page,'import '+lang);await audit(page,'import '+lang);
     await page.locator('#file').setInputFiles(file('{INVALID'));
     await page.waitForFunction(()=>/Invalid report|Rapport invalide/.test(document.querySelector('#feedback').textContent));
     assert.equal(await page.locator('#results article').count(),0);
     await assertLayout(page,'invalid '+lang);await audit(page,'invalid '+lang);
     await page.locator('#file').setInputFiles(file('x'.repeat(65537)));
     await page.waitForFunction(()=>/64 KiB|64 Kio/.test(document.querySelector('#feedback').textContent));
     assert.equal(await page.locator('#results article').count(),0);
   }
   await page.locator('#language').focus();await tabTo(page,'#sample');
   await page.keyboard.press('Enter');
   assert.equal(await page.locator('#results article').count(),3);
   await tabTo(page,'#file');await tabTo(page,'#results article:first-child a');
   await page.keyboard.press('Shift+Tab');
   assert.equal(await page.locator('#file').evaluate(e=>e===document.activeElement),true);
 })}finally{await browser.close();}
});
