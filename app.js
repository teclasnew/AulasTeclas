'use strict';
// ---------- motor de exercícios ----------
const OKM=['Mandou bem!','Arrasou!','É isso aí!','Afinadíssimo!','Nota dez!','Perfeito!'];
function run(o){const m=$('#m');setPal(o.pal);const cards=o.cards||[];let ci=0,q=[],retry=[],cur,sel=[],pickI=-1,lock=false,reveal=false,fb='',tot=0,done=0,pts=0,errs=0;
const dk=()=>ci<cards.length;
const next=()=>{cur=q.shift();if(!cur&&retry.length){q=retry;retry=[];cur=q.shift()}sel=[];pickI=-1;lock=false;reveal=false;fb='';draw()};
const give=n=>{pts+=n;U.pts+=n;save();hdr()};
const ans=ok=>{if(lock)return;lock=true;if(typeof stopMic==='function')stopMic();if(ok){done++;const p=cur._r?5:10;give(p);fb=`<div class="fb ok"><img class="pet hop" src="gato.png" alt=""><div><b>${pk(OKM)} +${p}</b><br>${cur.ex}</div></div>`;chime();confetti()}
else{errs++;U.mistakes=U.mistakes||[];const topic=/invers/i.test(cur.q)?'inversoes':/campo harmônico|grau/i.test(cur.q)?'campo':/escala/i.test(cur.q)?'escalas':/acorde|cifra/i.test(cur.q)?'acordes':'notas';U.mistakes.unshift({q:cur.q,ex:cur.ex||'',topic,when:Date.now()});U.mistakes=U.mistakes.slice(0,30);save();cur._r=1;retry.push(cur);reveal=true;fb=`<div class="fb no"><img class="pet sad" src="gato.png" alt=""><div><b>Quase! A resposta certa é:</b><br>${cur.ex}<br><span class="mut">Ela volta no final para você tentar de novo.</span></div></div>`;oops()}draw(!ok)};
const top=()=>`<div class="top"><button class="x" id="qx" aria-label="Sair">✕</button><div class="bar"><i style="width:${tot?done/tot*100:ci/Math.max(cards.length,1)*100}%"></i></div><b>⭐ ${pts}</b></div>`;
function draw(shake){const ex=()=>{const x=$('#qx');if(x)x.onclick=()=>{songStop();nav(o.back)}};
if(dk()){const c=cards[ci];m.innerHTML=`<div class="run">${top()}<div class="qcard"><p class="card">${c[0]}</p>${c[1]?kbHTML+'<button class="btn" id="hr">🔊 Ouvir</button> ':''}<br><button class="btn pri big2" id="nx">${ci==cards.length-1?'Começar exercícios':'Entendi'}</button></div></div>`;
if(c[1]){const h={};c[1].forEach(x=>h[x]='r');piano($('#kb'),{lo:48,hi:72,hl:h,min:30});$('#hr').onclick=()=>play(c[1],c[1].length>3)}
$('#nx').onclick=()=>{ci++;if(!dk()){q=o.qs();tot=q.length;next()}else draw()};ex();return}
if(!cur){const b=o.finish?o.finish():0;hdr();const g=1+(U.gi++%3);save();
m.innerHTML=`<div class="run end"><div class="sky"><img class="fly" src="gato-${g}.gif" alt="Gato decolando com mochila a jato"></div><h1>${errs?'Fase concluída!':'Fase perfeita!'}</h1><div class="panel"><p><b>+${pts+b} pontos</b>${b?` (inclui ${b} de bônus pela primeira conclusão)`:''}</p><p class="mut">${errs?`Você errou ${errs} ${errs>1?'vezes':'vez'} e refez até acertar. É assim que fixa na memória.`:'Tudo certo de primeira.'}</p></div><div class="row" id="af"></div></div>`;
(o.after||[]).concat([['Voltar',()=>nav(o.back)]]).forEach(([l,f],i)=>{const e=document.createElement('button');e.className='btn'+(i==0?' pri':'');e.textContent=l;e.onclick=f;$('#af').append(e)});confetti(70);chime();return}
const nsel=cur.t=='c'?cur.pcs.length:0;
const body=cur.t=='m'?cur.o.map((x,i)=>`<button class="opt ${lock?(i==cur.a?'good':i==pickI?'bad':''):''}" data-o="${i}" ${lock?'disabled':''}>${x}</button>`).join(''):kbHTML+(cur.t=='k'?'<div id="micExercise"></div><p class="mic-feedback" id="micFeedback">O exercício também pode ser respondido pelo teclado virtual.</p>':'')+(cur.t=='c'&&!lock?`<div class="row"><span class="pill" id="cnt">Selecionadas: 0/${nsel}</span><button id="hear">🔊 Ouvir minha seleção</button><button id="clr">Limpar</button><button class="btn pri" id="cf">Conferir</button></div>`:'');
m.innerHTML=`<div class="run">${top()}<div class="qcard ${shake?'shake':''}">${cur._r&&!lock?'<span class="tag">Revisão: tente de novo</span>':''}<h2>${cur.q}</h2>${cur.t=='c'?'<p class="mut">Clique nas teclas para escolher as notas e depois em Conferir.</p>':''}${body}${fb}${lock?'<br><button class="btn pri big2" id="nx">Continuar</button>':''}</div></div>`;ex();
if(cur.t=='k'&&!lock&&$('#micExercise'))mountMicUI($('#micExercise'),note=>{if(lock)return;if(cur.ok([note.midi])){const f=$('#micFeedback');if(f)f.textContent='Nota correta!';ans(true)}else{errs++;const topic=/invers/i.test(cur.q)?'inversoes':/campo harmônico|grau/i.test(cur.q)?'campo':/escala/i.test(cur.q)?'escalas':/acorde|cifra/i.test(cur.q)?'acordes':'notas';U.mistakes=U.mistakes||[];U.mistakes.unshift({q:cur.q,ex:cur.ex||'',topic,when:Date.now()});U.mistakes=U.mistakes.slice(0,30);save();const f=$('#micFeedback');if(f)f.textContent=`Você tocou ${note.name}${note.octave}. O exercício pede outra nota. Tente novamente.`}});
if(cur.t!='m'){const cnt=()=>{const e=$('#cnt');if(e)e.textContent=`Selecionadas: ${sel.length}/${nsel}`};
const kb=()=>{const h={};if(reveal)for(let x=48;x<=72;x++)if(cur.pcs.includes(x%12))h[x]='r';sel.forEach(x=>h[x]='s');piano($('#kb'),{lo:48,hi:72,min:30,hl:h,lab:x=>(h[x]&&x%12!=undefined&&(reveal||sel.includes(x)))?P[x%12]:'',on:x=>{if(lock)return;if(cur.t=='k'){sel=[x];ans(cur.ok([x]))}else{sel=sel.includes(x)?sel.filter(y=>y!=x):[...sel,x];kb();cnt()}}})};kb();
const c=$('#cf');if(c){c.onclick=()=>sel.length&&ans(cur.ok(sel));$('#hear').onclick=()=>sel.length&&play([...sel].sort((a,b)=>a-b));$('#clr').onclick=()=>{sel=[];kb();cnt()}}}
document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(lock)return;pickI=+b.dataset.o;ans(pickI==cur.a)});const nx=$('#nx');if(nx){nx.onclick=next;nx.focus({preventScroll:true})}}
if(cards.length)draw();else{q=o.qs();tot=q.length;next()}}
const openL=i=>i<=START[U.level]||U.les[i-1];
function startLesson(i){const l=L[i],u=UN.findIndex(x=>i>=x[1]&&i<=x[2]);run({pal:UNP[u],cards:l.c,qs:l.q,back:'trilha',finish:()=>{const f=!U.les[i];U.les[i]=1;save();if(f){U.pts+=20;return 20}return 0},after:i<L.length-1?[['Próxima lição',()=>startLesson(i+1)]]:[]})}
function startPrac(t,lv){const nx={ini:'ama',ama:'pro'}[lv];run({pal:PAL.treino,qs:G[t][lv],back:'treino',finish:()=>{const k=t+lv,f=!U.prac[k];U.prac[k]=1;save();if(f){U.pts+=20;return 20}return 0},after:[...(U.auto&&nx?[[`Subir para ${LV[nx]}`,()=>startPrac(t,nx)]]:[]),['Repetir',()=>startPrac(t,lv)]]})}
const TI={notas:'🎹',acordes:'🎼',inversoes:'🔄',campo:'🧭',escalas:'📈'};
const TIPS=['Comece sempre devagar. Velocidade vem depois da firmeza.','Achou o Dó, achou todas as notas.','Sustenido sobe, bemol desce. Simples assim.','Errar faz parte: o que você refaz é o que fica na memória.','Toque o acorde junto e depois arpejado para ouvir cada nota.','Treinar 10 minutos por dia vale mais que 1 hora no domingo.','Troque os acordes sem olhar para as mãos.','Inversões deixam a troca de acordes mais suave.'];
// ---------- páginas ----------
const PG={
inicio(r){const rk=rank(U.pts),n=L.findIndex((_,i)=>!U.les[i]&&openL(i)),dn2=Object.keys(U.les).length,nm=(U.name||'músico').replace(/</g,'&lt;');
r.innerHTML=`<section class="hero2"><div class="ht"><span class="pill">${LV[U.level]} · ${rk.n}</span><h1>Olá, ${nm}!</h1><p>Hoje é um bom dia para tocar. Falta pouco para a próxima fase.</p><div class="row"><div class="bar"><i style="width:${rk.pct}%"></i></div><span class="mut">⭐ ${U.pts}${rk.nx?' · rumo a '+rk.nx[1]:''}</span></div><div class="row">${n>=0?`<button class="btn pri big2" id="go">▶ Continuar: ${L[n].t}</button>`:'<b>🎉 Você concluiu toda a trilha!</b>'}</div></div><div class="hcat"><div class="bubble">${TIPS[new Date().getDate()%TIPS.length]}</div><img class="float" src="gato.png" alt="Tecladô, o gato professor"><span class="orb o1">♪</span><span class="orb o2">♫</span><span class="orb o3">♩</span></div></section>
<div class="home-foot"><div><span class="eyebrow">SEU RITMO</span><b>${dn2} de ${L.length} etapas da trilha</b><div class="bar"><i style="width:${Math.round(dn2/L.length*100)}%"></i></div></div><div><span class="eyebrow">DICA RÁPIDA</span><b>${TIPS[(new Date().getDate()+2)%TIPS.length]}</b><small>Uma ideia para levar para a próxima prática.</small></div><div><span class="eyebrow">REPERTÓRIO</span><b>${Object.keys(U.rep).filter(k=>U.rep[k]).length} músicas marcadas como firmes</b><small>Seu repertório fica salvo neste navegador.</small></div><div><span class="eyebrow">REVISÃO SUGERIDA</span><b>${U.mistakes?.length?esc(U.mistakes[0].q).slice(0,90):'Nenhum erro recente registrado'}</b><small>${U.mistakes?.length?'Uma questão que vale revisar na próxima sessão.':'Quando você errar uma questão, ela será registrada aqui.'}</small></div></div>
<div class="grid"><a class="tile" href="#trilha" style="--d:${PAL.trilha[1]}"><span class="ti">🗺️</span><h3>Trilha de lições</h3><span class="mut">${dn2} de ${L.length} lições concluídas.</span></a><a class="tile" href="#treino" style="--d:${PAL.treino[1]}"><span class="ti">🎯</span><h3>Treino por tema</h3><span class="mut">Escolha o assunto e o nível.</span></a><a class="tile" href="#estudo" style="--d:${PAL.estudo[1]}"><span class="ti">🔎</span><h3>Estudo livre</h3><span class="mut">Acordes, inversões e escalas nos pads.</span></a><a class="tile" href="#teclado" style="--d:${PAL.teclado[1]}"><span class="ti">🎹</span><h3>Meu teclado</h3><span class="mut">Escolha notas, ouça o acorde.</span></a><a class="tile" href="#repertorio" style="--d:${PAL.repertorio[1]}"><span class="ti">🎶</span><h3>Músicas e cifras</h3><span class="mut">Cole a cifra e ouça no teclado.</span></a></div>`;if(n>=0)$('#go').onclick=()=>startLesson(n)},
trilha(r){const cur=L.findIndex((_,i)=>!U.les[i]&&openL(i));r.innerHTML=head('Sua trilha',`Lições curtas em ordem, do zero ao louvor. Você começa no nível ${LV[U.level]}.`,'🗺️')+UN.map(([t,a,b],u)=>`<div class="unit" style="--ub:${UNP[u][1]}"><b>Unidade ${u+1}</b> · ${t}</div><div class="path">${L.slice(a,b+1).map((l,k)=>{const i=a+k,o=openL(i),d=U.les[i];return`<div class="nw" style="margin-left:${Math.round(Math.sin(k*1.2)*70)}px">${i==cur?'<img class="pet2" src="gato.png" alt="">':''}<button class="node ${d?'done':o?'':'lock'} ${i==cur?'now':''}" style="--nc:${UNP[u][2]}" data-i="${i}" ${o?'':'disabled'} aria-label="${l.t}">${d?'✓':o?i+1:'🔒'}</button><span class="cap">${l.t}</span></div>`}).join('')}</div>`).join('');r.onclick=e=>{const b=e.target.closest('[data-i]');if(b)startLesson(+b.dataset.i)}},
treino(r){const draw=()=>{r.innerHTML=head('Treino','Escolha um tema e acompanhe o que já concluiu em cada nível.','🎯')+`<div class="level-progress">${Object.entries(LV).map(([k,l])=>{const count=TOP.filter(([t])=>U.prac[t+k]).length,pct=Math.round(count/TOP.length*100);return `<section class="level-track"><div class="level-track-head"><b>${l}</b><strong>${pct}%</strong></div><div class="bar"><i style="width:${pct}%"></i></div><small>${count} de ${TOP.length} temas concluídos</small></section>`}).join('')}</div><div class="chips"><button data-k="auto" class="${U.auto?'on':''}">Avançar de nível automaticamente: ${U.auto?'sim':'não'}</button></div><div class="grid">${TOP.map(([t,n,d],i)=>`<div class="tile" style="--d:hsl(${i*55+10} 40% 62%)"><span class="ti">${TI[t]}</span><h3>${n}</h3><span class="mut">${d}</span><div class="lv">${Object.entries(LV).map(([k,l])=>`<button data-t="${t}" data-l="${k}" class="${U.prac[t+k]?'ok':''}">${U.prac[t+k]?'✓ ':''}${l}</button>`).join('')}</div><small class="mut">${Object.entries(LV).filter(([k])=>U.prac[t+k]).length} de 3 níveis concluídos</small></div>`).join('')}</div><p class="mut">Seu nível atual: <b>${LV[U.level]}</b>. Cada barra considera os cinco temas daquele nível.</p>`};r.onclick=e=>{const k=e.target.closest('[data-k]'),b=e.target.closest('[data-t]');if(k){U.auto=!U.auto;save();draw()}if(b)startPrac(b.dataset.t,b.dataset.l)};draw()},
estudo(r){const st={m:'acorde',r:0,q:'M',i:0,d:0};let cur=[];page(r,st,()=>{const rt=+st.r,[lo,hi]=KR();let ns,tt,ex,rp=rt,ex2='';
if(st.m=='acorde'){const q=Q[st.q];ns=q.s.map(x=>48+rt+x);tt=cf(rt,st.q);ex=`${q.n} · fórmula ${q.f}. ${q.d}`;ex2=qualPads(st.q,'q')}
else if(st.m=='inv'){const k=['M','m','7'].includes(String(st.q))?String(st.q):'M',n=Q[k].s.length,i=Math.min(+st.i,n-1);ns=inv(rt,k,i);tt=cf(rt,k)+(i?'/'+N[ns[0]%12]:'');ex=i?`${i}ª inversão: o grave agora é ${P[ns[0]%12]}.`:'Posição fundamental: a nota de base fica no grave.';ex2=C('q',[['M','Maior'],['m','Menor'],['7','Sétima']],k)+C('i',[...Array(n).keys()].map(x=>[x,x?x+'ª inversão':'Fundamental']),i)}
else if(st.m=='esc'){ns=[0,2,4,5,7,9,11,12].map(x=>48+rt+x);tt=N[rt]+' maior';ex='Fórmula: '+FM}
else{const d=+st.d,c=deg(rt,d);rp=c.r;ns=Q[c.q].s.map(x=>48+c.r+x);tt=cf(c.r,c.q);ex=`Grau ${RN[d]} do campo harmônico de ${N[rt]}.`;ex2=C('d',RN.map((x,i)=>[i,x+' '+dn(rt,i)]),d)}
cur=ns;const h=hl(ns,rp),dim=st.m=='esc'?`<p>${sn(rt)}</p>`:`<p><b>${ns.map(m=>P[m%12]).join(' – ')}</b></p>`;
r.innerHTML=head('Estudo livre','Aperte os pads: cada nota tem seu ícone e o som sai na hora.','🔎')+C('m',[['acorde','🎼 Acordes'],['inv','🔄 Inversões'],['esc','📈 Escalas'],['campo','🧭 Campo harmônico']],st.m)+'<h3 class="sub">Nota de base</h3>'+rootPads(rt,'r')+(st.m=='acorde'?'<h3 class="sub">Tipo de acorde</h3>':'')+ex2+kbHTML+`<div class="panel row"><div class="big">${tt}</div><div>${dim}<span class="mut">${ex}</span></div></div><div class="row"><button class="btn pri" id="a1">▶ Ouvir</button><button class="btn" id="a2">Arpejado</button></div>`;
$('#a1').onclick=()=>play(ns,st.m=='esc');$('#a2').onclick=()=>play(ns,1);piano($('#kb'),{lo,hi,hl:h,lab:m=>h[m]?P[m%12]:''})},false,k=>{if(['r','q','i','d'].includes(k))play(cur,st.m=='esc')})},
teclado(r){let lab='p',sel=[];const[lo,hi]=KB[U.kb],O={p:'Solfejo',c:'Cifra',n:'Ocultos'};
const pn=()=>{if(!sel.length)return'Clique nas teclas para escolher as notas do acorde.';const s=[...sel].sort((a,b)=>a-b),d=detect(s);return`<b>${s.map(m=>P[m%12]).join(' – ')}</b><br>${d?`Isso é <b>${d.txt}</b> <span class="cifbadge">${d.cif}</span>`:sel.length<3?'Escolha pelo menos 3 notas para formar um acorde.':'Essas notas ainda não formam um acorde conhecido.'}`};
const kb=()=>{const h={};sel.forEach(m=>h[m]='s');piano($('#kb'),{lo,hi,hl:h,min:30,lab:m=>lab=='n'?'':(h[m]||lab!='n')?(lab=='p'?P:N)[m%12]:'',on:m=>{sel=sel.includes(m)?sel.filter(x=>x!=m):[...sel,m];kb();$('#sp').innerHTML=pn()}})};
const draw=()=>{r.innerHTML=head('Meu teclado',`Seu teclado de ${U.kb} teclas. Escolha as notas e toque todas juntas.`,'🎹')+`<div class="panel row"><button id="pd" class="${ped?'on':''}">🦶 Sustain: ${ped?'ligado':'desligado'}</button><span>Transpose</span><button id="t1">−</button><b>${TR>0?'+':''}${TR}</b><button id="t2">+</button><button id="lb">Nomes: ${O[lab]}</button></div>`+kbHTML+`<div id="micKeyboard"></div><div class="panel"><div id="sp">${pn()}</div><div class="row" style="margin-top:12px"><button class="btn pri" id="pl">▶ Tocar acorde</button><button class="btn" id="ar">Arpejo</button><button id="cl">Limpar</button></div></div><div class="grid"><div class="panel"><h3>Sustain</h3><p>Com ele ligado, as notas continuam soando depois de soltar a tecla.${U.pedal?'':' Seu teclado não tem pedal, então aqui é só para conhecer.'}</p></div><div class="panel"><h3>Transpose</h3><p>Muda o tom do som sem mudar os dedos. Com +2, tocar Dó soa Ré.${U.trans?'':' Seu teclado não tem transpose.'}</p></div></div>`;kb();mountMicUI($('#micKeyboard'),note=>{const n=note.name;$('#sp').innerHTML=`<b>Nota captada: ${n}${note.octave}</b><br>Frequência: ${note.hz.toFixed(1)} Hz`;});
$('#pl').onclick=()=>sel.length&&play([...sel].sort((a,b)=>a-b));$('#ar').onclick=()=>sel.length&&play([...sel].sort((a,b)=>a-b),1);$('#cl').onclick=()=>{sel=[];kb();$('#sp').innerHTML=pn()};
$('#pd').onclick=()=>{ped=!ped;draw()};$('#t1').onclick=()=>{TR=Math.max(-12,TR-1);draw()};$('#t2').onclick=()=>{TR=Math.min(12,TR+1);draw()};$('#lb').onclick=()=>{lab=lab=='p'?'c':lab=='c'?'n':'p';draw()}};draw()},
repertorio(r){const BI=[
{id:'ateque',t:'Até Que o Senhor Venha',tom:'C',n:'Iniciante · cifras em Dó',data:`[Verso]
C/A  C
C/A  C
C/A  C
C/A  C

[Pré-refrão]
F2  G  Am  C
F2  G  Am  C

[Refrão]
F2  G  Am  C
F2  G  Am  C
F2  G  Am  C

[Ponte]
Am  G  F2  Dm
Am  G  F2  Dm

[Final]
F2  G  Am  C`},
{id:'quando',t:'Quando Ele Vem',tom:'C',n:'Iniciante · cifras em Dó',data:`[Verso]
F  C
F  C
F  C
F  C

[Parte B]
F  C  G
F  C  G

[Refrão]
F  C
F  C
F  C
F  C

[Final]
F  C  G  F`},
{id:'quao',t:'Quão Grande é o Meu Deus',tom:'G',n:'Iniciante · cifras em Sol',data:`[Refrão]
G  Em  C  D  G

[Verso]
G  Em  C  D
G  Em  C  D

[Parte B]
G  Em  C  D
G  Em  C  D

[Final]
G  Em  C  D  G`},
{id:'tues',t:'Tu És',tom:'D',n:'Iniciante · adaptação simplificada do PDF avançado',data:`[Primeira parte]
Bm  A  G
Bm  A  G

[Pré-refrão]
Em  D  G  D
Em  D  G  A

[Refrão]
D  G  Em
G  A

[Segunda parte]
D  G  A
Bm  G
Bm  G  A`},
{id:'ousado',t:'Ousado Amor',tom:'A',n:'Iniciante · cifras principais em Lá',data:`[Verso]
F#m  E  D  F#m
E  D  F#m
E  D

[Refrão]
F#m  E  D  A
F#m  E  D  A
F#m  E  D  A
F#m  E  D  A

[Parte B]
F#m  E  D  F#m
E  D  F#m
E  D

[Final]
F#m  E  D  A`}
];
const DEMO={id:'demo',t:'Exemplo: progressão em Dó',tom:'C',n:'Veja como funciona: abra, aperte Tocar e mude o tom.'},DT='[Intro]\nC  G  Am  F\n\n[Refrão]\nC       G\nAm      F\nC       G\nF   G   C';
const all=()=>[...BI,DEMO,...U.custom],txt=s=>U.cif[s.id]??(s.data|| (s.id=='demo'?DT:''));let st={tr:0,bpm:80,beats:4,arp:false,metro:false,play:false};
function list(){songStop();r.innerHTML=head('Músicas e cifras','Cole a cifra de cada música. Depois o teclado toca ela para você, no tom que quiser.','🎶')+`<div class="panel"><b>➕ Nova música</b><div class="row" style="margin-top:8px"><input type="text" id="nt" placeholder="Nome da música" style="flex:1;min-width:200px"><button class="btn pri" id="na">Adicionar</button></div></div><div class="grid">${all().map(s=>`<button class="tile song2" data-s="${s.id}" style="--d:${PAL.repertorio[U.rep[s.id]?1:2]}"><span class="ti">${U.rep[s.id]?'✅':'🎵'}</span><h3>${esc(s.t)}</h3><span class="pill song-level">Iniciante</span><span class="mut">${[s.tom?'Tom '+s.tom:'',txt(s)?'Cifra pronta':'Sem cifra ainda'].filter(Boolean).join(' · ')}</span><small class="mut">${esc(s.n||'Cifra para praticar no teclado virtual')}</small></button>`).join('')}</div><p class="mut">As músicas com cifra pronta foram transcritas dos PDFs enviados. Tu És foi incluída em adaptação simplificada porque o PDF original está identificado como cifra avançada. A introdução de notas individuais de Ousado Amor ainda precisa de uma sequência melódica própria; nesta versão, a reprodução cobre os acordes.</p>`;
r.onclick=e=>{const b=e.target.closest('[data-s]');if(b){st.tr=0;song(b.dataset.s)}if(e.target.id=='na'){const t=$('#nt').value.trim();if(!t)return;const s={id:'c'+Date.now(),t};U.custom.push(s);save();edit(s.id)}}}
function edit(id){songStop();const s=all().find(x=>x.id==id),cu=U.custom.some(x=>x.id==id);r.innerHTML=head(esc(s.t),'Cole a cifra: acordes em uma linha e a letra na linha de baixo. Ex.: C G/B Am7 F','✍️')+`<textarea id="tx" rows="14" style="font-family:ui-monospace,monospace;white-space:pre" placeholder="[Intro]&#10;C  G  Am  F&#10;&#10;C        G&#10;Letra da música">${esc(txt(s))}</textarea><div class="row" style="margin-top:12px"><button class="btn pri" id="sv">Salvar cifra</button><button id="bk">Cancelar</button>${cu?'<button id="rm">Excluir música</button>':''}</div>`;
$('#sv').onclick=()=>{U.cif[id]=$('#tx').value;save();song(id)};$('#bk').onclick=()=>song(id);if(cu)$('#rm').onclick=()=>{if(confirm('Excluir esta música?')){U.custom=U.custom.filter(x=>x.id!=id);save();list()}};r.onclick=null}
function song(id){songStop();st.play=false;const s=all().find(x=>x.id==id),t=txt(s),{html,chords}=renderSong(t,st.tr),[lo,hi]=KB[U.kb];
const first=chords[0]?`${fmt(chords[0],0)} → ${fmt(chords[0],st.tr)}`:'';
r.innerHTML=`<button id="bk">← Músicas</button>`+head(esc(s.t),[s.tom?'Tom original '+s.tom:'',s.n||''].filter(Boolean).join(' · '),'🎶')+(chords.length?`<div class="panel"><div class="row"><b>Tom</b><button id="t1">−</button><b>${st.tr>0?'+':''}${st.tr}</b><button id="t2">+</button><span class="mut">${st.tr?'Primeiro acorde: '+first:'Tom original'}</span></div><div class="row" style="margin-top:10px"><b>Velocidade</b><input id="bp" type="range" min="40" max="160" value="${st.bpm}"><span id="bv">${st.bpm} BPM</span></div><div class="row" style="margin-top:10px"><b>Batidas por acorde</b>${[1,2,4].map(x=>`<button data-bt="${x}" class="${st.beats==x?'on btn pri':''}">${x}</button>`).join('')}<button id="ar" class="${st.arp?'on btn pri':''}">Arpejo ${st.arp?'sim':'não'}</button><button id="me2" class="${st.metro?'on btn pri':''}">Metrônomo ${st.metro?'sim':'não'}</button></div><div class="row" style="margin-top:14px"><button class="btn pri big2" id="pl">▶ Tocar música</button><button id="stp">■ Parar</button></div></div><div class="panel"><div class="row"><div class="big" id="now">♪</div><span class="mut">Acorde atual</span></div></div>${kbHTML}`:'')+`<div class="panel cifra">${t.trim()?`<pre>${html}</pre>`:'<p class="mut">Esta música ainda não tem cifra.</p>'}</div><div class="row"><button class="btn pri" id="ed">${t.trim()?'✍️ Editar cifra':'➕ Adicionar cifra'}</button><button id="fm" class="${U.rep[id]?'on btn pri':''}">${U.rep[id]?'Já toco esta':'Marcar como firme'}</button></div>`;
const show=(ns,nm,rp)=>{const h={};ns.forEach(m=>h[m]=m%12==rp?'r':'n');const d=$('#now');if(d)d.textContent=nm;if($('#kb'))piano($('#kb'),{lo,hi,hl:h,min:30,lab:m=>h[m]?P[m%12]:''})};if(chords.length)show([],'♪');
const rd=()=>song(id);$('#bk').onclick=list;$('#ed').onclick=()=>edit(id);$('#fm').onclick=()=>{U.rep[id]=!U.rep[id];save();rd()};
if(chords.length){$('#t1').onclick=()=>{st.tr=Math.max(-11,st.tr-1);rd()};$('#t2').onclick=()=>{st.tr=Math.min(11,st.tr+1);rd()};$('#bp').oninput=e=>{st.bpm=+e.target.value;$('#bv').textContent=st.bpm+' BPM'};$('#ar').onclick=()=>{st.arp=!st.arp;rd()};$('#me2').onclick=()=>{st.metro=!st.metro;rd()};document.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{st.beats=+b.dataset.bt;rd()});
const clr=()=>document.querySelectorAll('.ch.cur').forEach(x=>x.classList.remove('cur'));
$('#pl').onclick=()=>songPlay(chords,{bpm:st.bpm,beats:st.beats,tr:st.tr,arp:st.arp,metro:st.metro,step:(i,v)=>{clr();const b=document.querySelector(`[data-ci="${i}"]`);if(b){b.classList.add('cur');b.scrollIntoView({block:'nearest',behavior:'smooth'})}show(v.up,v.name,(chords[i].r+st.tr+120)%12)},end:()=>{clr();show([],'♪')}});
$('#stp').onclick=()=>{songStop();clr();show([],'♪')};
r.onclick=e=>{const b=e.target.closest('[data-ci]');if(b){songStop();const c=chords[+b.dataset.ci],v=voice(c,st.tr,61);play(v.all);show(v.up,v.name,(c.r+st.tr+120)%12)}}}else r.onclick=null}
list()},
duvidas(r){const draw=()=>{r.innerHTML=head('Caderno de dúvidas','Anote o que não entendeu para perguntar ao professor depois.','📝')+`<div class="panel"><select id="ta" aria-label="Assunto"><option value="">Geral</option>${L.map((l,i)=>`<option value="${l.t}">${i+1}. ${l.t}</option>`).join('')}</select><textarea id="tx" rows="3" placeholder="Qual é a sua dúvida?" style="margin:10px 0"></textarea><button class="btn pri" id="sv">Salvar dúvida</button></div>`+(U.duv.length?U.duv.map((d,i)=>`<div class="song"><b>${d.a||'Geral'}</b><span>${d.t.replace(/</g,'&lt;')}</span><span class="mut">${d.w}</span><span><button data-x="${i}">Apagar</button></span></div>`).join(''):'<p class="mut">Nenhuma dúvida anotada ainda.</p>');
$('#sv').onclick=()=>{const t=$('#tx').value.trim();if(!t)return;U.duv.unshift({a:$('#ta').value,t,w:new Date().toLocaleDateString('pt-BR')});save();draw()}};r.onclick=e=>{const x=e.target.closest('[data-x]');if(x){U.duv.splice(+x.dataset.x,1);save();draw()}};draw()},
perfil(r){const AV=['🎹','🎵','🎼','🎸','🥁','🎤','🌟','🦋'],draw=()=>{const rk=rank(U.pts),miss=U.mistakes||[],counts=TOP.map(([t,n])=>({t,n,c:miss.filter(x=>x.topic===t).length})),weak=[...counts].sort((a,b)=>b.c-a.c)[0];hdr();r.innerHTML=head('Seu perfil','','🙂')+`<div class="panel row">${avH().replace('class="av"','class="av" style="width:84px;height:84px;font-size:44px"')}<div style="flex:1;min-width:200px"><input type="text" id="nm" value="${U.name.replace(/"/g,'&quot;')}" placeholder="Seu nome" aria-label="Nome"><div class="row" style="margin-top:8px"><label class="btn">Carregar foto<input type="file" id="ph" accept="image/*" hidden></label>${U.photo?'<button id="rp">Remover foto</button>':''}</div></div></div><p class="mut">Ou escolha um avatar:</p>${C('av',AV.map(a=>[a,a]),U.photo?'':U.av)}<div class="panel"><b>${rk.n}</b> · ⭐ ${U.pts} pontos<div class="row"><div class="bar"><i style="width:${rk.pct}%"></i></div><span class="mut">${rk.nx?rk.nx[0]-U.pts+' pts para '+rk.nx[1]:'nível máximo'}</span></div><p class="mut">${Object.keys(U.les).length} lições e ${Object.keys(U.prac).length} treinos concluídos. Cada acerto vale 10 pontos (5 na revisão) e a primeira conclusão dá 20.</p></div><details class="settings-box"><summary>⚙️ Configurações do aluno <span>Editar nível e características do teclado</span></summary><div class="settings-inner"><h3>Seu nível de experiência</h3>${C('level',Object.entries(LV),U.level)}<h3>Seu teclado</h3>${C('kb',Object.keys(KB).map(k=>[k,k+' teclas']),U.kb)}<h3>Recursos do instrumento</h3>${C('pedal',[[true,'Tenho pedal de sustain'],[false,'Sem pedal']],U.pedal)}${C('trans',[[true,'Tenho transpose'],[false,'Sem transpose']],U.trans)}</div></details><div class="panel"><h3>Seu desempenho</h3><p class="mut">${Object.keys(U.les).length} lições e ${Object.keys(U.prac).length} treinos concluídos.</p><div class="bar"><i style="width:${Math.round(Object.keys(U.les).length/L.length*100)}%"></i></div><small class="mut">${Math.round(Object.keys(U.les).length/L.length*100)}% da trilha de lições</small></div><div class="panel review-panel"><h3>Onde vale revisar</h3><p class="mut">As questões erradas aparecem aqui para orientar os próximos treinos.</p>${counts.map(x=>`<div class="review-row"><span>${TI[x.t]} ${x.n}</span><div class="bar"><i style="width:${miss.length?x.c/Math.max(...counts.map(y=>y.c),1)*100:0}%"></i></div><b>${x.c}</b></div>`).join('')}<button class="btn pri" data-rev="${weak.c?weak.t:'notas'}">${weak.c?'Treinar '+weak.n:'Começar treino de notas'}</button></div><button id="rs">Apagar meus dados</button>`;
$('#nm').oninput=e=>{U.name=e.target.value;save();hdr()};$('#ph').onchange=e=>e.target.files[0]&&photo(e.target.files[0]);const rp=$('#rp');if(rp)rp.onclick=()=>{U.photo='';save();draw()};$('#rs').onclick=()=>{if(confirm('Apagar todo o seu progresso?')){try{localStorage.removeItem('tecladoo')}catch{}location.reload()}}};
let priorLevel=U.level;page(r,U,draw,true,k=>{if(k==='level'){const chosen=U.level;if(!confirm(`Tem certeza de que deseja mudar seu nível para ${LV[chosen]}? Isso altera a trilha recomendada, mas não apaga seu progresso.`)){U.level=priorLevel}else{priorLevel=chosen}save();draw()}});const o=r.onclick;r.onclick=e=>{const rev=e.target.closest('[data-rev]');if(rev){startPrac(rev.dataset.rev,U.level);return}const b=e.target.closest('[data-k=av]');if(b)U.photo='';o(e)}}};
function photo(f){const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;const s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,160,160);U.photo=c.toDataURL('image/jpeg',.8);save();go()};im.src=rd.result};rd.readAsDataURL(f)}
// ---------- boas-vindas ----------
function onboard(){document.body.classList.add('ob');setPal(PAL.inicio);const m=$('#m'),ob={s:0,name:U.name,level:'',kb:61,pedal:false,trans:false};
const say=(t,b)=>`<div class="stepwrap"><div class="scat"><div class="bubble">${t}</div><img class="float" src="gato.png" alt=""></div><div>${b}</div></div>`;
const kbi=k=>`<span class="mini" style="width:${Math.round(40+k*1.1)}px"></span>`;
const hint={25:'Mini',37:'Compacto',49:'Médio',61:'O mais comum',76:'Grande',88:'Piano completo'};
const S=[()=>`<section class="welcome"><div class="wtxt"><span class="pill">🎹 Aulas de teclado do zero</span><h1>Bem-vindo ao Tecladô</h1><p>Aprenda teclado do primeiro toque ao louvor, no seu ritmo. Seu professor é um gato de moletom com muito sono, mas muito bom de música.</p><div class="feat"><div><span>🗺️</span><b>Trilha de lições</b><small>Do zero, passo a passo</small></div><div><span>🎹</span><b>Teclado com som</b><small>Escolha as notas e ouça</small></div><div><span>🎯</span><b>Treino que corrige</b><small>Erre, veja e refaça</small></div></div><button class="btn pri big2" id="nx">Entrar na sala →</button></div><div class="wcat"><img class="float" src="gato.png" alt="Tecladô, o gato professor"><span class="orb o1">♪</span><span class="orb o2">♫</span><span class="orb o3">♩</span><span class="orb o4">♬</span></div></section>`,
()=>say('Prazer! Eu sou o Tecladô. Como posso chamar você?','<h1>Qual é o seu nome?</h1><input type="text" id="nm" placeholder="Seu nome" value="'+ob.name.replace(/"/g,'&quot;')+'" maxlength="30">'),
()=>say('Vou preparar a trilha certa para você. Sem pressa.','<h1>Qual é o seu nível?</h1><div class="opts">'+[['ini','🌱','Iniciante','Nunca toquei ou conheço pouco. Começo do zero.'],['ama','🌿','Amador','Sei as notas e alguns acordes.'],['pro','🌳','Profissional','Toco bem e quero me aprimorar.']].map(([v,i,t,d])=>`<button class="opt2 ${ob.level==v?'on':''}" data-k="level" data-v="${v}"><span>${i}</span><b>${t}</b><small>${d}</small></button>`).join('')+'</div>'),
()=>say('Cada teclado é de um tamanho. Escolha o seu para eu ajustar o teclado virtual.','<h1>Qual o tamanho do seu teclado?</h1><div class="opts k">'+Object.keys(KB).map(k=>`<button class="opt2 ${ob.kb==k?'on':''}" data-k="kb" data-v="${k}">${kbi(+k)}<b>${k} teclas</b><small>${hint[k]}</small></button>`).join('')+'</div><p class="mut">Não sabe? Escolha 61, o mais comum.</p>'),
()=>say('Quase lá! Só preciso saber o que o seu teclado tem.','<h1>Seu teclado tem estas funções?</h1><div class="opts"><div class="opt2 st"><span>🦶</span><b>Sustain</b><small>Pedal que segura o som depois de soltar a tecla.</small><div class="chips">'+[[true,'Tenho'],[false,'Não tenho / não sei']].map(([v,l])=>`<button data-k="pedal" data-v="${v}" class="${ob.pedal===v?'on':''}">${l}</button>`).join('')+'</div></div><div class="opt2 st"><span>🎚️</span><b>Transpose</b><small>Botão que muda o tom do som sem mudar os dedos.</small><div class="chips">'+[[true,'Tenho'],[false,'Não tenho / não sei']].map(([v,l])=>`<button data-k="trans" data-v="${v}" class="${ob.trans===v?'on':''}">${l}</button>`).join('')+'</div></div></div><p class="mut">Se não souber, tudo bem: a primeira lição explica essas funções.</p>')];
const draw=()=>{m.innerHTML=S[ob.s]()+(ob.s?`<div class="row nav2"><button id="bk">← Voltar</button><div class="dots">${[1,2,3,4].map(i=>`<i class="${i<=ob.s?'on':''}"></i>`).join('')}</div><button class="btn pri big2" id="nx" ${ob.s==2&&!ob.level?'disabled':''}>${ob.s==4?'Começar!':'Continuar'}</button></div>`:'');const nm=$('#nm');if(nm){nm.oninput=e=>ob.name=e.target.value;nm.focus()}
$('#nx').onclick=()=>{if(ob.s<4){ob.s++;draw()}else{Object.assign(U,{name:ob.name.trim(),level:ob.level,kb:ob.kb,pedal:ob.pedal,trans:ob.trans});save();confetti(60);document.body.classList.remove('ob');nav('trilha')}};const b=$('#bk');if(b)b.onclick=()=>{ob.s--;draw()}};
page(m,ob,draw,true)}
function go(){songStop();if(typeof stopMic==='function')stopMic();clearInterval(mt);mt=null;TR=0;ped=false;if(!U.level)return onboard();document.body.classList.remove('ob');let id=location.hash.slice(1);if(!PG[id])id='inicio';setPal(PAL[id]);
$('#nav').innerHTML=NAV.map(([k,l,ic])=>`<a href="#${k}" class="${k==id?'on':''}" style="--d:${PAL[k][1]}"><span>${ic}</span>${l}</a>`).join('');hdr();const m=$('#m');m.onclick=null;m.innerHTML='';PG[id](m);if(['trilha','estudo','treino'].includes(id))m.insertAdjacentHTML('beforeend','<a class="ask" href="#duvidas">📝 Anotar uma dúvida</a>');scrollTo(0,0)}
const th=matchMedia('(prefers-color-scheme: dark)'),ap=()=>document.documentElement.dataset.theme=th.matches?'dark':'light';ap();th.onchange=ap;
addEventListener('hashchange',go);go();
