// Permanent reference tests for payroll (law mode): run with node ref_tests.js
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+(process.env.APP||'/home/claude/w18/index.html'));await pg.waitForTimeout(500);
const r=await pg.evaluate(()=>{const out={};
const mk=o=>{const p=Object.assign(newProject('hourly'),{method:'law',startDate:'2024-01-01',id:'z'+Math.random(),amount:0,closed:false},o.p||{});p.law2=Object.assign(LAW2_DEF(),o.l||{});p.lawIns=!!p.law2.insOn;p.lawTax=!!p.law2.taxOn;return p};
const off={food:{on:false},house:{on:false},marr:{on:false},child:{on:false},sen:'off'};
const P=lawParams(1405);
// independent annual tax
const T=x=>{let prev=0,t=0;for(const [u,r] of P.taxB){const up=u==null?Infinity:u;if(x>prev)t+=(Math.min(x,up)-prev)*r;prev=up;if(x<=up)break}return t};
// A: cumulative, start 1405/1, constant base 600M rial taxable, months 1..12
const p=mk({p:{startDate:fromJ(1405,1,1)},l:Object.assign({base:600000000,taxOn:true,taxMode:'cum',insOn:false},off)});
const taxes=[];for(let m=1;m<=12;m++)taxes.push(monthCalc(p,1405,m,'2027-04-01').pay.tax);
out.A={taxes,sum:taxes.reduce((a,b)=>a+b,0),expectSum:T(600000000*12),m1:taxes[0],expM1:T(600000000)};
// B: same in equivalent mode, month 5
const q=mk({p:{startDate:fromJ(1405,1,1)},l:Object.assign({base:600000000,taxOn:true,taxMode:'eq',insOn:false},off)});
out.B={eq5:monthCalc(q,1405,5,'2027-04-01').pay.tax};
// C: mid-year start (month 7) cumulative first month equals T(first month)
const s=mk({p:{startDate:fromJ(1405,7,1)},l:Object.assign({base:600000000,taxOn:true,taxMode:'cum',insOn:false},off)});
out.C={m7:monthCalc(s,1405,7,'2027-04-01').pay.tax,exp:T(600000000)};
// D: severance exactly one year
const e=mk({p:{startDate:fromJ(1404,5,10),endDate:fromJ(1405,5,10),closed:true},l:Object.assign({base:250000000},off)});e.sanMode='settle';e.eidMode='settle';
const its=itemsOf(e,'2027-01-10').filter(i=>i.kind==='sev');
out.D=its.map(i=>({k:i.key,earned:i.earned,rng:i.rng}));
// E: eidi months rule
out.E={a:eidMonths(fromJ(1405,1,1),fromJ(1405,3,19)),b:eidMonths(fromJ(1405,1,1),fromJ(1405,3,21)),c:eidMonths(fromJ(1405,1,1),fromJ(1405,3,10)),full:eidMonths(fromJ(1405,1,1),fromJ(1405,12,29))};
// F: law hourly month with a leave-only day must be finite
{const lp=mk({p:{startDate:fromJ(1405,8,1)},l:Object.assign({base:166255500},off)});S.days=[1,2,3].map(d=>({id:'f'+d,pid:lp.id,date:fromJ(1405,8,d),in:'08:00',out:'17:00',lunch:60,leaveH:0,leaveType:'paid'}));
 out.F={};['paid','reward','unpaid','sick'].forEach(t=>{S.days.push({id:'fl'+t,pid:lp.id,date:fromJ(1405,8,7),in:'',out:'',lunch:60,leaveH:8,leaveType:t});const pay=monthCalc(lp,1405,8,'2027-01-01').pay;out.F[t]=['X','extra','gross','total'].every(k=>isFinite(pay[k]));S.days.pop()})}
out.Y={one:yearsBetween(fromJ(1404,5,10),fromJ(1405,5,10)),half:yearsBetween(fromJ(1405,1,1),fromJ(1405,6,31))};
return out});
console.log(JSON.stringify(r));
let f=0;const ok=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)f++};
ok('A sum = annual tax',Math.abs(r.A.sum-r.A.expectSum)<2);
ok('A month1 = T(month)',Math.abs(r.A.m1-r.A.expM1)<2);
ok('C mid-year start',Math.abs(r.C.m7-r.C.exp)<2);
ok('B eq differs/positive',r.B.eq5>=0);
ok('D severance = exactly one month',r.D.some(i=>i.k==='san'&&Math.round(i.earned/10)===25000000));
ok('E 2/3 rule: 2 months 18 days ->2 + frac',r.E.a<3&&r.E.a>2.5);
ok('E 2 months 21 days (>= 2/3 of month) -> 3',r.E.b===3);
ok('E full year 12',r.E.full===12);
ok('Y one year',Math.abs(r.Y.one-1)<1e-9);
ok('F leave-only day gives finite numbers',Object.values(r.F).every(Boolean));
ok('no errs',errs.length===0);
console.log('FAILS',f);await b.close();process.exit(f?1:0)})();
