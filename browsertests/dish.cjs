const {chromium}=require('playwright');const assert=require('assert');(async()=>{const b=await chromium.launch();
await Promise.all([['light',390],['dark',320]].map(async([s,w])=>{const p=await(await b.newContext({viewport:{width:w,height:844},colorScheme:s})).newPage();await p.addInitScript(()=>{localStorage.setItem('allergenen-waarschuwing-1','ja');localStorage.setItem('allergenen-klaar-1','ja')});const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
const shot=(n,f)=>p.waitForTimeout(500).then(()=>p.screenshot({path:`g-${s}-${n}.png`,fullPage:f}));const T=()=>p.innerText('#dishResult .v-title');
await p.goto('http://localhost:8766/');await p.click('#tabDish');await p.waitForTimeout(700);await shot('0');
await p.fill('#dish','tos');await shot('1');await p.click('#dishHints button');assert.equal(await T(),'Liever niet');await shot('2',true);
await p.click('.parts button:text-is("Kaas")');assert.equal(await T(),'Vraag het na');await shot('3',true);
const go=async t=>{await p.fill('#dish',t);await p.click('#dishForm .pill');return T()};
assert.equal(await go('glas water'),'Niet verwacht');await shot('4',true);assert.equal(await go('blorp'),'Onbekend');assert.equal(await go('vegan burger met friet'),'Vraag het na');await shot('5',true);
await p.click('#tabSet');await p.click('details[data-groep=groente] summary');const L=p.locator('label:has(input[name=a-aardappel][value=ja])');await L.evaluate(e=>e.scrollIntoView({block:'center'}));await L.click();assert(await p.isChecked('input[name=a-aardappel][value=ja]'));
await p.click('#tabDish');assert.equal(await T(),'Liever niet');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);console.log(s,w,'gerecht ok',err)}));await b.close()})().catch(e=>{console.log(e);process.exit(1)})
