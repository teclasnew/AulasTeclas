'use strict';
// ---------- Tecladô · detector de altura (pitch) ----------
// Módulo puro, sem DOM: recebe blocos de áudio e devolve notas confirmadas.
// Usa o método McLeod (NSDF), o mesmo princípio da biblioteca Pitchy,
// mais portão de volume, piso de ruído adaptativo, estabilidade entre quadros,
// tolerância de afinação, checagem de harmônicos e trava contra repetição.
(function(g){
const NOMES=['Dó','Dó#','Ré','Ré#','Mi','Fá','Fá#','Sol','Sol#','Lá','Lá#','Si'],CIF=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

// NSDF (normalized square difference) + escolha do pico (McLeod Pitch Method)
function mpm(x,sr,minF,maxF,k,ws){
  const W=x.length,maxLag=Math.min(Math.ceil(sr/minF),W-2),minLag=Math.max(2,Math.floor(sr/maxF));
  let mean=0;for(let i=0;i<W;i++)mean+=x[i];mean/=W;
  const b=ws.b&&ws.b.length==W?ws.b:(ws.b=new Float32Array(W)),n=ws.n&&ws.n.length==maxLag+2?ws.n:(ws.n=new Float32Array(maxLag+2));
  let e=0;for(let i=0;i<W;i++){b[i]=x[i]-mean;e+=b[i]*b[i]}
  let m=2*e;n[0]=1;
  for(let t=1;t<=maxLag+1;t++){m-=b[t-1]*b[t-1]+b[W-t]*b[W-t];let r=0;const L=W-t;for(let j=0;j<L;j++)r+=b[j]*b[j+t];n[t]=m>1e-9?2*r/m:0}
  // máximos-chave: o maior valor entre cada cruzamento positivo e o próximo negativo
  const keys=[];let t=1;while(t<=maxLag&&n[t]>0)t++;
  while(t<=maxLag){while(t<=maxLag&&n[t]<=0)t++;let bi=-1,bv=-1;while(t<=maxLag&&n[t]>0){if(n[t]>bv&&t>=minLag){bv=n[t];bi=t}t++}if(bi>0)keys.push(bi)}
  if(!keys.length)return null;
  let nmax=0;keys.forEach(i=>{if(n[i]>nmax)nmax=n[i]});
  const th=k*nmax;let pick=keys.find(i=>n[i]>=th);
  // interpolação parabólica para precisão abaixo de 1 amostra
  const ip=i=>{const a=n[i-1],c=n[i],d=n[i+1],den=a-2*c+d;if(!den)return[i,c];const s=.5*(a-d)/den;return[i+s,c-.25*(a-d)*s]};
  let [tau,cl]=ip(pick);
  // harmônicos: se o período escolhido for 1/2 ou 1/3 de um período bem mais forte, fica com o mais longo
  for(const mlt of [2,3]){const T=Math.round(tau*mlt);if(T+1>maxLag)continue;let bj=T;for(let j=T-2;j<=T+2;j++)if(n[j]>n[bj])bj=j;
    if(n[bj]-cl>.06&&n[bj]>.9){[tau,cl]=ip(bj);break}}
  return{f:sr/tau,clarity:Math.min(1,cl)};
}

class PitchTracker{
  constructor(o={}){
    this.o=Object.assign({minF:50,maxF:4300,k:.93,clarity:.9,stable:3,tol:42,gateDb:-50,margin:11,onsetDb:4.5,release:4},o);
    this.ws={};this.reset();
  }
  reset(){this.noise=-70;this.cand=null;this.held=null;this.quiet=0;this.hist=[];this.fr=0;this.rising=false;this.lastOn=-99;this.lastEmit=-99}
  setSensitivity(s){// 0 baixa · 1 média · 2 alta
    this.o.gateDb=[-42,-50,-58][s]??-50;this.o.margin=[14,11,8][s]??11;this.o.clarity=[.93,.9,.86][s]??.9}
  // processa um bloco; devolve medição e, se houver, uma nota confirmada (ev)
  process(x,sr){
    const o=this.o;let s=0;for(let i=0;i<x.length;i++)s+=x[i]*x[i];
    const rms=Math.sqrt(s/x.length),db=rms>1e-7?20*Math.log10(rms):-140;
    const gate=Math.max(o.gateDb,this.noise+o.margin);
    // ataque (onset): volume sobe rápido em relação ao mínimo recente
    this.hist.push(db);if(this.hist.length>6)this.hist.shift();
    const lo=Math.min(...this.hist.slice(0,-1)),fr=++this.fr,up=db>gate&&db-lo>=o.onsetDb;if(up&&!this.rising)this.lastOn=fr;this.rising=up;
    const res={db,gate,noise:this.noise,f:0,midi:null,cents:0,clarity:0,state:'silencio',ev:null};
    if(db<gate){// silêncio: aprende o ruído do ambiente e solta a nota presa
      this.noise+=(Math.min(db,-20)-this.noise)*(db<this.noise?.3:.03);
      if(++this.quiet>=o.release){this.held=null;this.cand=null}
      return res}
    this.quiet=0;
    const p=mpm(x,sr,o.minF,o.maxF,o.k,this.ws);
    if(!p||p.clarity<o.clarity){res.state='ruido';res.clarity=p?p.clarity:0;
      if(!p||p.clarity<.5)this.noise+=(Math.min(db,-20)-this.noise)*.02;// som sem altura definida conta como ruído
      this.cand=null;return res}
    const mf=69+12*Math.log2(p.f/440),midi=Math.round(mf),cents=Math.round((mf-midi)*100);
    Object.assign(res,{f:p.f,clarity:p.clarity,midi,cents,state:'ouvindo'});
    if(Math.abs(cents)>o.tol){res.state='instavel';this.cand=null;return res}
    if(this.cand&&this.cand.midi==midi)this.cand.n++;else this.cand={midi,n:1};
    if(this.cand.n<o.stable){res.state='confirmando';return res}
    res.state='nota';
    // regras de disparo: toda tecla tem ataque; som contínuo sem ataque (zumbido, ventilador) não vira nota
    const h=this.held,fresh=this.lastOn>this.lastEmit,recent=fr-this.lastOn<=24;let emit=false,repeat=false;
    if(h==null)emit=fresh&&recent;
    else if(midi==h){if(fresh){emit=true;repeat=true}}
    else if([12,19,24].includes(Math.abs(midi-h))&&!fresh){res.midi=h}// harmônico da mesma tecla: ignora
    else emit=fresh||this.cand.n>=o.stable*3;
    if(emit){this.held=midi;this.lastEmit=fr;res.ev={midi,f:p.f,cents,clarity:p.clarity,repeat,name:NOMES[midi%12],cif:CIF[midi%12],oct:Math.floor(midi/12)-1}}
    return res}
}
const api={PitchTracker,mpm,NOMES,CIF};
if(typeof module!='undefined'&&module.exports)module.exports=api;else Object.assign(g,api);
})(typeof window!='undefined'?window:globalThis);
