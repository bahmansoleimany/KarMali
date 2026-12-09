const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:850}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
let f=0;const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)f++};
await pg.evaluate(()=>{S.settings.ob=Object.assign(S.settings.ob||{},{done:true});try{obHide()}catch(e){}S.settings.accounts=['حساب اصلی'];
 S.clients=[{id:'ck',name:'فروش روزمره',kind:'daily',abbr:'FRR'}];S.projects=[Object.assign(newProject('invoice'),{id:'dh',name:'فروش روزمره',clientId:'ck',daily:true})];render()});
ok('rename migration',await pg.evaluate(()=>S.projects[0].name==='مشتریان روزمره'&&S.clients[0].name==='مشتریان روزمره'));
// 3 buttons
await pg.evaluate(()=>{ui.tab='proj';render()});
const bt=await pg.evaluate(()=>[...document.querySelectorAll('.acts.three .btn')].map(x=>{const r=x.getBoundingClientRect();return[Math.round(r.width),Math.round(r.height),Math.round(r.left)]}));
console.log(JSON.stringify(bt));ok('three equal',bt.length===3&&bt.every(x=>x[0]===bt[0][0]&&x[1]===bt[0][1])&&bt.every(x=>x[2]>=0&&x[2]+x[0]<=390));
// quick tab
await pg.evaluate(()=>{ui.tab='quick';ui.pid='dh';render()});
ok('quick tab tiles',await pg.evaluate(()=>!!document.querySelector('[data-act=quickInv]')&&!!document.querySelector('[data-act=newPro][data-pid=dh]')&&!document.querySelector('[data-act=newSess]')));
// create quick pro-forma
await pg.evaluate(()=>{ui.invDraft=null;H.newPro({pid:'dh'})});await pg.waitForTimeout(300);
ok('pro buyer fields',await pg.evaluate(()=>!!document.querySelector('#qb-fam')));
await pg.evaluate(()=>{ui.invDraft.lines.push({k:'svc',desc:'تعمیر',unit:'',qty:0,price:2000000,total:2000000});openProforma(ui.invDraft.pid,true)});
await pg.click('[data-sheet="0"]');await pg.waitForTimeout(300);
ok('blocked w/o family',await pg.evaluate(()=>PQ().length===0));
await pg.fill('#qb-fam','نوری');await pg.fill('#qb-phone','09350000000');await pg.click('[data-sheet="0"]');await pg.waitForTimeout(700);
ok('pro saved with buyer',await pg.evaluate(()=>PQ().length===1&&PQ()[0].buyer&&PQ()[0].buyer.name==='نوری'));
await pg.evaluate(()=>{closeSheet();ui.tab='days';ui.pid='dh';render()});
ok('work tab: no session button, pro listed',await pg.evaluate(()=>!document.querySelector('[data-act=newSess]')&&document.body.innerText.includes('پیش‌فاکتورهای فعال')));
// convert with pay-now
await pg.evaluate(()=>{proConvert(PQ()[0].id)});await pg.waitForTimeout(300);
await pg.check('#pc-pay');await pg.selectOption('#pc-acct','حساب اصلی');await pg.click('#sheet [data-sheet="1"]');await pg.waitForTimeout(700);
const r=await pg.evaluate(()=>({j:S.jobs.length,b:S.jobs[0]&&S.jobs[0].buyer&&S.jobs[0].buyer.name,p:S.pays.length,st:PQ()[0].status}));
console.log(JSON.stringify(r));ok('converted with buyer + paid',r.j===1&&r.b==='نوری'&&r.p===1&&r.st==='converted');
// unpaid invoice via quick
await pg.evaluate(()=>{closeSheet();H.quickInv();ui.invDraft.lines.push({k:'svc',desc:'سرویس',unit:'',qty:0,price:900000,total:900000});openInvoice(ui.invDraft.pid,true)});
await pg.fill('#qb-fam','کاظمی');await pg.click('[data-sheet="0"]');await pg.waitForTimeout(600);
await pg.evaluate(()=>{closeSheet();ui.tab='days';ui.pid='dh';render()});
const wv=await pg.evaluate(()=>{const t=document.body.innerText;return{un:t.includes('وصول‌نشده'),pd:t.includes('وصول‌شده'),n:document.querySelectorAll('[data-act=openInvDoc]').length}});
console.log(JSON.stringify(wv));ok('work tab shows both groups',wv.un&&wv.pd&&wv.n===2);
await pg.evaluate(()=>window.scrollTo(0,0));await pg.screenshot({path:'/home/claude/tests/d1.png'});
// reports for daily project
const rp=await pg.evaluate(()=>{const o={};['both','work','money'].forEach(c=>{ui.rcont=c;ui.tab='money';ui.mtab='report';ui.rmode='final';ui.rpid='dh';try{const r=buildReport();o[c]=JSON.stringify(r).length}catch(e){o[c]='ERR '+e.message}});
 ui.rmode='month';ui.rcont='both';try{o.month=JSON.stringify(buildReport()).length}catch(e){o.month='ERR '+e.message}
 ui.rmode='over';ui.rpid='all';try{o.over=JSON.stringify(buildReport()).length}catch(e){o.over='ERR '+e.message}return o});
console.log(JSON.stringify(rp));ok('reports build',Object.values(rp).every(v=>typeof v==='number'));
// overtime inside net
const nt=await pg.evaluate(()=>{S.days=[];const mk=ot=>{const p=Object.assign(newProject('hourly'),{id:'N'+ot,name:'N',method:'law',startDate:fromJ(1405,8,1),closed:false});p.law2=Object.assign(LAW2_DEF(),{amtType:'net',base:200000000,otIn:ot});p.lawIns=false;p.lawTax=false;S.projects.push(p);
 [1,2,3,4,5].forEach(d=>S.days.push({id:'n'+ot+d,pid:p.id,date:fromJ(1405,8,d),in:'08:00',out:'20:00',lunch:60,leaveH:0,leaveType:'paid'}));return monthCalc(p,1405,8,'2027-01-01').pay};
 const a=mk(false),b=mk(true);return{off:a.total,on:b.total,ex:a.extra,flag:b.otIn}});
console.log(JSON.stringify(nt));ok('ot inside net: lower than on-top',nt.on<nt.off&&nt.flag===true&&nt.ex>0);
// zartosht
ok('zartosht 6 farvardin',await pg.evaluate(()=>occOf(fromJ(1405,1,6)).some(o=>o.t.includes('زادروز زرتشت'))&&occOf(fromJ(1406,1,6)).some(o=>o.t.includes('زادروز زرتشت'))));
console.log(errs,'FAILS',f);await b.close()})();
