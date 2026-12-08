const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:430,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
let f=0;const ok=(n,c,x)=>{console.log((c?'PASS ':'FAIL ')+n+(c?'':' :: '+(x||'')));if(!c)f++};
const r=await pg.evaluate(()=>{S.settings.ob=Object.assign(S.settings.ob||{},{done:true});try{obHide()}catch(e){}
 S.clients.push({id:'c1',name:'شرکت نمونه',type:'company'});
 const mk=(t,id,o)=>{const p=Object.assign(newProject(t),{id,name:id,clientId:'c1',startDate:fromJ(1405,7,1),amount:600000000,closed:false},o||{});S.projects.push(p);return p};
 const F=mk('fixed','ثابت'),I=mk('invoice','فاکتوری');
 // days for fixed: Mehr/Aban some worked days
 for(let d=1;d<=10;d++){S.days.push({id:'d'+d,pid:'ثابت',date:fromJ(1405,7,d),in:'08:00',out:'17:00',lunch:60,leaveH:0,leaveType:'paid'})}
 S.pays.push({id:'p1',pid:'ثابت',date:fromJ(1405,8,5),amount:500000000,title:'حقوق',acct:'',tt:'month',tk:'1405-07'});
 S.sessions=[{id:'s1',pid:'فاکتوری',date:fromJ(1405,8,3),title:'برداشت',amount:100000000},{id:'s2',pid:'فاکتوری',date:fromJ(1405,8,9),title:'پیاده',amount:50000000}];
 S.jobs=[{id:'j1',pid:'فاکتوری',title:'فاکتور 1',no:'A-001',invoiceDate:fromJ(1405,8,12),amount:150000000,lines:[],sessIds:['s1','s2']}];
 S.pays.push({id:'p2',pid:'فاکتوری',date:fromJ(1405,9,1),amount:60000000,title:'فاکتور',acct:'',tt:'job',tk:'j1'});
 const o={};
 const sum=r=>({t:r.title,tables:r.tables.map(t=>t.name+'['+t.rows.length+']'),sum:r.sum.map(x=>x[0])});
 o.all=sum(overviewReport('all','both','month',''));o.allW=sum(overviewReport('all','work','month',''));o.allM=sum(overviewReport('all','money','year',''));
 o.cl=sum(overviewReport('c:c1','both','total',''));
 const m=overviewReport('all','money','month','');o.moneyCols=m.tables.map(t=>t.head.join('|'));
 o.mrows=m.tables[0].rows.slice(0,3);
 // monthly filtered
 ui.rpid='ثابت';ui.rmode='month';ui.rjy=1405;ui.rjm=7;ui.rcont='work';const rw=buildReport();o.fw={sum:rw.sum.map(x=>x[0]),tables:rw.tables.map(t=>t.name+':'+t.head.join('|'))};
 ui.rcont='money';const rm=buildReport();o.fm={sum:rm.sum.map(x=>x[0]),tables:rm.tables.map(t=>t.name)};
 ui.rcont='both';ui.tab='money';ui.mtab='report';ui.rpid='all';ui.rmode='over';ui.rbrk='month';render();
 o.html=document.querySelector('#paper')&&document.querySelector('#paper').innerText.slice(0,200);
 return o});
console.log(JSON.stringify(r,null,1).slice(0,3500));
ok('work-only has no money sum',!r.fw.sum.some(x=>/حقوق|پرداخت‌شده|مانده/.test(x)),JSON.stringify(r.fw));
ok('work-only keeps daily table without money cols',r.fw.tables.some(t=>/کارکرد روزانه/.test(t)),JSON.stringify(r.fw.tables));
ok('money-only drops daily table',!r.fm.tables.some(t=>/کارکرد روزانه/.test(t)),JSON.stringify(r.fm.tables));
ok('overview all builds',r.all.tables.length>=3);
ok('client total only summary',r.cl.tables.length===1);
await pg.evaluate(()=>window.scrollTo(0,0));await pg.waitForTimeout(300);await pg.screenshot({path:'v119-report.png',fullPage:true});
ok('no errs',errs.length===0,errs.join('|'));console.log('FAILS',f);await b.close();process.exit(f?1:0)})();
