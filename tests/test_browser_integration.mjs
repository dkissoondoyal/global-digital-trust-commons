import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root=resolve(import.meta.dirname,'..');
const temp=mkdtempSync(join(tmpdir(),'gdtc-browser-'));
const reportPath=join(temp,'report.json');
const python=spawnSync('python3',[join(root,'scripts/assess_http_headers.py'),join(root,'examples/synthetic-response-headers.txt'),'--output',reportPath],{encoding:'utf8'});
assert.equal(python.status,0,python.stderr);
const report=JSON.parse(readFileSync(reportPath,'utf8'));
assert.equal(report.findings.length,3);

test('real Chromium: local JSON import, EN/FR, keyboard, error handling, offline behavior',async()=>{
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage();
    const requests=[];
    page.on('request',r=>requests.push(r.url()));
    await page.route(/^https?:/,route=>route.abort());
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.goto(pathToFileURL(join(root,'prototype/remediation/integrated.html')).href);
    await assert.equal(await page.locator('#results article').count(),0);
    await page.locator('#file').setInputFiles(reportPath);
    await page.locator('#results article').first().waitFor();
    await assert.equal(await page.locator('#results article').count(),3);
    await assert.match(await page.locator('#results').innerText(),/HSTS/);
    await page.locator('#language').selectOption('fr');
    assert.equal(await page.locator('html').getAttribute('lang'),'fr');
    assert.match(await page.locator('#results').innerText(),/Vérification/);
    assert.match(await page.locator('#feedback').innerText(),/Observations affichées : 3.*non vérifiés indépendamment/);
    assert.equal(await page.locator('#results').getAttribute('aria-live'),null);
    await page.locator('#file').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"schema_version":"bad"}')});
    await page.waitForFunction(()=>document.querySelector('#feedback').textContent.startsWith('Rapport invalide'));
    assert.equal(await page.locator('#results article').count(),0);
    assert.equal(await page.locator('#feedback').innerText(),'Rapport invalide. Choisissez un rapport JSON GDTC valide.');
    await page.locator('#language').selectOption('en');
    assert.equal(await page.locator('#feedback').innerText(),'Invalid report. Choose a valid GDTC JSON report.');
    await page.locator('#sample').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#results article').count(),3);
    assert.equal(await page.locator('#sample').evaluate(el=>el===document.activeElement),true);
    assert.match(await page.locator('#feedback').innerText(),/Fictional sample/);
    await page.setViewportSize({width:320,height:800});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'narrow viewport overflow');
    assert.deepEqual(errors,[]);
    assert.deepEqual(requests.filter(url=>/^https?:/i.test(url)),[],'unexpected network request');
  }finally{await browser.close();}
});
test('real Chromium: all knowledge cards EN/FR, stable selection, current links, offline and narrow viewport',async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:800}});
  const requests=[],errors=[];
  page.on('request',r=>requests.push(r.url()));page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:/,route=>route.abort());
  await page.goto(pathToFileURL(join(root,'prototype/remediation/index.html')).href);
  for(const id of ['hsts','dmarc','mfa']){
   await page.locator('#control').selectOption(id);
   for(const lang of ['en','fr']){
    await page.locator('#lang').selectOption(lang);
    await page.locator('#show').focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('html').getAttribute('lang'),lang);
    assert.equal(await page.locator('#control').inputValue(),id);
    assert.equal(await page.locator('#output article').count(),1);
    assert.match(await page.locator('#knowledgeStatus').innerText(),lang==='fr'?/Conseils affichés/:/Guidance displayed/);
    assert.match(await page.locator('#output').innerText(),lang==='fr'?/ficti/:/Fictional/);
    assert.doesNotMatch(await page.locator('#output').innerText(),/synthetic-(http-response|self-report)/);
   }
  }
  await page.locator('#control').selectOption('dmarc');await page.locator('#show').click();
  const hrefs=await page.locator('#output a').evaluateAll(links=>links.map(link=>link.href));
  assert.deepEqual(hrefs,['https://www.rfc-editor.org/info/rfc9989/','https://www.rfc-editor.org/info/rfc9990/','https://www.rfc-editor.org/info/rfc9991/']);
  assert.equal(await page.locator('#output').getAttribute('aria-live'),null);
  await page.setViewportSize({width:320,height:800});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'narrow viewport overflow');
  assert.deepEqual(errors,[]);assert.deepEqual(requests.filter(url=>/^https?:/i.test(url)),[]);
 }finally{await browser.close();}
});
process.on('exit',()=>rmSync(temp,{recursive:true,force:true}));
