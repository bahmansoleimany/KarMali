const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:420,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
const r=await pg.evaluate(()=>{const o={};
 S.settings.ob=Object.assign(S.settings.ob||{},{done:true});try{obHide()}catch(e){}
 o.l1=cbLetters('علی رضایی');o.l2=cbLetters('مریم');o.l3=cbLetters('Sara Khan');
 const c1=cbMake('علی رضایی','abc'),c2=cbMake('علی رضایی','abd'),c3=cbMake('علی رضایی','abc');
 o.codes=[c1,c2,c3];o.same=c1===c3;o.diff=c1!==c2;o.valid=cbValid(c1);o.bad=cbValid(c1.slice(0,-1)+((+c1.slice(-1)+1)%10));
 // activities
 const p=Object.assign(newProject('hourly'),{id:'H',name:'کارگاه',method:'law',startDate:fromJ(1405,8,1)});p.law2=Object.assign(LAW2_DEF(),{base:166255500});p.lawIns=false;p.lawTax=false;
 const f=Object.assign(newProject('invoice'),{id:'I',name:'پروژه'});S.projects=[p,f];S.days=[];
 [1,2,3].forEach(d=>S.days.push({id:'d'+d,pid:'H',date:fromJ(1405,8,d),in:'08:00',out:'17:00',lunch:60,leaveH:0,leaveType:'paid'}));
 S.days.push({id:'dl',pid:'H',date:fromJ(1405,8,7),in:'',out:'',lunch:60,leaveH:8,leaveType:'paid'});
 S.jobs=[{id:'j1',pid:'I',no:'ABC-001',date:fromJ(1405,8,10),amount:5000000,lines:[{desc:'نقشه',qty:1,unit:'عدد',price:5000000,total:5000000}]}];
 ui.tab='prefs';ui.sp='collab';render();
 S.settings.collab={name:'',seed:'',code:''};
 document.querySelector('#cb-name').value='علی رضایی';H.cbMake();
 o.cfg=S.settings.collab;o.valid2=cbValid(S.settings.collab.code);
 const w=cbPack('H','work',1405,8);o.w=JSON.parse(w.json);
 const i=cbPack('I','invoice',0,0,'j1');o.i=JSON.parse(i.json);
 o.sheet=(cbSendSheet(),document.querySelector('#sheetTitle').textContent);
 o.txt=('KRM1.'+cbB64(w.json)).length;
 return o});
console.log(JSON.stringify(r,null,1).slice(0,2500));console.log('ERRS',errs);
await pg.screenshot({path:'/tmp/claude-0/c200.png'});await b.close()})();
