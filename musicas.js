'use strict';
// ---------- músicas com cifra pronta (transcritas dos PDFs do professor) ----------
// Introduções: cada grupo é [baixo da mão esquerda (MIDI) ou null, [notas da mão direita (MIDI)]].
const SONGS=[
{
"id": "ateque",
"t": "Até que o Senhor Venha",
"tom": "C",
"n": "Acordes com baixo (C/A) e F2.",
"cif": "C/A                C\nOh, se você rasgar o céu\n                   C/A      C\nApenas mais uma vez\nC/A                   C\nOh, se você descer e fizer\n                         C/A      C\nTeus grandes feitos de novo\n\n             F2\nComo nos tempos passados\n             G                    Am        C\nMostra teu braço forte oh, grande rei!\n             F2\nMostra a essa geração\n         G           Am       C\nTeus prodígios e sinais\n\n                F2               G\nVem mais uma vez e faz tudo novo\n                 Am          C\nVem mais uma vez e agita todo o meu ser\n          F2                           G\nFaz a eternidade se alinhar com o natural\n    Am                          C\nE da terra, nós que somos pó clamamos\n          F2                       G\nAviva-nos, aviva-nos, aviva-nos senhor\n\nAm\nFere o meu coração\n            G\nCom uma ferida de fome por ti\n  F2\nFere o meu coração\n           Dm\nCom uma ferida de sede por ti\n  Am                    G\nEnsina-me a clamar e a suplicar\n                    F2     Dm\nAté que o senhor venha\n\n                     F2\nAté que o senhor venha\n          G\nEu vou clamar\n                    Am\nAté que o senhor venha\n                 C\nEu não vou descansar\n                     F2\nAté que o senhor venha\n                        G\nEu vou gastar a minha vida\n                 Am\nDiante do teu altar, Deus!\n              C\nDiante do teu altar!"
},
{
"id": "ousado",
"t": "Ousado Amor",
"tom": "A",
"n": "Com introdução para as duas mãos.",
"cif": "F#m           E\nAntes de eu falar\n               D           F#m\nTu cantavas sobre mim\n              E                D      F#m\nTu tens sido tão, tão bom pra mim\n             E\nAntes de eu respirar\n              D             F#m\nSopraste tua vida em mim\n               E            D\nTu tens sido tão, tão bom pra mim\n\n       F#m             E\nOh, impressionante, infinito\n    D                 A\nE ousado amor de Deus\n        F#m            E\nOh, que deixa as noventa e nove\n D           A\nSó pra me encontrar\n                F#m           E\nNão posso comprá-lo, nem merecê-lo\n        D          A\nMesmo assim se entregou\n       F#m              E\nOh, impressionante, infinito\n    D              A\nE ousado amor de Deus, yeah\n\nF#m         E\nInimigo eu fui\n                D           F#m\nMas teu amor lutou por mim\n            E               D         F#m\nTu tens sido tão, tão bom pra mim\n           E\nNão tinha valor\n\n           D               F#m\nMas tudo pagou por mim\n             E              D\nTu tens sido tão, tão bom pra mim\n\nF#m                E\nTraz luz para as sombras\n             D\nEscala montanhas\n           A\nPra me encontrar\nF#m           E\nDerruba muralhas\n              D\nDestrói as mentiras\n            A\nPra me encontrar"
},
{
"id": "quandoele",
"t": "Quando Ele Vem",
"tom": "C",
"n": "Com introdução na mão direita.",
"cif": " F                   C\nNosso amigo, Santo Espírito\n F                  C\nVenha aquecer os corações\n F                          C\nVem com cura e todo o Seu poder\n F                        C\nVem manifestar os Seus sinais\n\nF\nO que dizer?\n                        C   G\nO que fazer quando Ele vem aqui?\n F\nMais que ser bem-vindo\n                         C   G\nNós Te desejamos outra vez Aqui\n\nF                      C\nNosso amigo Santo Espírito\nF                      C\nEsperamos pelo Teu soprar\nF                          C\nCom Seu óleo venha nos ungir\nF                            C\nE com Seu fogo vem nos batizar\n\nF\nFaz de novo\n\nFaz de novo\n C            G\nO Teu povo clama a Ti\n          F\nMais uma vez"
},
{
"id": "quaogrande",
"t": "Quão Grande É o Meu Deus",
"tom": "G",
"n": "Quatro acordes: G, Em, C e D.",
"cif": "       G\nQuão grande é o meu Deus\n               Em\nCantarei quão grande é o meu Deus\n               C\nE todos hão de ver\n       D              G\nQuão grande é o meu Deus\n\n        G\nCom esplendor de um rei\n         Em\nEm majestade e luz\n                 C\nFaz a terra se alegrar\n                D\nFaz a terra se alegrar\n     G\nEle é a própria luz\n       Em\nE as trevas vão fugir\n                 C\nTremer com sua voz\n                  D\nTremer com sua voz\n\n     G\nPor gerações ele é\n     Em\nO tempo está em tuas mãos\n                C                D\nO começo e o fim, o começo e o fim\nG\nTrês se formam em um\nEm\nFilho, Espírito e Pai\n           C                 D\nCordeiro e leão, cordeiro e leão\n\n         G\nSobre todo nome é o seu\n        Em\nTu és digno do louvor\n        C          D             G\nEu cantarei quão grande é o meu Deus"
},
{
"id": "tues",
"t": "Tu És",
"tom": "D",
"n": "Com inversões (A/C#, D/F#).",
"cif": "[Intro] Bm7 A/C# G2\n\n[Primeira Parte]\n\nBm7            A/C#\n  Junto ao poço estava eu\nG2\nQuando um homem judeu\n    Bm7       A/C#     G2\nViu a sede que havia em mim\nBm7\n  Sem me ouvir\nA/C#         G2\nConheceu e me ofereceu\n     Bm7      A/C#     G2\nUma água que jorra sem fim\n\n[Pré-Refrão]\n\nEm                        D/F#\nDá-me de beber pois tenho sede\n                  G\nNão quero mais buscar em outras\n    D/F#\nFontes\nEm              D/F#\nNão precisarei aqui voltar\n                G\nPra minha sede saciar\n                     A\nUma vez que eu já ouvi teu falar\n\n[Refrão]\n\n  D                            G\nTu és, por quem a minh'alma esperou\n                   Em\nA fonte da vida que me encontrou\n\nÉs o Dom de Deus\n   G              A\nO Messias, o meu Salvador\n\n[Segunda Parte]\n\n D\nQuero beber do teu rio, Senhor\n G                         A\nSacia minha sede, lava o meu interior\n   Bm7                  G\nEu quero fluir em tuas águas\n   Bm7                 G\nEu quero beber da tua fonte\n                 A\nFonte de águas vivas"
}
];
const INTROS={
ousado:{txt:'(F#) A A A · (E) A G# G# G# · (D) G# F# F# E · (A) C# — (F#) B B B · (E) B A A G# · (D) G# F# F# E · (A) A',
g:[[42,[69,69,69]],[40,[69,68,68,68]],[38,[68,66,66,64]],[45,[61]],[42,[71,71,71]],[40,[71,69,69,68]],[38,[68,66,66,64]],[45,[57]]]},
quandoele:{txt:'C A C A C E E D',g:[[null,[72,69,72,69,72,76,76,74]]]}};
