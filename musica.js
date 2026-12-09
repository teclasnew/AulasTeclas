'use strict';
// ---------- ícones, pads e efeitos ----------
const NI=['🍩','🍬','🌊','💧','🌼','🔥','🎈','☀️','✨','🌙','🪐','🦋'];
const QI={M:['☀️','Alegre'],m:['🌧️','Suave'],7:['🔮','Pede mais'],'7M':['☁️','Sonhador'],m7:['🌃','Macio'],add9:['🎇','Brilhante'],sus4:['🎐','No ar'],dm:['🌩️','Tenso']};
const SHC={1:2,3:4,6:8,8:10,10:12};
function rootPads(cur,key){return '<div class="nsel" role="group" aria-label="Nota de base">'+ANY.map(i=>`<button class="nbtn ${BLK.includes(i)?'sh':''} ${i==cur?'on':''}" data-k="${key}" data-v="${i}" style="--h:${i*30}" aria-pressed="${i==cur}"><i>${NI[i]}</i><b>${P[i]}</b><small>${N[i]}</small></button>`).join('')+'</div>'}
function qualPads(cur,key,r=0){return '<div class="qsel" role="group" aria-label="Tipo de acorde">'+['M','m','7','7M','m7','add9','sus4','dm'].map((k,i)=>`<button class="qbtn ${k==cur?'on':''}" data-k="${key}" data-v="${k}" style="--h:${i*42+15}" title="${QI[k][1]}" aria-pressed="${k==cur}"><i>${QI[k][0]}</i>${Q[k].n.replace(/ \(.*\)/,'')}<small>${cf(r,k)}</small></button>`).join('')+'</div>'}
const FXC=['#E8A0A0','#F0C27B','#9CC9A6','#8FB3D9','#B9A3D9','#F2A7C3'];
function confetti(n=40){const f=document.createElement('div');f.className='fx';for(let i=0;i<n;i++){const s=document.createElement('i'),a=Math.random()*Math.PI*2,d=110+Math.random()*230;s.style.cssText=`--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-90}px;--r:${Math.random()*720-360}deg;background:${FXC[i%6]};animation-delay:${Math.random()*.12}s`;if(i%5==0){s.textContent='♪';s.style.background='none';s.style.color=FXC[i%6];s.style.fontSize='22px'}f.append(s)}document.body.append(f);setTimeout(()=>f.remove(),1800)}
const chime=()=>[72,76,79,84].forEach((m,i)=>snd(m,i*.09,.7,.8)),oops=()=>[57,53].forEach((m,i)=>snd(m,i*.16,.6,.7));
// ---------- detectar acorde pelas teclas ----------
function detect(ms){if(!ms.length)return null;const pcs=[...new Set(ms.map(m=>m%12))],bass=Math.min(...ms)%12,key=pcs.slice().sort((a,b)=>a-b).join();if(pcs.length<3)return null;
for(const r of [bass,...pcs.filter(x=>x!=bass)])for(const k of Object.keys(Q))if(pcset(cp(r,k))==key)return{cif:cf(r,k)+(r!=bass?'/'+N[bass]:''),txt:`${P[r]} ${Q[k].n.toLowerCase()}${r!=bass?` com ${P[bass]} no grave`:''}`};return null}
// ---------- cifras ----------
const NNm={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pcOf=(l,a)=>(NNm[l]+(a=='#'?1:a=='b'?-1:0)+12)%12;
const CQ={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],'7M':[0,4,7,11],m7:[0,3,7,10],dim:[0,3,6],'°':[0,3,6],aug:[0,4,8],'+':[0,4,8],sus4:[0,5,7],sus:[0,5,7],sus2:[0,2,7],'2':[0,2,7],'4':[0,5,7],'7M(9)':[0,4,7,11,14],add9:[0,4,7,14],'9':[0,4,7,10,14],m9:[0,3,7,10,14],'6':[0,4,7,9],m6:[0,3,7,9],'5':[0,7]};
function parseChord(t){const m=/^([A-G])([#b]?)([^\/\s]*)(?:\/([A-G])([#b]?))?$/.exec(t);if(!m)return null;const q=m[3].replace(/\(.*?\)/g,'').replace('maj7','7M').replace('M7','7M'),iv=CQ[q];if(!iv)return null;return{r:pcOf(m[1],m[2]),q,iv,bass:m[4]?pcOf(m[4],m[5]):null}}
const fmt=(c,n)=>N[(c.r+n+120)%12]+c.q+(c.bass!=null?'/'+N[(c.bass+n+120)%12]:'');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const SEP=/^(\||-|–|%|\.|\/|:|x\d+|\d+x)$/i;
function renderSong(text,tr){const chords=[];const html=text.split('\n').map(l=>{const toks=l.trim().split(/\s+/).filter(x=>x&&!SEP.test(x)),ok=toks.filter(x=>parseChord(x)).length;
if(toks.length&&ok/toks.length>=.6&&ok>0)return l.replace(/(\S+)/g,tk=>{const c=parseChord(tk);if(!c)return esc(tk);chords.push(c);return `<button class="ch" data-ci="${chords.length-1}">${fmt(c,tr)}</button>`});
if(/^\s*\[.*\]\s*$/.test(l))return `<span class="sec">${esc(l.trim())}</span>`;return esc(l)}).join('\n');return{html,chords}}
function voice(ch,tr,prev){const r=(ch.r+tr+120)%12;let best=null;
for(let k=0;k<ch.iv.length;k++){let a=ch.iv.map(x=>x+r);for(let j=0;j<k;j++)a.push(a.shift()+12);const av=a.reduce((s,x)=>s+x,0)/a.length,sf=Math.round((prev-48-av)/12)*12;a=a.map(x=>x+48+sf);
while(Math.min(...a)<48)a=a.map(x=>x+12);while(Math.max(...a)>84)a=a.map(x=>x-12);const c=Math.abs(a.reduce((s,x)=>s+x,0)/a.length-prev);if(!best||c<best.c)best={a,c}}
const b=ch.bass!=null?(ch.bass+tr+120)%12:r;return{up:best.a,all:[36+b,...best.a],name:fmt(ch,tr)}}
const SP=[];
function songStop(){SP.forEach(clearTimeout);SP.length=0;hush()}
function songPlay(chs,o){songStop();const spb=60/o.bpm;let prev=61;
chs.forEach((ch,i)=>{const v=voice(ch,o.tr,prev);prev=v.up.reduce((s,x)=>s+x,0)/v.up.length;const t=.08+i*o.beats*spb;
v.all.forEach((m,k)=>snd(m,t+(o.arp&&k?(k-1)*.14:0),o.beats*spb*1.1,k?1:.9));if(o.metro)for(let b=0;b<o.beats;b++)click(t+b*spb);SP.push(setTimeout(()=>o.step(i,v),t*1000))});
SP.push(setTimeout(o.end,(.08+chs.length*o.beats*spb)*1000))}
