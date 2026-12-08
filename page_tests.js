const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/claude/w18/index.html');await pg.waitForTimeout(500);
const r=await pg.evaluate(async()=>{
 S.settings.ob=Object.assign(S.settings.ob||{},{done:true});
 const p=Object.assign(newProject('invoice'),{id:'pj',name:'ف',closed:false});S.projects.push(p);
 const out={};
 const mk=(lines,extra)=>Object.assign({id:'j'+Math.random(),pid:'pj',no:'SBD-P-001',invoiceDate:todayISO(),pro:true,status:'sent',until:'2027-01-01',cur:'toman',lines,amount:lines.reduce((a,l)=>a+l.total,0),subtotal:lines.reduce((a,l)=>a+l.total,0),preAmt:0},extra||{});
 const svc=n=>Array.from({length:n},(_,i)=>({k:'svc',desc:'خدمت '+(i+1),unit:'',qty:0,price:0,total:5000000}));
 const gd=n=>Array.from({length:n},(_,i)=>({k:'goods',desc:'کالا '+(i+1),unit:'عدد',qty:2,price:1000000,total:2000000}));
 for(const [name,lines,ex] of [['svc3',svc(3)],['gd3',gd(3)],['mix3',svc(1).concat(gd(2))],['mix3+pre',svc(1).concat(gd(2)),{preAmt:3000000}],['svc4+pre',svc(4),{preAmt:3000000}],['inv mix3',svc(1).concat(gd(2)),{pro:false}]]){
  const d=await drawInvoice(mk(lines,ex));out[name]=d.pages.length}
 return out});
let f=0;for(const k in r){const c=r[k]===1;console.log((c?'PASS ':'FAIL ')+k+' pages='+r[k]);if(!c)f++}console.log('FAILS',f);process.exitCode=f?1:0;await b.close()})();
