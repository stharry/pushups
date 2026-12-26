const fs=require('fs'),assert=require('assert');
eval(fs.readFileSync(__dirname+'/../logic.js','utf8').replace(/^const /gm,'var ')+`
const P=(s,e)=>assert.deepStrictEqual(parse(s).map(x=>x.id+x.n).join(),e,s+' => '+JSON.stringify(parse(s)));
P('עשיתי 15 רגיל ו-8 דימונד','reg15,dia8');P('20','reg20');P('עשיתי 20 שכיבות סמיכה','reg20');P('20 שכיבות סמיכה צרות','dia20');
P('3 סטים של 10 רגילות','reg30');P('דימונד 8, רחב 12','dia8,wide12');P('חמש עשרה רגילות ועשרים וחמש רחבות','reg15,wide25');
P('5 על יד אחת','one5');P('3 ביד אחת ועשר רגילות','one3,reg10');P('שלום','');P("4 ארצ'ר ו-2 מחיאות כף",'arc4,clap2');P('30 איש רץ ו 20 אלכסונים','mc30,tap20');P('10 רגילות ו-10 רגילות','reg20');
assert.deepStrictEqual([0,10,11,60,61,100,101,200,201].map(levelOf),[1,1,2,6,7,8,9,11,12]);
const mk=(m,t='2026-12-27')=>newPerson({name:'x',knees:false,goal:'',rest:[1,5],max:m},t);
let p=mk(10),D={};assert.equal(p.reg,15);assert.equal(p.wk.goal,75);assert.equal(mk(10,'2026-12-26').wk.goal,15);
const log=(t,n,id='reg')=>{const b=met(D[t]);(D[t]??={entries:[]}).entries.push({t:1,items:{[id]:n}});return settle(p,D,t,b)};
assert.deepStrictEqual(log('2026-12-27',10),[]);assert.deepStrictEqual(log('2026-12-27',5),['day']);assert.deepStrictEqual(log('2026-12-27',5),[]);
assert.equal(streakNow(p,D,'2026-12-27'),1);
roll(p,D,'2026-12-29');assert.equal(p.streak.n,1);           // שני = מנוחה
let r=roll(p,D,'2026-12-30');assert.equal(r.saved,'2026-12-29');assert.equal(p.streak.n,1); // הצלה
r=roll(p,D,'2026-12-31');assert.equal(p.streak.n,0);assert.equal(r.lost,1);
assert.deepStrictEqual(log('2026-12-31',55),['day','week']);assert.equal(p.weeks,1);
D['2026-12-31'].entries.pop();settle(p,D,'2026-12-31',true);assert.equal(p.weeks,0);log('2026-12-31',55);
r=roll(p,D,'2027-01-03');assert(r.up);assert.equal(p.reg,17);assert.equal(p.wk.goal,85);
r=roll(p,D,'2027-01-10');assert(!r.up);assert.equal(p.reg,17);
let m=addMax(p,25,'2027-01-10');assert.deepStrictEqual(m,{record:true,up:2,level:3});assert.equal(p.pending,2);assert.equal(p.reg,39);
undoMax(p);assert.equal(p.reg,17);assert.equal(p.pending,0);
addMax(p,12,'2027-01-10');assert.equal(offers(p).length,3);assert(offers(p).every(e=>e.t!==3&&e.t!==4));
addExtra(p,'dia');assert.equal(p.pending,0);
const T='2027-01-10';assert.deepStrictEqual(log(T,p.reg-5),[]);assert.deepStrictEqual(log(T,2,'dia'),[]);assert.deepStrictEqual(log(T,3,'mc'),[]);assert.deepStrictEqual(log(T,1,'mc'),['day']);
assert.deepStrictEqual(['reg','dia','arc','one','mc'].map(k=>pointsOf({[k]:4})),[4,8,12,20,1]);
// יום ישן שהושלם נשאר מושלם, יום ישן שלא הושלם עובר לנקודות
let o1={goals:{reg:5,dia:2},entries:[{items:{reg:5,dia:2}}]},o2={goals:{reg:5,dia:2},entries:[{items:{reg:5}}]};assert(met(o1));assert(!upgrade(p,o1)&&o1.goals);assert(upgrade(p,o2)&&o2.goal===p.reg&&!o2.goals);
assert(!LIVE.some(e=>e.id==='mil'));p=mk(12);p.extras=[{id:'mil',g:6},{id:'dia',g:6}];let dd={entries:[],goals:{reg:18,mil:6,dia:6}};
assert(upgrade(p,dd));assert.equal(p.extras.length,1);assert.equal(p.pending,1);assert.equal(dd.goal,p.reg);assert(!upgrade(p,dd));assert(!offers(p).some(e=>e.id==='mil'));
console.log('ok');`);
