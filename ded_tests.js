const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:430,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
await pg.evaluate(()=>{S.settings.ob=Object.assign(S.settings.ob||{},{done:true,skipped:true});try{obHide()}catch(e){}});
const r=await pg.evaluate(()=>{const o={};
const p=Object.assign(newProject('fixed'),{startDate:fromJ(1405,6,1),amount:600000000,id:'pf1',name:'ثابت',closed:false});S.projects.push(p);
// A: advance 100M rial, 2 installments from month 7
const adv={id:'a1',pid:'pf1',date:fromJ(1405,6,20),amount:100000000,title:'مساعده',acct:'',tt:'advance',tk:''};S.pays.push(adv);
PLN().push({id:'pl1',pid:'pf1',kind:'adv',src:'a1',total:100000000,count:2,amt:50000000,start:'1405-07',name:'',skip:{}});
render();
o.A=S.pays.filter(x=>x.plan).map(x=>({m:x.pm,a:x.amount,t:x.title}));o.poolA=advPool('pf1');
// B: loan 400M rial full from month 7 (cap 33% of 600M=198M)
PLN().length=0;S.pays=S.pays.filter(x=>!x.plan);
PLN().push({id:'pl2',pid:'pf1',kind:'adv',src:'a1',total:100000000,count:1,amt:100000000,start:'1405-07',name:'',skip:{}});
adv.amount=400000000;PLN()[0].total=400000000;PLN()[0].amt=400000000;
render();o.B=S.pays.filter(x=>x.plan).map(x=>({m:x.pm,a:x.amount}));o.poolB=advPool('pf1');
// C: insurance self 10M x2 from month 7
PLN().push({id:'pl3',pid:'pf1',kind:'ins',mode:'self',per:10000000,persons:2,start:'1405-07'});
render();const mc=monthCalc(p,1405,7,todayISO());o.C={insp:mc.pay.insp,total:mc.pay.total};
o.Cpays=S.pays.filter(x=>x.plan).map(x=>({m:x.pm,a:x.amount}));
// D: user deletes auto pay -> not recreated
const ap=S.pays.find(x=>x.plan);plSkip(ap);S.pays=S.pays.filter(x=>x!==ap);render();o.D=S.pays.filter(x=>x.plan).map(x=>({m:x.pm,a:x.amount}));
return o});
let f=0;const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)f++};
ok('A two installments',r.A.length===2&&r.A[0].a===50000000&&r.A[1].a===50000000&&r.poolA===0);
ok('B cap 33% carries rest',r.B[0].a===198000000&&r.B[1].a===198000000&&r.poolB===4000000);
ok('C self insurance deducted',r.C.insp===20000000&&r.C.total===580000000);
ok('C cap reduced by insurance',r.Cpays[0].a===178000000);
ok('D deleted auto payment not recreated',r.D.length===1&&r.D[0].m==='1405-08');
ok('no errs',errs.length===0);console.log('FAILS',f);await b.close();process.exit(f?1:0)})();
