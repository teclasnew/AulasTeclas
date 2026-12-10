# Tecladô

Aulas de teclado do zero: boas-vindas com o gato professor, trilha de lições, treinos por tema e nível, teclado virtual com som, cifras que tocam e perfil com pontos.

## Arquivos (todos na raiz, sem pastas)
index.html, style.css, base.js, dados.js, musica.js, app.js, logo.png, gato.png, gato-1.gif, gato-2.gif, gato-3.gif

## Publicar no GitHub Pages
1. Envie todos os arquivos para a raiz do repositório.
2. Em Settings > Pages, escolha "Deploy from a branch", branch main e pasta / (root).
3. O site abre em https://SEU-USUARIO.github.io/NOME-DO-REPO/

O progresso, as cifras e as dúvidas ficam salvos no navegador de cada pessoa.

## Reconhecimento de notas pelo microfone
- `pitch.js` — detector puro (sem DOM): método McLeod/NSDF, portão de volume, piso de ruído adaptativo, estabilidade de 3 quadros, tolerância de ±42 cents, checagem de harmônicos e trava contra repetição (só dispara de novo com um novo ataque da tecla).
- `mic.js` — liga o microfone (getUserMedia + Web Audio), roda os analisadores e mostra o painel (botão, estado, volume, última nota, afinação, mensagens). Tudo no navegador, nada vai para servidor.
- Acordes: a lista `ANALYZERS` em `mic.js` está pronta para receber um analisador de acordes separado, sem mexer no de notas.
- O microfone só funciona em https (GitHub Pages) ou localhost.

## Som do teclado
- `base.js` baixa amostras de piano acústico (Salamander, de tonejs.github.io) ao abrir o site. Enquanto não chegam, ou sem internet, toca um piano sintetizado.

## Músicas
- `musicas.js` — cifras prontas (transcritas dos PDFs) e introduções. Na cifra, `2` = sus2 (F2 = Fá Sol Dó) e `4` = sus4, como no material de extensões.
