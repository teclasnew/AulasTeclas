# Tecladô

Plataforma de estudo musical com trilha, treinos por nível, teclado virtual, repertório com cifras e reconhecimento monofônico de notas pelo microfone.

## Arquivos

- `index.html`, `style.css`: estrutura e interface.
- `base.js`, `dados.js`, `musica.js`, `app.js`: áudio do teclado, conteúdos, cifras e lógica do site.
- `mic.js`: captura local do microfone e detecção monofônica de frequência (YIN simplificado).
- `logo.png`, `gato.png`, `gato-1.gif`, `gato-2.gif`, `gato-3.gif`: identidade visual e personagem.

## Publicar no GitHub Pages

1. Envie todos os arquivos para a raiz do repositório, incluindo `mic.js`.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main` e pasta `/ (root)`.
3. O reconhecimento pelo microfone exige HTTPS (o GitHub Pages já fornece HTTPS) ou `localhost`, e permissão de microfone no navegador.

## Sobre o reconhecimento de notas

O áudio é processado no próprio navegador pela Web Audio API. O modo atual foi pensado para uma nota por vez; não reconhece acordes simultâneos. O resultado depende do microfone, do volume, do ruído ambiente e da qualidade do instrumento. Não há envio de áudio a servidores.

## Repertório importado dos PDFs

Foram incluídas cifras de "Até Que o Senhor Venha", "Quando Ele Vem", "Quão Grande é o Meu Deus" e "Ousado Amor". "Tu És" foi incluída como adaptação simplificada porque o PDF fornecido está identificado como cifra avançada. O PDF "Acordes com extensões" é material de referência de acordes, não uma música. A introdução melódica de "Ousado Amor" ainda não está programada como sequência de notas; a reprodução disponível cobre a progressão de acordes.

## Dados e progresso

O progresso, preferências, cifras personalizadas e erros recentes ficam salvos no navegador de cada aluno (`localStorage`).
