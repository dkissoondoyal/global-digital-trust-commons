import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import test from 'node:test';
const html=fs.readFileSync(new URL('../prototype/remediation/integrated.html',import.meta.url),'utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];assert.ok(script);
class Element{constructor(){this.children=[];this._text='';this.value='en';this.listeners={};this.files=[];}append(...x){this.children.push(...x);}replaceChildren(...x){this.children=[...x];}addEventListener(k,fn){this.listeners[k]=fn;}set textContent(s){this._text=String(s);this.children=[];}get textContent(){return this._text+this.children.map(x=>x.textContent).join('');}}
const nodes=new Map(),document={documentElement:{lang:'en'},getElementById(id){if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id);},createElement(){return new Element();}},context=vm.createContext({document,Set,Object,JSON,Error});vm.runInContext(script,context);const run=s=>vm.runInContext(s,context);
test('synthetic report displays three remediation cards',()=>{nodes.get('sample').listeners.click();assert.equal(nodes.get('results').children.length,3);assert.match(nodes.get('results').textContent,/HSTS/);});
test('French translation retains observations',()=>{nodes.get('language').value='fr';nodes.get('language').listeners.change();assert.equal(document.documentElement.lang,'fr');assert.match(nodes.get('results').textContent,/Vérification/);});
test('assessor schema accepted',()=>{assert.equal(run("validateReport({schema_version:'0.2-experimental',findings:[{control_id:'hsts',status:'not_observed',evidence_type:'user_supplied_http_headers'}]}).findings.length"),1);});
test('invalid status and duplicate controls rejected',()=>{assert.throws(()=>run("validateReport({schema_version:'0.2-experimental',findings:[{control_id:'hsts',status:'bad',evidence_type:'user_supplied_http_headers'}]})"));assert.throws(()=>run("validateReport({schema_version:'0.2-experimental',findings:[{control_id:'hsts',status:'not_observed',evidence_type:'user_supplied_http_headers'},{control_id:'hsts',status:'not_observed',evidence_type:'user_supplied_http_headers'}]})"));});
test('untrusted source rendered as text',()=>{run("current=validateReport({schema_version:'0.2-experimental',source:'<img src=x onerror=alert(1)>',findings:[{control_id:'hsts',status:'not_observed',evidence_type:'user_supplied_http_headers'}]});render()");assert.match(nodes.get('results').textContent,/<img src=x/);assert.equal(nodes.get('results').children.length,1);});

import {createHash} from 'node:crypto';
const knowledgeHtml=fs.readFileSync(new URL('../prototype/remediation/index.html',import.meta.url),'utf8');
function fresh(markup) {
 const elements=new Map();
 const doc={documentElement:{lang:'en'},title:'',getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id);},createElement(){return new Element();}};
 const ctx=vm.createContext({document:doc,Set,Object,JSON,Error});
 vm.runInContext(markup.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
 return {get:id=>elements.get(id),doc,run:code=>vm.runInContext(code,ctx)};
}
const sampleReport={schema_version:'0.2-experimental',source:'synthetic-fixture',findings:[{control_id:'hsts',status:'not_observed',evidence_type:'user_supplied_http_headers'}]};
const importText=(t,text,size=Buffer.byteLength(text))=>t.get('file').listeners.change({target:{value:'fixture.json',files:[{size,text:async()=>text}]}});
test('all three knowledge records localise title, document language, evidence and retain selection',()=>{
 const t=fresh(knowledgeHtml);
 for(const id of ['hsts','dmarc','mfa']){
  t.get('control').value=id;
  for(const lang of ['en','fr']){
   t.get('lang').value=lang;t.get('lang').listeners.change();
   assert.equal(t.doc.documentElement.lang,lang);assert.equal(t.get('control').value,id);
   assert.equal(t.get('output').children.length,1);assert.match(t.get('output').textContent,lang==='fr'?/ficti/:/Fictional/);
   assert.doesNotMatch(t.get('output').textContent,/synthetic-(http-response|self-report)/);
   assert.match(t.get('knowledgeStatus').textContent,lang==='fr'?/Conseils affichés/:/Guidance displayed/);
  }
 }
});
test('DMARC current references and MFA link are explicit user-click links',()=>{
 const t=fresh(knowledgeHtml);t.get('control').value='dmarc';t.get('show').listeners.click();
 const card=t.get('output').children[0];
 const links=card.children.flatMap(x=>[x,...x.children]).filter(x=>x.href);
 assert.deepEqual(links.map(x=>x.href),['https://www.rfc-editor.org/info/rfc9989/','https://www.rfc-editor.org/info/rfc9990/','https://www.rfc-editor.org/info/rfc9991/']);
 assert.ok(links.every(x=>x.rel==='noopener noreferrer'&&x.target==='_blank'));
 t.get('control').value='mfa';t.get('show').listeners.click();
 assert.ok(t.get('output').children[0].children.some(x=>x.href==='https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics'));
});
test('loaded sample feedback translates and distinguishes fictional provenance',()=>{
 const t=fresh(html);t.get('sample').listeners.click();
 assert.match(t.get('feedback').textContent,/Observations displayed: 3.*Fictional sample/);
 t.get('language').value='fr';t.get('language').listeners.change();
 assert.match(t.get('feedback').textContent,/Observations affichées : 3.*Exemple fictif/);
 assert.match(t.get('results').textContent,/Exemple fictif/);
 assert.doesNotMatch(t.get('results').textContent,/user_supplied_http_headers/);
});
test('an import claiming synthetic source remains labelled unverified in both languages',async()=>{
 const t=fresh(html);await importText(t,JSON.stringify(sampleReport));
 assert.match(t.get('feedback').textContent,/1.*not independently verified/);
 assert.match(t.get('results').textContent,/synthetic-fixture/);
 t.get('language').value='fr';t.get('language').listeners.change();
 assert.match(t.get('feedback').textContent,/1.*non vérifiés indépendamment/);
 assert.doesNotMatch(t.get('feedback').textContent,/Exemple fictif/);
});
test('malformed report clears previous results and localises error without raw exception',async()=>{
 const t=fresh(html);t.get('sample').listeners.click();await importText(t,'{broken');
 assert.equal(t.get('results').children.length,0);assert.equal(t.get('feedback').textContent,'Invalid report. Choose a valid GDTC JSON report.');
 t.get('language').value='fr';t.get('language').listeners.change();
 assert.equal(t.get('feedback').textContent,'Rapport invalide. Choisissez un rapport JSON GDTC valide.');
});
test('oversized file refused before reading and error translates',async()=>{
 const t=fresh(html);let read=false;
 await t.get('file').listeners.change({target:{value:'large.json',files:[{size:65537,text:async()=>{read=true;return '{}';}}]}});
 assert.equal(read,false);assert.match(t.get('feedback').textContent,/64 KiB/);assert.equal(t.get('results').children.length,0);
 t.get('language').value='fr';t.get('language').listeners.change();assert.match(t.get('feedback').textContent,/64 Kio/);
});
test('newer sample cannot be overwritten by stale pending import',async()=>{
 const t=fresh(html);let finish;const deferred=new Promise(resolve=>{finish=resolve;});
 const pending=t.get('file').listeners.change({target:{value:'slow.json',files:[{size:100,text:()=>deferred}]}});
 assert.match(t.get('feedback').textContent,/Reading local file/);
 t.get('sample').listeners.click();finish(JSON.stringify(sampleReport));await pending;
 assert.equal(t.get('results').children.length,3);assert.match(t.get('feedback').textContent,/Fictional sample/);
});
test('newest import wins and empty result is explicit',async()=>{
 const t=fresh(html);let finish;
 const older=t.get('file').listeners.change({target:{value:'slow.json',files:[{size:100,text:()=>new Promise(r=>{finish=r;})}]}});
 await importText(t,JSON.stringify({...sampleReport,findings:[]}));finish(JSON.stringify(sampleReport));await older;
 assert.equal(t.get('results').children.length,0);assert.match(t.get('feedback').textContent,/Observations displayed: 0/);
});
test('both documents pin exact inline script and style with deny-by-default CSP and concise status regions',()=>{
 for(const markup of [html,knowledgeHtml]){
  const policy=markup.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1];assert.ok(policy);
  assert.match(policy,/default-src 'none'/);assert.match(policy,/connect-src 'none'/);assert.doesNotMatch(policy,/unsafe-inline|unsafe-eval/);
  for(const tag of ['script','style']){
   const raw=markup.match(new RegExp('<'+tag+'>([\\s\\S]*?)</'+tag+'>'))[1];
   assert.ok(policy.includes(tag+"-src 'sha256-"+createHash('sha256').update(raw).digest('base64')+"'"));
  }
  assert.ok(markup.indexOf('Content-Security-Policy')<markup.indexOf('<style>'));
  assert.match(markup,/role="status" aria-live="polite" aria-atomic="true"/);
  assert.doesNotMatch(markup,/<main[^>]*aria-live/);
 }
});
