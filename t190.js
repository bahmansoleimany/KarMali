const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:430,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
let f=0;const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)f++};
await pg.evaluate(()=>{S.settings.ob=Object.assign(S.settings.ob||{},{done:true});try{obHide()}catch(e){}
 const p=Object.assign(newProject('hourly'),{id:'h1',name:'ساعتی',startDate:fromJ(1405,1,1),closed:false});S.projects.push(p);S.days=[];ui.tab='quick';ui.pid='h1';render()});
await pg.waitForTimeout(200);
// manual entry: click manual half of the entry tile
await pg.click('[data-act="qtime"][data-k="in"]');await pg.waitForTimeout(200);
ok('small sheet has only time',await pg.evaluate(()=>!!document.querySelector('#qt-t')&&!document.querySelector('#df-next')));
await pg.fill('#qt-t','06:00');await pg.click('#sheet [data-sheet="0"]');await pg.waitForTimeout(200);
const r1=await pg.evaluate(()=>{const d=S.days.find(x=>x.pid==='h1');return d&&{in:d.in,out:d.out}});
ok('entry saved without exit',r1&&r1.in==='06:00'&&!r1.out,JSON.stringify(r1));
await pg.evaluate(()=>{ui.tab='quick';render()});await pg.waitForTimeout(200);
await pg.click('[data-act="qtime"][data-k="out"]');await pg.waitForTimeout(200);
await pg.fill('#qt-t','05:00');await pg.click('#sheet [data-sheet="0"]');await pg.waitForTimeout(200);
ok('exit before entry blocked',await pg.evaluate(()=>!S.days[0].out));
await pg.fill('#qt-t','06:01');await pg.evaluate(()=>{document.querySelector('#sheet [data-sheet="0"]').click()});await pg.waitForTimeout(200);
const r2=await pg.evaluate(()=>S.days[0].out);
ok("exit saved",!!r2,String(r2));
// rounding
const rr=await pg.evaluate(()=>({n:rndCalc(1234567),u:rndCalc(1234567,'up'),d:rndCalc(1234567,'down'),o:rndCalc(1234567,'off'),k:rndCalc(1999500)}));
ok('round near',rr.n.v===1235000&&rr.n.adj===433);ok('up',rr.u.v===1235000);ok('down',rr.d.v===1234000&&rr.d.adj===-567);ok('off',rr.o.v===1234567&&rr.o.adj===0);
// invoice render with rounding
const pages=await pg.evaluate(async()=>{const p=Object.assign(newProject('invoice'),{id:'pj',name:'ف',closed:false});S.projects.push(p);
 const j={id:'jj',pid:'pj',no:'ABC-001',invoiceDate:todayISO(),cur:'toman',lines:[{k:'svc',desc:'خدمت',unit:'',qty:0,price:0,total:1234567}],amount:1235000,roundAdj:433,subtotal:1234567};
 const d=await drawInvoice(j);return d.pages.length});
ok('invoice with round row renders',pages>=1);
ok('no errs',errs.length===0,errs.join('|'));console.log('FAILS',f);await b.close();process.exit(f?1:0)})();
