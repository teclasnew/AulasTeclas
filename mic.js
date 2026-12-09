'use strict';
// ---------- Tecladô · microfone ----------
// Liga o microfone (getUserMedia + Web Audio), passa o áudio pelos analisadores
// e avisa quem estiver ouvindo. Tudo roda no navegador, nada sai do aparelho.
//
// Arquitetura de analisadores: cada analisador recebe o mesmo bloco de áudio e
// pode gerar eventos. Hoje existe só o de nota única (PitchTracker, pitch.js).
// Um futuro analisador de acordes (ex.: cromagrama/NNLS sobre FFT) entra em
// ANALYZERS sem mexer no detector de notas, emitindo eventos {type:'chord'}.
const MIC=(()=>{
  const PREF_KEY='tecladoo_mic';
  let pref={sens:1};try{pref={...pref,...JSON.parse(localStorage.getItem(PREF_KEY))}}catch{}
  const st={state:'off',msg:'',hint:'',db:-140,gate:-50,last:null,live:null,cents:0};
  let stream=null,src=null,an=null,buf=null,raf=0,supUntil=0,wasSup=false,quietFor=0,noisyFor=0;
  const note=new Set(),pageNote=new Set(),ui=new Set();let handler=null;
  const tracker=new PitchTracker();tracker.setSensitivity(pref.sens);
  const ANALYZERS=[{type:'note',process:(x,sr)=>tracker.process(x,sr)}];
  const supported=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(window.AudioContext||window.webkitAudioContext));
  const tell=()=>ui.forEach(f=>{try{f(st)}catch{}});
  const set=(state,msg='')=>{st.state=state;st.msg=msg;tell();document.body.classList.toggle('mic-on',state=='on')};
  const label=m=>`${P[m%12]}${Math.floor(m/12)-1}`;

  async function start(){
    if(st.state=='on'||st.state=='asking')return;
    if(!supported())return set('error','Este navegador não permite usar o microfone. Use Chrome, Edge, Firefox ou Safari atualizados.');
    if(!window.isSecureContext)return set('error','O microfone só funciona com o site aberto em https (como no GitHub Pages) ou em localhost.');
    set('asking','Permita o uso do microfone na janela do navegador.');
    try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
    catch(e){stream=null;const n=e&&e.name;
      return set('error',n=='NotAllowedError'||n=='SecurityError'?'Você bloqueou o microfone. Clique no cadeado ao lado do endereço do site, permita o microfone e tente de novo.':
        n=='NotFoundError'||n=='OverconstrainedError'?'Nenhum microfone encontrado. Conecte um microfone ou use o do notebook/celular.':
        n=='NotReadableError'?'O microfone está ocupado por outro programa (chamada de vídeo, gravador). Feche-o e tente de novo.':'Não foi possível abrir o microfone.')}
    const c=ctx();src=c.createMediaStreamSource(stream);an=c.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=0;src.connect(an);
    buf=new Float32Array(an.fftSize);tracker.reset();st.last=null;st.live=null;
    stream.getAudioTracks().forEach(t=>t.onended=()=>{stop();set('error','O microfone foi desconectado.')});
    set('on','');loop()}

  function stop(){cancelAnimationFrame(raf);raf=0;if(src)try{src.disconnect()}catch{}if(stream)stream.getTracks().forEach(t=>t.stop());stream=src=an=null;st.db=-140;st.live=null;set('off','')}

  function loop(){raf=requestAnimationFrame(loop);if(!an)return;an.getFloatTimeDomainData(buf);
    const now=performance.now(),sup=now<supUntil;
    if(sup){// o próprio site está tocando: não confunde o som do alto-falante com o aluno
      let s=0;for(let i=0;i<buf.length;i++)s+=buf[i]*buf[i];st.db=10*Math.log10(s/buf.length+1e-14);st.hint='Ouvindo o som do site… espere terminar.';wasSup=true;tell();return}
    if(wasSup){tracker.reset();wasSup=false}
    for(const a of ANALYZERS){const r=a.process(buf,an.context.sampleRate);if(a.type!='note')continue;
      st.db=r.db;st.gate=r.gate;st.live=r.state=='nota'||r.state=='confirmando'?r.midi:null;st.cents=r.cents;
      quietFor=r.state=='silencio'?quietFor+1:0;noisyFor=r.state=='ruido'||r.state=='instavel'?noisyFor+1:Math.max(0,noisyFor-2);
      st.hint=noisyFor>45?(r.state=='instavel'?'O som está desafinado ou instável. Segure a tecla e evite o pitch bend.':'Ouço ruído sem nota definida. Toque uma tecla de cada vez, com timbre de piano.'):
        quietFor>240?'Não estou ouvindo nada. Aumente o volume do teclado ou aproxime o aparelho.':'';
      if(r.ev){const ev={...r.ev,label:label(r.ev.midi)};st.last=ev;
        if(handler)try{handler(ev)}catch(e){console.error(e)}
        [...note,...pageNote].forEach(f=>{try{f(ev)}catch(e){console.error(e)}})}}
    tell()}

  // ---------- interface ----------
  const STX={off:'Desligado',asking:'Pedindo permissão…',on:'Ouvindo',error:'Sem acesso'};
  function panel(el,o={}){
    const c=!!o.compact;
    el.innerHTML=c?`<div class="micbar"><span class="mdot"></span><b class="mst"></b><span class="mmeter"><i></i><em></em></span><span class="mlast"></span><button class="mtg"></button></div><p class="mmsg"></p>`:
    `<div class="micp"><div class="mic-hd"><span class="mic-ic">🎙️</span><div><b>Reconhecimento pelo microfone</b><small class="row"><span class="mdot"></span><span class="mst"></span></small></div><button class="mtg"></button></div>
    <div class="mic-grid"><div class="mic-now"><span class="mbig">—</span><small class="msub">Última nota reconhecida</small><div class="tuner"><i></i></div><small class="mtune"></small></div>
    <div class="mic-side"><label>Volume captado</label><span class="mmeter big"><i></i><em></em></span><small class="mut">A marca indica o mínimo para contar como nota.</small>
    <label>Sensibilidade</label><div class="seg">${['Baixa','Média','Alta'].map((l,i)=>`<button data-sens="${i}" class="${pref.sens==i?'on':''}">${l}</button>`).join('')}</div>
    <small class="mut">Ambiente barulhento: Baixa. Teclado longe ou baixinho: Alta.</small></div></div><p class="mmsg"></p>
    <details class="mhelp"><summary>Como usar e limites</summary><ul><li>Coloque o celular ou notebook perto da caixa de som do teclado e use o timbre de piano.</li><li>Toque <b>uma tecla de cada vez</b>. Acordes ainda não são reconhecidos pelo microfone: nesses exercícios, use o teclado da tela.</li><li>Evite pitch bend, vibrato, efeitos de eco e música tocando ao fundo.</li><li>Notas muito graves (abaixo do Lá 1, só em teclados de 76/88 teclas) não são confiáveis pelo microfone.</li><li>Fone de ouvido ajuda: o site para de escutar enquanto ele mesmo toca algum som.</li></ul></details></div>`;
    const q=s=>el.querySelector(s);
    q('.mtg').onclick=()=>st.state=='on'?stop():start();
    el.querySelectorAll('[data-sens]').forEach(b=>b.onclick=()=>{pref.sens=+b.dataset.sens;tracker.setSensitivity(pref.sens);try{localStorage.setItem(PREF_KEY,JSON.stringify(pref))}catch{}el.querySelectorAll('[data-sens]').forEach(x=>x.classList.toggle('on',x==b))});
    let lastShown=null,flash=0;
    const upd=s=>{if(!el.isConnected){ui.delete(upd);return}
      el.dataset.state=s.state;q('.mst').textContent=STX[s.state];
      const t=q('.mtg');t.textContent=s.state=='on'?'Desligar':s.state=='asking'?'Aguarde…':(c?'🎙️ Usar microfone':'Ativar microfone');t.disabled=s.state=='asking';t.className='mtg btn'+(s.state=='on'?'':' pri');
      const pct=v=>Math.max(0,Math.min(100,(v+80)/70*100));q('.mmeter i').style.width=(s.state=='on'?pct(s.db):0)+'%';q('.mmeter em').style.left=pct(s.gate)+'%';
      const m=q('.mmsg');m.textContent=s.state=='error'||s.state=='asking'?s.msg:s.state=='on'?(s.hint||(c?'':'Toque uma tecla no seu teclado.')):'';m.className='mmsg'+(s.state=='error'?' err':'');
      if(c){const l=q('.mlast');if(s.last&&s.last!==lastShown){lastShown=s.last;l.textContent=`${s.last.name} · ${s.last.label.replace(/\D+/,'')}ª oitava`;l.classList.remove('pop');void l.offsetWidth;l.classList.add('pop')}else if(!s.last)l.textContent=''}
      else{const b=q('.mbig');if(s.last&&s.last!==lastShown){lastShown=s.last;b.innerHTML=`${s.last.name}<sub>${s.last.label.replace(/\D+/,'')}</sub>`;q('.msub').textContent=`${s.last.cif}${s.last.oct} · ${s.last.f.toFixed(1)} Hz`;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
        const live=s.state=='on'&&s.live!=null;q('.tuner i').style.left=(live?50+s.cents:50)+'%';q('.tuner').classList.toggle('live',live);q('.mtune').textContent=live?(Math.abs(s.cents)<=12?'Afinado':s.cents>0?`${s.cents} cents acima`:`${-s.cents} cents abaixo`):''}};
    ui.add(upd);upd(st)}

  return{start,stop,panel,supported,label,
    get on(){return st.state=='on'},get state(){return st},
    suppress(sec){supUntil=Math.max(supUntil,performance.now()+sec*1000)},
    setHandler(f){handler=f},// um único ouvinte para o exercício aberto
    onNote(f,page){(page?pageNote:note).add(f);return()=>{note.delete(f);pageNote.delete(f)}},
    clearPage(){pageNote.clear();handler=null}};
})();
