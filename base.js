'use strict';
const $=(s,e=document)=>e.querySelector(s);
const N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],P=['Dó','Dó#','Ré','Ré#','Mi','Fá','Fá#','Sol','Sol#','Lá','Lá#','Si'];
const Q={M:{n:'Maior',s:[0,4,7],u:'',f:'1 – 3 – 5',d:'Som aberto e firme.'},m:{n:'Menor',s:[0,3,7],u:'m',f:'1 – ♭3 – 5',d:'A terça desce e o som fica mais suave.'},
7:{n:'Sétima (7)',s:[0,4,7,10],u:'7',f:'1 – 3 – 5 – ♭7',d:'Maior com sétima menor: pede para seguir adiante.'},'7M':{n:'Sétima maior (7M)',s:[0,4,7,11],u:'7M',f:'1 – 3 – 5 – 7',d:'Som aberto e sonhador.'},
m7:{n:'Menor com sétima (m7)',s:[0,3,7,10],u:'m7',f:'1 – ♭3 – 5 – ♭7',d:'Macio e muito usado em louvor.'},add9:{n:'Com nona (add9)',s:[0,4,7,14],u:'add9',f:'1 – 3 – 5 – 9',d:'Maior com a nona: brilho extra.'},
sus4:{n:'Suspenso (sus4)',s:[0,5,7],u:'sus4',f:'1 – 4 – 5',d:'A quarta no lugar da terça: fica no ar.'},dm:{n:'Diminuto (dim)',s:[0,3,6],u:'dim',f:'1 – ♭3 – ♭5',d:'Tenso, pede resolução.'}};
const KB={25:[48,72],37:[36,72],49:[36,84],61:[36,96],76:[28,103],88:[21,108]};
const LV={ini:'Iniciante',ama:'Amador',pro:'Profissional'},START={ini:0,ama:4,pro:8};
const PAL={inicio:['#EEF1EC','#6F8F86','#C9A58E'],trilha:['#F3EDE4','#B98B6A','#6E8B9B'],treino:['#F4E9E7','#C48A86','#6F9A9A'],estudo:['#E9EEF3','#6D86A8','#D1A27A'],teclado:['#F1ECF2','#8A78A8','#A8B87A'],repertorio:['#E8EFF0','#5F8F95','#C79A7B'],duvidas:['#EFEFE8','#8A8F6A','#A87E8E'],perfil:['#F2ECDF','#A8975A','#7C8FB0']};
const UNP=[['#EEF1EC','#6F8F86','#C9A58E'],['#E9EEF3','#6D86A8','#D1A27A'],['#F1ECF2','#8A78A8','#A8B87A']];
const NAV=[['inicio','Início','🏠'],['trilha','Trilha','🗺️'],['treino','Treino','🎯'],['estudo','Estudo','🔎'],['teclado','Meu teclado','🎹'],['repertorio','Músicas','🎶'],['duvidas','Dúvidas','📝']];
const DEF={name:'',av:'🎹',photo:'',level:'',kb:61,pedal:false,trans:false,pts:0,les:{},prac:{},auto:true,rep:{},duv:[],cif:{},custom:[],gi:0,st:{},nerr:{},day:{},pp:{}};
let U;try{U={...DEF,...JSON.parse(localStorage.getItem('tecladoo'))}}catch{U={...DEF}}
const save=()=>{try{localStorage.setItem('tecladoo',JSON.stringify(U))}catch{}};
// ---------- áudio ----------
let ac,master=null,ped=false,TR=0,mt=null;
const ctx=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();return ac};
const out=()=>{const c=ctx();if(!master){master=c.createGain();master.gain.value=.9;master.connect(c.destination)}return master};
function snd(m,t=0,d,v=1){d=d||(ped?5:1.4);const c=ctx(),f=440*2**((m+TR-69)/12),s=c.currentTime+t,dst=out();[['triangle',1,.2],['sine',2,.05]].forEach(([ty,k,a])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*k;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(a*v,s+.012);g.gain.exponentialRampToValueAtTime(.0005,s+d);o.connect(g).connect(dst);o.start(s);o.stop(s+d+.05)});if(window.MIC)MIC.suppress(t+Math.min(d,2)+.15)}
const hush=()=>{if(master){try{master.disconnect()}catch{}master=null}};
const play=(ms,arp)=>ms.forEach((m,i)=>snd(m,arp?i*.3:0));
function click(t){const c=ctx(),o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type='square';o.frequency.value=1100;g.gain.setValueAtTime(.06,s);g.gain.exponentialRampToValueAtTime(.001,s+.05);o.connect(g).connect(out());o.start(s);o.stop(s+.06)}
// ---------- teclado virtual ----------
function piano(el,o){const W=[],B=[];for(let m=o.lo;m<=o.hi;m++)([1,3,6,8,10].includes(m%12)?B:W).push(m);const w=100/W.length,cl=m=>o.hl&&o.hl[m]||'';
el.className='kb';el.style.minWidth=W.length*(o.min||34)+'px';
el.innerHTML='<div class="ws">'+W.map(m=>`<button class="w ${cl(m)}" data-m="${m}" title="${P[m%12]}">${o.lab&&o.lab(m)||''}</button>`).join('')+'</div>'+B.map(m=>`<button class="bk ${cl(m)}" data-m="${m}" title="${P[m%12]}" style="left:${(W.filter(x=>x<m).length-.3)*w}%;width:${w*.6}%"></button>`).join('');
el.onclick=e=>{const b=e.target.closest('[data-m]');if(b){const m=+b.dataset.m;snd(m);o.on&&o.on(m)}}}
const kbHTML='<div class="kbw"><div id="kb"></div></div>';
const C=(k,items,cur)=>'<div class="chips">'+items.map(([v,l])=>`<button data-k="${k}" data-v="${v}" class="${v==cur?'on':''}">${l}</button>`).join('')+'</div>';
const ROOTS=N.map((n,i)=>[i,n]);
const hl=(ns,rp)=>{const o={};ns.forEach(m=>o[m]=m%12==rp?'r':'n');return o};
const head=(t,p,ic)=>`<h1>${ic?`<span class="hi">${ic}</span>`:''}${t}</h1>${p?`<p class="mut">${p}</p>`:''}`;
const cv=v=>v=='true'?true:v=='false'?false:(v===''||isNaN(v))?v:+v;
function page(root,st,draw,conv,after){root.onclick=e=>{const b=e.target.closest('[data-k]');if(b){const k=b.dataset.k;st[k]=conv?cv(b.dataset.v):b.dataset.v;if(conv)save();draw();after&&after(k)}};draw()}
const setPal=([p,a,b])=>{const r=document.documentElement.style;r.setProperty('--p',p);r.setProperty('--a',a);r.setProperty('--b',b)};
const nav=id=>{if(location.hash=='#'+id)go();else location.hash=id};
const KR=()=>{const[l,h]=KB[U.kb];return[Math.max(l,36),Math.min(h,84)]};
const avH=()=>`<span class="av">${U.photo?`<img src="${U.photo}" alt="">`:U.av}</span>`;
const RK=[[0,'Semente'],[100,'Aprendiz'],[300,'Músico'],[700,'Mestre'],[1500,'Maestro']];
const rank=p=>{let i=0;RK.forEach((r,k)=>{if(p>=r[0])i=k});const n=RK[i+1];return{n:RK[i][1],nx:n,pct:n?(p-RK[i][0])/(n[0]-RK[i][0])*100:100}};
function hdr(){const e=$('#me');if(e)e.innerHTML=avH()+`<span>⭐ ${U.pts}</span>`}
