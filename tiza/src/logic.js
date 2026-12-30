// Cálculo puro, sin pantalla. Pesos siempre en kg.
const DAY=864e5;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNum=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)};
const weekNum=t=>Math.floor((dayNum(t)+3)/7); // semana de lunes a domingo
const freshState=()=>({v:1,profile:null,settings:{unit:'kg',rest:120,restDays:2,theme:'auto',sound:true,bar:20},routines:[],plan:{ids:[],next:0},sessions:[],body:[],custom:[],notes:{},active:null});
const exMap=S=>new Map([...BASE_EX,...S.custom].map(e=>[e.id,e]));
const bwAt=(S,t)=>{let b=null;for(const m of [...S.body].sort((a,b)=>a.date-b.date))if(m.weight&&(m.date<=t||!b))b=m.weight;return b||S.profile?.weight||70};
const hardSets=it=>it.sets.filter(s=>s.done&&s.type!=='cal');
// Carga efectiva: en ejercicios con peso corporal suma la parte del cuerpo que se mueve
const loadOf=(ex,w,bw)=>ex.type==='b'?ex.bw*bw+(w||0):(w||0);
const e1rm=(load,r)=>r<=0?0:r===1?load:load*(1+Math.min(r,20)/30);
const setScore=(ex,s,bw)=>ex.type==='t'?(s.r||0):e1rm(loadOf(ex,s.w,bw),s.r||0);
const setVolume=(ex,s,bw)=>ex.type==='t'?0:loadOf(ex,s.w,bw)*(s.r||0)*(ex.type==='d'?2:1);
const LOWER=new Set(['cuadriceps','isquio','gluteo','aductor','gemelo']);
// 100 puntos = nivel avanzado orientativo. Ajuste alométrico (peso^0,67) para no penalizar a nadie por su tamaño
function points(ex,score,bw,sex){
  if(!ex.std||!score)return 0;
  let ref=ex.type==='t'?ex.std:ex.std*75*Math.pow(bw/75,.67);
  if(ex.type==='b')ref=ex.std*bw; // aquí el cuerpo ya forma parte de la carga
  const k=ex.type==='t'?.9:ex.type==='b'?.82:LOWER.has(ex.main)?.72:.6;
  if(sex==='m')ref*=k;else if(sex==='x')ref*=(1+k)/2;
  if(ex.type==='b'){ // descuenta lo que ya cuesta una sola repetición
    const base=ex.bw*bw*.8;return Math.max(1,100*(score-base)/Math.max(ref-base,bw*.12));}
  return 100*score/ref;
}
function rankOf(p){
  if(p==null)return null;let i=0;while(i<RANKS.length-1&&p>=RANKS[i+1][1])i++;
  const lo=RANKS[i][1],hi=RANKS[i+1]?.[1];
  if(!hi)return{i,name:RANKS[i][0],div:0,label:RANKS[i][0],color:RANKS[i][2],next:null,prog:1};
  const f=(p-lo)/(hi-lo),div=Math.min(3,1+Math.floor(f*3)),step=(hi-lo)/3;
  return{i,name:RANKS[i][0],div,label:RANKS[i][0]+' '+div,color:RANKS[i][2],next:lo+step*div,prog:Math.max(0,Math.min(1,f*3-(div-1)))};
}
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
function ranks(S,until=Infinity){
  const M=exMap(S),ex={},sex=S.profile?.sex;
  for(const s of S.sessions){if(s.start>until)continue;const bw=bwAt(S,s.start);
    for(const it of s.items){const e=M.get(it.ex);if(!e||!e.std)continue;
      for(const st of hardSets(it)){const p=points(e,setScore(e,st,bw),bw,sex);if(p>(ex[e.id]||0))ex[e.id]=p}}}
  const muscle={},group={};
  for(const m in MUSCLES){const ps=Object.keys(ex).filter(id=>M.get(id).main===m).map(id=>ex[id]).sort((a,b)=>b-a).slice(0,2);if(ps.length)muscle[m]=avg(ps)}
  for(const g in GROUPS){const ps=GROUPS[g].filter(m=>m in muscle).map(m=>muscle[m]);if(ps.length)group[g]=avg(ps)}
  const gs=Object.values(group);
  return{ex,muscle,group,global:gs.length?avg(gs):null};
}
function records(S){ // mejores marcas y en qué sesión se lograron
  const M=exMap(S),best={},log=[];
  for(const s of [...S.sessions].sort((a,b)=>a.start-b.start)){const bw=bwAt(S,s.start);
    for(const it of s.items){const e=M.get(it.ex);if(!e)continue;let top=null;
      for(const st of hardSets(it)){const v=setScore(e,st,bw);if(v>0&&(!top||v>top.v))top={v,w:st.w,r:st.r}}
      if(!top)continue;const prev=best[e.id];
      if(!prev||top.v>prev.v+.01){best[e.id]={...top,date:s.start,sid:s.id};if(prev)log.push({ex:e.id,sid:s.id,date:s.start,...top,prev:prev.v})}}}
  return{best,log};
}
function streak(S,now=Date.now()){
  const gap=S.settings.restDays+1,ds=[...new Set(S.sessions.map(s=>dayNum(s.start)))].sort((a,b)=>b-a),t=dayNum(now);
  let best=0,run=0,last=null;for(const d of [...ds].reverse()){run=last!==null&&d-last<=gap?run+1:1;best=Math.max(best,run);last=d}
  if(!ds.length||t-ds[0]>gap)return{n:0,best,left:0};
  let n=1;while(n<ds.length&&ds[n-1]-ds[n]<=gap)n++;
  return{n,best,left:gap-(t-ds[0])};
}
function muscleSets(S,from,to=Infinity){ // principal cuenta 1, secundario 0,5
  const M=exMap(S),o={};for(const s of S.sessions)if(s.start>=from&&s.start<to)for(const it of s.items){const e=M.get(it.ex);if(!e||e.review)continue;const n=hardSets(it).length;if(!n)continue;
    o[e.main]=(o[e.main]||0)+n;for(const m of e.sec)o[m]=(o[m]||0)+n/2}return o}
const sessionStats=(S,s)=>{const M=exMap(S),bw=bwAt(S,s.start);let sets=0,vol=0;for(const it of s.items){const e=M.get(it.ex);if(!e)continue;for(const x of hardSets(it)){sets++;vol+=setVolume(e,x,bw)}}return{sets,vol,min:Math.max(1,Math.round((s.end-s.start)/6e4))}};
function history(S,exId){const o=[];for(const s of S.sessions)for(const it of s.items)if(it.ex===exId){const h=hardSets(it);if(h.length)o.push({date:s.start,sid:s.id,sets:h,note:it.note})}return o.sort((a,b)=>b.date-a.date)}
const incOf=(ex)=>ex.type==='t'?0:ex.type==='d'?2:LOWER.has(ex.main)&&ex.type==='w'?5:2.5;
// Doble progresión: primero repeticiones, después peso
function suggest(S,ex,lo,hi){
  const h=history(S,ex.id);if(!h.length)return null;
  const last=h[0].sets,w=Math.max(...last.map(s=>s.w||0)),top=last.filter(s=>(s.w||0)===w),minR=Math.min(...top.map(s=>s.r||0)),rp=top.map(s=>s.rpe).filter(Boolean),hard=rp.length&&avg(rp)>=9.5;
  const inc=incOf(ex);
  if(ex.type==='t')return{w,r:minR>=hi?minR+5:Math.min(hi,minR+5),why:'Aguanta 5 segundos más que la última vez.'};
  if(minR>=hi&&!hard){
    if(ex.type==='b'&&!w&&hi<20)return{w:0,r:minR+1,why:'Llegaste al tope. Suma una repetición o añade lastre.'};
    return{w:w+inc,r:lo,why:'Completaste todas las repeticiones: toca subir peso.'};}
  if(minR>=hi)return{w,r:hi,why:'Lo lograste, pero al límite. Repite el peso hasta que salga con más margen.'};
  if(minR>=lo)return{w,r:Math.min(hi,minR+1),why:'Mismo peso, una repetición más.'};
  const p=h[1]?.sets,failed=p&&Math.max(...p.map(s=>s.w||0))>=w&&Math.min(...p.map(s=>s.r||0))<lo;
  if(failed&&w>0)return{w:Math.max(0,Math.round(w*.9/inc)*inc),r:lo,why:'Dos sesiones por debajo del objetivo. Baja un 10 % y vuelve a subir.'};
  return{w,r:lo,why:'Mantén el peso y busca el mínimo de repeticiones en todas las series.'};
}
const REPS={musculo:[[6,10],[10,15]],fuerza:[[3,6],[8,12]],salud:[[8,12],[12,15]]};
const BIG=new Set(['squat','hinge','hpush','incpush','vpush','hpull','vpull']);
const FALLBACK={vpull:'hpull',legext:'lunge',fly:'hpush',adduct:'lunge',trap:'rear',fore:'bi',glute:'hinge',legcurl:'hinge',incpush:'hpush',rear:'hpull',side:'vpush'};
function makePlan(c,custom=[]){
  const equip=c.equip||PLACES[c.place][1],all=[...BASE_EX,...custom.filter(e=>e.slot)],can=e=>e.need.every(n=>equip.includes(n))&&(c.level>1||!e.adv);
  const split=c.split||SPLITS[c.days],used={},minor=c.age&&c.age<18;
  const slotsN=c.minutes<=30?4:c.minutes<=45?5:c.minutes<=60?6:c.minutes<=75?7:8;
  return split.map((k,di)=>{
    const [name,str]=DAYS[k];let slots=str.split(' ');
    const today=new Set(),items=[];
    const pick=(slot,m)=>{let c1=all.filter(e=>(!slot||e.slot===slot)&&(!m||e.main===m)&&can(e)&&!today.has(e.id));if(!c1.length)return slot&&FALLBACK[slot]&&!m?pickRaw(FALLBACK[slot]):null;return c1.sort((a,b)=>(used[a.id]||0)-(used[b.id]||0)||score(b)-score(a))[0]};
    const pickRaw=slot=>all.filter(e=>e.slot===slot&&can(e)&&!today.has(e.id)).sort((a,b)=>(used[a.id]||0)-(used[b.id]||0))[0]||null;
    const score=e=>-(all.indexOf(e))/1000+(e.need.length?1:0); // con material antes que sin él; luego el orden de la lista
    const add=e=>{if(!e)return;today.add(e.id);used[e.id]=(used[e.id]||0)+1;const big=BIG.has(e.slot);
      let [lo,hi]=REPS[c.goal][big?0:1];if(minor&&lo<8){lo=8;hi=12}
      if(e.type==='t'){lo=20;hi=45}else if(e.type==='b'&&!e.need.length){lo=8;hi=20}
      const sets=c.level===1?(big&&items.length<2?3:2):(big&&items.length<2?4:3);
      items.push({ex:e.id,sets:c.minutes<=30?Math.min(3,sets):sets,lo,hi,rest:c.goal==='fuerza'&&big?180:big?150:75})};
    for(const s of slots){if(items.length>=slotsN)break;add(pick(s))}
    for(const s of ['core','core','calf'])if(items.length<4)add(pick(s)); // sin material hay días con pocas opciones
    // Músculos prioritarios: una serie más donde ya aparecen, o un ejercicio extra si faltan
    for(const m of c.priority||[]){const hit=items.find(i=>all.find(e=>e.id===i.ex).main===m);if(hit)hit.sets=Math.min(5,hit.sets+1);else if((LOWER.has(m)?/low|full|leg/:/up|full|push|pull/).test(k)&&items.length<slotsN+1)add(pick(null,m))}
    return{id:uid()+di,name:split.indexOf(k)!==di?name+' (2)':name,items};
  });
}
function plates(total,bar,avail=[25,20,15,10,5,2.5,1.25]){let side=(total-bar)/2,o=[];if(side<0)return{o,rest:side*2};for(const p of avail)while(side>=p-1e-6){o.push(p);side-=p}return{o,rest:Math.round(side*200)/100}}
// CSV con comillas, coma o punto y coma
function parseCSV(t){t=t.replace(/^\uFEFF/,'');const head=t.slice(0,(t+'\n').indexOf('\n'));const sep=(head.split(';').length>head.split(',').length)?';':',';const rows=[];let row=[],c='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===sep){row.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(c);if(row.some(x=>x!==''))rows.push(row);row=[];c=''}else c+=ch}
  row.push(c);if(row.some(x=>x!==''))rows.push(row);const h=(rows.shift()||[]).map(x=>x.trim().toLowerCase());return rows.map(r=>Object.fromEntries(h.map((k,i)=>[k,(r[i]??'').trim()])))}
const MONTHS={jan:0,ene:0,feb:1,mar:2,apr:3,abr:3,may:4,jun:5,jul:6,aug:7,ago:7,sep:8,oct:9,nov:10,dec:11,dic:11};
function parseDate(s){let m=/^(\d{4})-(\d\d)-(\d\d)(?:[T ](\d\d?):(\d\d))?/.exec(s);if(m)return new Date(+m[1],m[2]-1,+m[3],+(m[4]||12),+(m[5]||0)).getTime();
  m=/^(\d{1,2}) (?:de )?([a-zA-Z]{3})\S* (?:de )?(\d{4})[, ]*(?:(\d\d?):(\d\d))?/.exec(s);if(m&&MONTHS[m[2].toLowerCase()]!=null)return new Date(+m[3],MONTHS[m[2].toLowerCase()],+m[1],+(m[4]||12),+(m[5]||0)).getTime();return NaN}
const words=s=>slug(s).split('-').filter(w=>w&&!['the','with','de','con','en','and'].includes(w)).map(w=>w.length>3?w.replace(/s$/,''):w).sort().join(' ');
const num=s=>{const n=parseFloat(String(s??'').replace(',','.'));return isFinite(n)?n:0};
function importCSV(S,text,unit){
  const rows=parseCSV(text);if(!rows.length)throw Error('El archivo está vacío.');
  const hevy='exercise_title'in rows[0],strong='exercise name'in rows[0];
  if(!hevy&&!strong)throw Error('No reconozco las columnas. Sirven los CSV exportados desde Hevy, Strong o Tiza.');
  const idx=new Map();for(const e of [...BASE_EX,...S.custom]){idx.set(words(e.en||e.name),e);idx.set(words(e.name),e)}
  // "Bench Press (Barbell)": si no coincide tal cual, compara sin el material y comprueba que sea compatible
  const EQW={barbell:'bb',dumbbell:'db',cable:'cb',machine:'mc',band:'bd',kettlebell:'kb',weighted:'',assisted:'',bodyweight:'',lever:'mc'};
  const bare=s=>words(s).split(' ').filter(w=>!(w in EQW)).join(' '),find=n=>{const x=idx.get(words(n));if(x)return x;const ks=words(n).split(' ').filter(w=>EQW[w]).map(w=>EQW[w]),b=bare(n);return BASE_EX.find(e=>e.en&&bare(e.en)===b&&ks.every(k=>e.need.includes(k)))};
  const ses=new Map(),made=[];let bad=0;
  for(const r of rows){const g=k=>r[k]??'';
    const name=hevy?g('exercise_title'):g('exercise name'),start=parseDate(hevy?g('start_time'):g('date'));
    if(!name||isNaN(start)){bad++;continue}
    const order=String(g('set order')).toLowerCase();if(strong&&/rest|note/.test(order))continue;
    const sn=(hevy?g('title'):g('workout name'))||'Entrenamiento',key=start+sn;
    if(!ses.has(key)){let end=hevy?parseDate(g('end_time')):NaN;if(isNaN(end)){const d=g('duration'),h=/(\d+)\s*h/.exec(d),m=/(\d+)\s*m/.exec(d);end=start+((h?+h[1]*60:0)+(m?+m[1]:h?0:60))*6e4}ses.set(key,{id:uid(),name:sn,start,end,items:[]})}
    const secs=num(hevy?g('duration_seconds'):g('seconds')),reps=num(g('reps'));
    let e=find(name);if(!e){e={id:'c-'+uid(),name,main:'pecho',sec:[],need:[],std:0,type:secs&&!reps?'t':'w',bw:0,en:name,custom:true,review:true};idx.set(words(name),e);made.push(e)}
    const lbs=hevy?('weight_lbs'in r&&!('weight_kg'in r)):unit==='lb';let w=num(hevy?(r.weight_kg??r.weight_lbs):g('weight'));if(lbs)w*=.45359237;
    const s=ses.get(key);let it=s.items.find(i=>i.ex===e.id);if(!it)s.items.push(it={ex:e.id,note:g('exercise_notes')||g('notes'),sets:[]});
    const ty=hevy?g('set_type'):order;it.sets.push({w:Math.round(w*100)/100,r:e.type==='t'?(secs||reps):reps,rpe:num(g('rpe'))||null,type:/^w/.test(ty)?'cal':/^d/.test(ty)?'desc':/^f/.test(ty)?'fallo':'normal',done:true})}
  const have=new Set(S.sessions.map(s=>s.start+s.name)),news=[...ses].filter(([k])=>!have.has(k)).map(x=>x[1]);
  const usedIds=new Set(news.flatMap(s=>s.items.map(i=>i.ex))),mk=made.filter(e=>usedIds.has(e.id));
  S.sessions.push(...news);S.custom.push(...mk);S.sessions.sort((a,b)=>a.start-b.start);
  return{added:news.length,skipped:ses.size-news.length,created:mk.length,bad};
}
function exportCSV(S){const M=exMap(S),q=x=>{x=String(x??'');if(/^[=+\-@]/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'},f=t=>{const d=new Date(t);return dayKey(t)+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
  const o=['title,start_time,end_time,exercise_title,exercise_notes,set_index,set_type,weight_kg,reps,duration_seconds,rpe'];
  for(const s of S.sessions)for(const it of s.items){const e=M.get(it.ex);it.sets.filter(x=>x.done).forEach((x,i)=>o.push([q(s.name),f(s.start),f(s.end),q(e?.name||it.ex),q(it.note),i,{cal:'warmup',desc:'dropset',fallo:'failure'}[x.type]||'normal',x.w||0,e?.type==='t'?'':x.r,e?.type==='t'?x.r:'',x.rpe||''].join(',')))}return o.join('\n')}
// Asistente local: reglas sobre tus datos, sin conexión ni IA externa
function answer(S,text,fmtW,now=Date.now()){
  const q=slug(text).replace(/-/g,' '),M=exMap(S),R=ranks(S),fd=t=>new Date(t).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});
  const mu=Object.keys(MUSCLES).find(m=>q.includes(slug(MUSCLES[m]).replace(/-/g,' ').replace(/e?s$/,'')));
  const stop=/^(con|de|en|a|la|el|al|una|un|para|cuanto|que)$/;const qw=q.split(' ').filter(w=>w.length>2&&!stop.test(w)).map(w=>w.replace(/s$/,''));
  let ex=null,bs=0;for(const e of M.values()){const ew=slug(e.name).split('-').filter(w=>w.length>2&&!stop.test(w)).map(w=>w.replace(/s$/,'')),hit=ew.filter(w=>qw.includes(w)).length,sc=hit/ew.length+(history(S,e.id).length?.15:0);if(hit&&hit/ew.length>.6&&sc>bs){bs=sc;ex=e}}
  if(/dolor|duele|lesion|mareo/.test(q))return'Si algo te duele, para ese ejercicio y no intentes entrenar por encima del dolor. Si es fuerte, dura más de unos días o vuelve cada vez, que lo vea un médico o fisioterapeuta. Mientras tanto puedes usar "Cambiar ejercicio" para trabajar sin esa zona.';
  if(/ultim|anterior/.test(q)&&!ex){const s=S.sessions.at(-1);if(!s)return'Aún no has registrado ningún entrenamiento.';const t=sessionStats(S,s);return`Fue el ${fd(s.start)}: ${s.name}. ${t.min} ${t.min===1?'minuto':'minutos'}, ${t.sets} ${t.sets===1?'serie':'series'} y ${fmtW(t.vol)} movidos en total.`}
  if(/racha|constan/.test(q)){const k=streak(S,now);return k.n?`Llevas ${k.n} entrenamientos seguidos. ${k.left>0?`Tienes ${k.left} ${k.left===1?'día':'días'} de margen para mantener la racha.`:'Hoy es el último día para mantenerla.'} Tu mejor racha es ${k.best}.`:`No tienes racha activa. La mejor fue de ${k.best}. Empieza otra con el próximo entrenamiento.`}
  if(/serie|volumen/.test(q)){const ms=muscleSets(S,now-7*DAY);if(mu){const n=ms[mu]||0;return`En los últimos 7 días llevas ${n} series de ${MUSCLES[mu].toLowerCase()}. Una referencia habitual para ganar músculo son 10 a 20 por semana. ${n<10?`Te faltan unas ${Math.ceil(10-n)} para llegar.`:n>20?'Vas por encima; vigila que te recuperas bien.':'Estás dentro del rango.'}`}
    const e=Object.entries(ms).sort((a,b)=>b[1]-a[1]);return e.length?'Series de los últimos 7 días: '+e.map(([m,n])=>`${MUSCLES[m].toLowerCase()} ${n}`).join(', ')+'.':'No hay series registradas en los últimos 7 días. Como referencia, 10 a 20 semanales por músculo es un rango habitual para ganar masa.'}
  if(/debil|flojo|mejorar|atras|equilibr/.test(q)){const e=Object.entries(R.muscle).sort((a,b)=>a[1]-b[1]);return e.length<2?'Registra ejercicios de varios músculos y te diré cuáles van por detrás.':`Tu punto más bajo ahora es ${MUSCLES[e[0][0]].toLowerCase()} (${rankOf(e[0][1]).label}), seguido de ${MUSCLES[e[1][0]].toLowerCase()} (${rankOf(e[1][1]).label}). El más alto es ${MUSCLES[e.at(-1)[0]].toLowerCase()} (${rankOf(e.at(-1)[1]).label}). Puedes marcar los flojos como prioridad al rehacer tu plan.`}
  if(/toca|hoy|siguiente entren|proximo/.test(q)&&!ex){const r=S.routines.find(r=>r.id===S.plan.ids[S.plan.next]);return r?`Te toca ${r.name}: ${r.items.map(i=>M.get(i.ex)?.name).filter(Boolean).join(', ')}.`:'No tienes un plan activo. Crea uno en Rutinas.'}
  if(ex&&/record|marca|mejor|maxim/.test(q)){const b=records(S).best[ex.id];return b?`Tu mejor marca en ${ex.name}: ${ex.type==='t'?b.r+' segundos':`${fmtW(b.w)} × ${b.r}`}, el ${fd(b.date)}.${ex.type==='t'?'':` Máximo estimado: ${fmtW(Math.round(b.v*10)/10)}${ex.type==='b'?' contando tu peso':''}.`}`:`Aún no tienes marcas en ${ex.name}.`}
  if(ex){const it=S.routines.flatMap(r=>r.items).find(i=>i.ex===ex.id),g=suggest(S,ex,it?.lo||8,it?.hi||12);return g?`${ex.name}: la próxima vez ${ex.type==='t'?g.r+' segundos':`${fmtW(g.w)} × ${g.r}`}. ${g.why}`:`No tengo datos de ${ex.name}. Empieza con un peso que te deje 2 o 3 repeticiones de margen y regístralo; a partir de ahí calculo la progresión.`}
  if(/record|marca/.test(q)){const l=records(S).log.slice(-4).reverse();return l.length?'Últimos récords: '+l.map(p=>`${M.get(p.ex).name} (${M.get(p.ex).type==='t'?p.r+' s':fmtW(p.w)+' × '+p.r})`).join(', ')+'.':'Todavía no hay récords. Aparecen cuando superas una marca anterior.'}
  if(/rango|nivel/.test(q)){if(mu)return mu in R.muscle?`${MUSCLES[mu]}: ${rankOf(R.muscle[mu]).label}.`:`${MUSCLES[mu]} aún no tiene rango. Registra un ejercicio que lo trabaje como músculo principal.`;return R.global==null?'Registra tu primer entrenamiento para tener rango.':`Tu rango general es ${rankOf(R.global).label}.`}
  if(/descans/.test(q))return'Entre 2 y 3 minutos en ejercicios grandes como sentadilla o press, y de 60 a 90 segundos en los pequeños. Si en la serie siguiente pierdes muchas repeticiones, descansa más.';
  if(/rpe|esfuerzo|fallo/.test(q))return'El RPE mide lo cerca que acabas del fallo: 10 es que no podías hacer ni una más, 8 es que te quedaban dos. Para casi todo, entre 7 y 9 funciona bien.';
  return'Puedo contestar con tus datos. Prueba con "qué me toca hoy", "mi último entrenamiento", "series de pecho", "mi récord en sentadilla", "cuánto peso pongo en press de banca", "punto débil" o "mi racha".';
}
