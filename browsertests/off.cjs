const {chromium}=require('playwright');const assert=require('assert');const fs=require('fs');const cp=require('child_process');
const R=require('path').join(__dirname,'..'),W=fs.mkdtempSync(require('os').tmpdir()+'/allergenen-');(async()=>{
const b=await chromium.launch();
fs.rmSync(W,{recursive:true,force:true});fs.cpSync(R,W+'/app',{recursive:true,filter:s=>!/\/(\.git|node_modules|browsertests)(\/|$)/.test(s)});
const start=()=>new Promise(r=>{const s=cp.spawn('python3',['-m','http.server','8767'],{cwd:W,stdio:'ignore'});setTimeout(()=>r(s),700)});let s=await start();
const c=await b.newContext({viewport:{width:390,height:844}});c.setDefaultTimeout(8000);await c.addInitScript(()=>{localStorage.setItem('allergenen-waarschuwing-1','ja');localStorage.setItem('allergenen-klaar-1','ja')});const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));const U='http://localhost:8767/app/';
await p.goto(U+'#scan');await p.evaluate(async()=>{await caches.open('ander-app');await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r))});
s.kill();await c.setOffline(true);await p.reload();assert(await p.isVisible('#offline'));await p.waitForTimeout(500);await p.screenshot({path:'off.png'});
await p.click('#tabDish');await p.fill('#dish','tosti');await p.click('#dishForm .pill');assert.equal(await p.innerText('#dishResult .v-title'),'Liever niet');
assert(await p.evaluate(()=>document.fonts.ready.then(()=>document.fonts.check('16px Anybody'))));assert.equal(await p.evaluate(()=>fetch('vendor/zxing/zxing_reader.wasm').then(r=>r.status)),200);
await p.click('#tabScan');await p.fill('#code','3017620422003');await p.click('#codeForm .pill');await p.waitForSelector('#error:not([hidden])');assert(/verbinding/.test(await p.innerText('#error')));assert(await p.isHidden('#result'));console.log('offline ok');
// update: half gepubliceerd wordt geweigerd, compleet gaat pas aan als de app rustig is
await c.setOffline(false);s=await start();const V=()=>p.evaluate(async()=>(await caches.keys()).filter(k=>k.startsWith('allergenen')).length+':'+(document.title));
const h=W+'/app/index.html',oud=fs.readFileSync(h,'utf8');const nieuw=oud.replace('<title>Allergenenscanner','<title>NIEUW');fs.writeFileSync(h,nieuw);cp.execSync('node scripts/sw.mjs',{cwd:W+'/app'});fs.writeFileSync(h,oud);
await p.goto(U+'?a');await p.waitForTimeout(1500);assert.equal(await V(),'1:Allergenenscanner');
fs.writeFileSync(h,nieuw);await p.goto(U+'?b#gerecht');await p.fill('#dish','tosti');await p.click('#dishForm .pill');await p.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r.update()));await p.waitForTimeout(1500);
const st=await p.title();if(st==='Allergenenscanner')assert(await p.isVisible('#dishResult'));
await p.goto(U+'?c');await p.waitForFunction(()=>document.title==='NIEUW');await p.waitForTimeout(500);assert.equal(await V(),'1:NIEUW');assert(await p.evaluate(()=>caches.has('ander-app')));console.log('update ok; tijdens resultaat:',st,err);
s.kill();await b.close();fs.rmSync(W,{recursive:true,force:true})})().catch(e=>{console.log(e.stack.slice(0,900));process.exit(1)})
