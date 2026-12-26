/* כללי האפליקציה: רמות, מטרות, סטריקים וקריאת טקסט. בלי מסך ובלי שמירה. */
const LEVELS=[[0,'Beginner'],[11,'Starter'],[21,'Novice'],[31,'Trainee'],[41,'Intermediate'],[51,'Skilled'],[61,'Advanced'],[81,'Pro'],[101,'Master'],[121,'Beast'],[151,'Pushups Hero'],[201,'Pushups Legend']];
/* t = קושי: 0 בתנועה, 1 קל, 2 בינוני, 3 קשה, 4 קשה מאוד. a = מילים שמזהות את התרגיל בטקסט */
const EX=[
{id:'reg',m:'חזה, יד אחורית, כתף קדמית',n:'רגיל',t:1,h:'ידיים מעט רחבות מהכתפיים. יורדים עד שהחזה קרוב לרצפה ועולים עד שהידיים ישרות.',a:['רגילות','רגילה','רגילים','רגיל']},
{id:'inc',m:'חלק תחתון של החזה, יד אחורית',n:'ידיים מוגבהות',t:1,h:'הידיים על ספסל או מדרגה יציבים. יורדים עם החזה לכיוון הקצה.',a:['ידיים מוגבהות','ידיים גבוהות','ידיים על ספסל']},
{id:'wide',m:'בעיקר חזה, וגם כתף קדמית',n:'רחב',t:1,h:'ידיים רחבות בהרבה מהכתפיים.',a:['רחבות','רחבה','רחבים','רחב']},
{id:'mil',off:true,m:'בעיקר יד אחורית, וגם חזה וכתף קדמית',n:'צבאי',t:2,h:'ידיים ברוחב הכתפיים, מרפקים צמודים לגוף לאורך כל התנועה.',a:[]},
{id:'pause',m:'חזה, יד אחורית, כתף קדמית, בטן',n:'עצירה בתחתית',t:2,h:'עוצרים 2 שניות למטה בלי לגעת ברצפה, ואז עולים.',a:['עצירה בתחתית','עם עצירה','עצירות','עצירה']},
{id:'dia',m:'בעיקר יד אחורית, וגם חזה',n:'צר (דימונד)',t:2,h:'האגודלים והאצבעות המורות נוגעים ויוצרים צורת יהלום מתחת לחזה.',a:['דיימונד','דימונד','דיאמונד','יהלום','צרות','צרה','צר']},
{id:'mc',m:'בטן, כתפיים, כופפי הירך',n:'איש רץ',s:'mountain climber',t:0,h:'בתנוחת שכיבת סמיכה עם ידיים ישרות, מקרבים ברך לחזה ומחליפים רגליים בקצב, כמו ריצה. כל ברך נספרת כחזרה.',a:['מאונטיין קליימבר','mountain climbers','mountain climber','איש רץ','אנשים רצים']},
{id:'tap',m:'בטן, אלכסוני הבטן, כתפיים',n:'אלכסונים',s:'shoulder taps',t:0,h:'בתנוחת שכיבת סמיכה עם ידיים ישרות, נוגעים ביד אחת בכתף הנגדית ומחליפים, בלי לנדנד את האגן. כל נגיעה נספרת כחזרה.',a:['shoulder taps','shoulder tap','נגיעות בכתף','נגיעות כתף','אלכסונים','אלכסון']},
{id:'spi',m:'חזה, יד אחורית, אלכסוני הבטן',n:'ספיידרמן',t:2,h:'בזמן הירידה מקרבים ברך למרפק באותו צד. מחליפים צד בכל חזרה.',a:['ספיידרמן','ספיידר']},
{id:'dec',m:'חלק עליון של החזה, כתף קדמית, יד אחורית',n:'רגליים מוגבהות',t:2,h:'הרגליים על ספסל יציב והידיים על הרצפה.',a:['רגליים מוגבהות','רגליים גבוהות','רגליים על ספסל']},
{id:'pike',m:'בעיקר כתפיים, וגם יד אחורית',n:'פייק',t:2,h:'האגן גבוה בצורת V הפוכה. מורידים את הראש לאט לכיוון הרצפה.',a:['פייק']},
{id:'hin',m:'כתפיים, חזה, יד אחורית, גב תחתון',n:'הינדי',t:3,h:'מתחילים באגן גבוה, צוללים קדימה עם החזה ומסיימים בחזה מורם.',a:['הינדיות','הינדי']},
{id:'arc',m:'חזה ויד אחורית, בעיקר בצד שיורדים אליו',n:'ארצ׳ר',t:3,h:'ידיים רחבות מאוד. יורדים לצד אחד והיד השנייה נשארת ישרה.',a:["ארצ'ר",'ארצ׳ר','ארצר','קשת']},
{id:'clap',m:'חזה, יד אחורית, כתפיים, בכוח מתפרץ',n:'מחיאת כף',t:3,h:'דוחפים חזק, מוחאים כף באוויר ונוחתים במרפקים רכים.',a:['מחיאות כפיים','מחיאות כף','מחיאת כף','מחיאות','מחיאה']},
{id:'sup',m:'חזה, יד אחורית, כתפיים, בטן וגב',n:'סופרמן',t:4,h:'דוחפים חזק, מושיטים ידיים קדימה באוויר ונוחתים רך.',a:['סופרמן']},
{id:'one',m:'יד אחורית, חזה, כתף, ובטן לייצוב',n:'יד אחת',t:4,h:'רגליים רחבות ויד אחת מתחת לחזה, בלי לסובב את הגוף.',a:['על יד אחת','ביד אחת','יד אחת']}];
/* off: תרגיל שהוסר. נשאר כאן כדי שאימונים ישנים יוצגו */
const LIVE=EX.filter(e=>!e.off);
const TIER=['בתנועה','קל','בינוני','קשה','קשה מאוד'],WORTH=[.25,1,2,3,5],OPEN=[2,1,2,4,6];
const ex=id=>EX.find(e=>e.id===id);
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const plus=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const dow=s=>dt(s).getDay(),weekStart=s=>plus(s,-dow(s));
const levelOf=n=>{let l=0;LEVELS.forEach(([m],i)=>{if(n>=m)l=i});return l+1};
const best=p=>Math.max(0,...p.maxes.filter(m=>m.k===p.knees).map(m=>m.n));
const base=n=>3*Math.max(1,Math.ceil(n/2));
const counts=d=>{const c={};for(const e of d?.entries||[])for(const k in e.items)c[k]=(c[k]||0)+e.items[k];return c};
/* נקודות: כל חזרה שווה לפי הקושי. בתרגילי תנועה 4 חזרות הן נקודה. p.reg היא המטרה היומית בנקודות */
const worth=id=>WORTH[ex(id).t],pointsOf=c=>Math.floor(Object.keys(c).reduce((t,k)=>t+c[k]*worth(k),0)),points=d=>pointsOf(counts(d));
const worthText=id=>{const w=worth(id);return w<1?`${1/w} חזרות = נקודה`:w===1?'כל חזרה = נקודה':`כל חזרה = ${w} נקודות`};
/* ימים ישנים נשמרו עם goals, מטרה לכל תרגיל */
const met=d=>{if(d?.goal>0)return points(d)>=d.goal;if(!d?.goals)return false;const c=counts(d);return Object.keys(d.goals).every(k=>(c[k]||0)>=d.goals[k])};
const isRest=(p,s)=>p.rest.includes(dow(s));
function newPerson(o,today){
  const s=weekStart(today);let left=0;for(let d=today;weekStart(d)===s;d=plus(d,1))if(!o.rest.includes(dow(d)))left++;
  const reg=base(o.max),l=levelOf(o.max);
  return{name:o.name,knees:o.knees,goal:o.goal,rest:o.rest,maxes:[{d:today,n:o.max,k:o.knees}],reg,extras:[],top:l,pending:0,start:today,
    streak:{n:0,best:0,upto:plus(today,-1),saved:''},wk:{s,goal:reg*left,done:false},weeks:0}}
const weekTotal=(p,days)=>Object.entries(days).reduce((t,[k,d])=>t+(k>=p.wk.s&&k<plus(p.wk.s,7)?points(d):0),0);
/* סוגר ימים ושבועות שעברו. מחזיר מה השתנה */
function roll(p,days,today){
  const out={changed:false,saved:'',lost:0,up:false},s=p.streak;
  while(s.upto<plus(today,-1)){
    const d=plus(s.upto,1);s.upto=d;out.changed=true;
    if(isRest(p,d))continue;
    if(met(days[d])){s.n++;s.best=Math.max(s.best,s.n)}
    else if(s.n&&s.saved.slice(0,7)!==d.slice(0,7)){s.saved=d;out.saved=d}
    else{if(s.n)out.lost=s.n;s.n=0}
  }
  const w=weekStart(today);
  if(p.wk.s<w){
    if(p.wk.done){p.reg=Math.max(p.reg+1,Math.round(p.reg*1.1));out.up=true}
    p.wk={s:w,goal:p.reg*(7-p.rest.length),done:false};out.changed=true;
  }
  return out}
const streakNow=(p,days,today)=>p.streak.n+(!isRest(p,today)&&met(days[today])?1:0);
/* מעדכן את היום והשבוע אחרי כל שינוי ומחזיר אילו חגיגות מגיעות */
function settle(p,days,today,before){
  const d=days[today],ev=[];
  if(d&&!(before&&met(d))){d.goal=p.reg;delete d.goals}
  const now=met(d);
  if(now&&!before&&!isRest(p,today)){ev.push('day');const n=streakNow(p,days,today);p.streak.best=Math.max(p.streak.best,n);if([7,30,100].includes(n))ev.push('streak')}
  const w=p.wk.goal>0&&weekTotal(p,days)>=p.wk.goal;
  if(w&&!p.wk.done){p.wk.done=true;p.weeks++;ev.push('week')}
  if(!w&&p.wk.done){p.wk.done=false;p.weeks--}
  return ev}
function addMax(p,n,today){
  const old=best(p),m={d:today,n,k:p.knees,u:{reg:p.reg,top:p.top,pending:p.pending}};
  p.maxes.push(m);
  if(n>old)p.reg=Math.max(p.reg,base(n));
  const l=levelOf(best(p)),up=Math.max(0,l-p.top);p.top=Math.max(p.top,l);p.pending+=up;
  return{record:n>old,up,level:l}}
function undoMax(p){const m=p.maxes[p.maxes.length-1];if(!m?.u)return false;p.maxes.pop();Object.assign(p,m.u);return true}
/* 3 הצעות: קודם הקשים ביותר שכבר פתוחים ברמה */
const offers=p=>{const l=levelOf(best(p));return LIVE.filter(e=>e.id!=='reg'&&OPEN[e.t]<=l&&!p.extras.some(x=>x.id===e.id)).sort((a,b)=>OPEN[b.t]-OPEN[a.t]).slice(0,3)};
function addExtra(p,id,swap){if(swap)p.extras=p.extras.filter(e=>e.id!==swap);if(p.extras.length>=5||p.extras.some(e=>e.id===id))return false;p.extras.push({id});p.pending=Math.max(0,p.pending-1);return true}

/* מתאים נתונים ישנים לכללים של היום: תרגיל שהוסר מוחלף בבחירה חדשה, ויום שעוד לא הושלם עובר לנקודות */
function upgrade(p,d){let ch=false;const n=p.extras.filter(e=>ex(e.id).off).length;
  if(n){p.extras=p.extras.filter(e=>!ex(e.id).off);p.pending+=n;ch=true}
  if(d?.goals&&!met(d)){d.goal=p.reg;delete d.goals;ch=true}
  return ch}

const L='[א-תa-z]',ONES={אחת:1,אחד:1,שתיים:2,שתים:2,שניים:2,שתי:2,שני:2,שלוש:3,שלושה:3,ארבע:4,ארבעה:4,חמש:5,חמישה:5,שש:6,שישה:6,שבע:7,שבעה:7,שמונה:8,תשע:9,תשעה:9,עשר:10,עשרה:10},TENS={עשרים:20,שלושים:30,ארבעים:40,חמישים:50,שישים:60,שבעים:70,שמונים:80,תשעים:90,מאה:100};
const word=(k,pre='ו?ב?')=>new RegExp(`(?<!${L})${pre}(?:${k})(?!${L})`,'gi');
const one=Object.keys(ONES).join('|'),ten=Object.keys(TENS).join('|');
/* "עשיתי 15 רגיל ו-8 דימונד" => [{id:'reg',n:15},{id:'dia',n:8}] */
function parse(text){
  let t=' '+text.toLowerCase().replace(/[֑-ׇ]/g,'')+' ';
  const al=EX.flatMap((e,i)=>e.a.map(a=>[a,i])).sort((a,b)=>b[0].length-a[0].length);
  for(const[a,i]of al)t=t.replace(word(a,'(?:[ובהל]|וב)?'),` §${String.fromCharCode(97+i)}§ `);
  t=t.replace(word(`(${one}) עשרה`),(_,a)=>` ${10+ONES[a]} `)
   .replace(word(`(${ten}) ו(${one})`),(_,a,b)=>` ${TENS[a]+ONES[b]} `)
   .replace(word(`(${ten})`),(_,a)=>` ${TENS[a]} `).replace(word(`(${one})`),(_,a)=>` ${ONES[a]} `);
  t=t.replace(/(\d+)\s*(?:סטים|סט|פעמים|כפול|x|×|\*)\s*(?:של)?\s*(\d+)/g,(_,a,b)=>a*b);
  const bits=t.split(/(\d+)/),ids=s=>(s.match(/§(.)§/g)||[]).map(m=>EX[m.charCodeAt(1)-97].id);
  if(bits.length<3)return[];
  const lead=ids(bits[0]).length&&!ids(bits[bits.length-1]).length,out=[];
  for(let i=1;i<bits.length;i+=2){const n=+bits[i];if(!n||n>5000)continue;const id=ids(bits[lead?i-1:i+1])[0]||'reg',o=out.find(x=>x.id===id);o?o.n+=n:out.push({id,n})}
  return out}
