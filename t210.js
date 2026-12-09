const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:400,height:850}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
let f=0;const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)f++};
await pg.evaluate(()=>{S.settings.ob=Object.assign(S.settings.ob||{},{done:true});try{obHide()}catch(e){}S.settings.banks=[];S.settings.accounts=['حساب اصلی'];render()});
await pg.evaluate(()=>H.quickInv());await pg.waitForTimeout(300);
ok('sheet open with buyer fields',await pg.evaluate(()=>!!document.querySelector('#qb-fam')&&!!document.querySelector('#qi-act')&&!!document.querySelector('#qb-pay')));
// add a row via draft directly, then fill buyer, pay now
await pg.evaluate(()=>{ui.invDraft.lines.push({k:'svc',desc:'تعویض شیر پکیج',unit:'',qty:0,price:5000000,total:5000000});openInvoice(ui.invDraft.pid,true)});
await pg.fill('#qb-fam','احمدی');await pg.fill('#qb-first','رضا');await pg.fill('#qb-phone','09121234567');await pg.fill('#qb-addr','تهران، خیابان آزادی');
await pg.check('#qb-pay');await pg.selectOption('#qb-acct','حساب اصلی');
await pg.click('[data-sheet="0"]');await pg.waitForTimeout(700);
let r=await pg.evaluate(()=>({jobs:S.jobs.map(j=>({no:j.no,amt:j.amount,b:j.buyer,t:j.title})),pays:S.pays.map(p=>({a:p.amount,tk:p.tk,tt:p.tt})),cust:S.cust,proj:S.projects.map(p=>p.name+':'+!!p.daily),cl:S.clients.map(c=>c.name+'/'+c.kind+'/'+c.abbr)}));
console.log(JSON.stringify(r));
ok('invoice issued with buyer',r.jobs.length===1&&r.jobs[0].b&&r.jobs[0].b.name==='رضا احمدی');
ok('paid now',r.pays.length===1&&r.pays[0].a===r.jobs[0].amt&&r.pays[0].tk&&r.pays[0].tt==='job');
ok('customer saved',r.cust&&r.cust.length===1);
// second invoice unpaid for same customer by phone; autofill
await pg.evaluate(()=>{closeSheet();H.quickInv();ui.invDraft.lines.push({k:'svc',desc:'سرویس سالانه پکیج',unit:'',qty:0,price:3200000,total:3200000});openInvoice(ui.invDraft.pid,true)});
await pg.fill('#qb-phone','09121234567');await pg.dispatchEvent('#qb-phone','change');
ok('autofill family',await pg.evaluate(()=>document.querySelector('#qb-fam').value==='احمدی'));
await pg.click('[data-sheet="0"]');await pg.waitForTimeout(600);
r=await pg.evaluate(()=>({n:S.jobs.length,nos:S.jobs.map(j=>j.no),cust:CU().length}));
ok('2 invoices same series, 1 customer',r.n===2&&r.cust===1&&r.nos[0].split('-')[0]===r.nos[1].split('-')[0]);
// a third customer different
await pg.evaluate(()=>{closeSheet();H.quickInv();ui.invDraft.lines.push({k:'svc',desc:'نصب لامپ',unit:'',qty:0,price:700000,total:700000});openInvoice(ui.invDraft.pid,true)});
await pg.fill('#qb-fam','کریمی');await pg.fill('#qb-addr','شیراز');await pg.click('[data-sheet="0"]');await pg.waitForTimeout(600);
// missing family blocked
await pg.evaluate(()=>{closeSheet();H.quickInv();ui.invDraft.lines.push({k:'svc',desc:'x',unit:'',qty:0,price:1000,total:1000});openInvoice(ui.invDraft.pid,true)});
const before=await pg.evaluate(()=>S.jobs.length);await pg.click('[data-sheet="0"]');await pg.waitForTimeout(300);
ok('blocked without family',await pg.evaluate(b=>S.jobs.length===b,before));
await pg.evaluate(()=>{closeSheet();ui.invDraft=null;ui.tab='fin';ui.fin='docs';render()});
// search
const q=async(t)=>{return await pg.evaluate(t=>{ui.dq=t;return (docsList().match(/data-act="openInvDoc"/g)||[]).length},t)};
ok('empty search = 3',await q('')===3);
ok('name search رضا',await q('رضا')===2);
ok('narrow: احمدی 0912',await q('احمدی 0912')===2&&await q('کریمی 0912')===0);
ok('phone digits (persian)',await q('۰۹۱۲۱۲۳')===2);
ok('address',await q('شیراز')===1);
ok('line desc',await q('پکیج')===2);
ok('amount',await q('700000')===1||await q('۷۰,۰۰۰')===1);
ok('no match',await q('زیزی')===0);
ok('kind label phone',await pg.evaluate(()=>{ui.dq='09121234567';return docsList().includes('شماره تماس')}));
// filter: unpaid
await pg.evaluate(()=>{ui.dq='';ui.dfl={st:'unpaid',sort:'ad',per:'all',act:''}});
ok('unpaid filter = 2',await pg.evaluate(()=>(docsList().match(/data-act="openInvDoc"/g)||[]).length)===2);
ok('sum shown',await pg.evaluate(()=>docsList().includes('جمع مبلغ فاکتورهای پیداشده')));
await pg.evaluate(()=>{ui.dfl=null;render()});
await pg.screenshot({path:'/home/claude/tests/q1.png',fullPage:false});
// view buyer in invoice


console.log('ERRS',errs);console.log('FAILS',f);await b.close()})();
