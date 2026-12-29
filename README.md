# Prelúdio

Abre index.html no Edge ou Chrome. Liga o piano ao computador e seleciona Ligar MIDI. Dó central = MIDI 60. O som de piano acústico é opcional.

## Plano pessoal

Se estás a começar, encontra as duas teclas pretas perto do centro e toca a branca imediatamente à esquerda. Ouve a demonstração, identifica o dedo inicial e toca a mão direita em Guiado. Experimenta Ritmo quando já não precisares de procurar cada tecla. Usa Continuar para seguir a sugestão ou Plano de estudo para escolher. Se já tocas escalas, começa pela oitava com passagem do polegar. Para trabalhar a cor do blues, compara o Mi natural em Dó maior com o Mi bemol na escala de blues.

As tentativas completas ficam neste navegador e sincronizam com a NAS quando abres a versão servida por Node. O histórico antigo de file:// permanece separado. A app retoma o último estudo. Não avalia dedilhação real, postura ou articulação. O desvio é medido entre acertos consecutivos, incluindo tempo gasto a corrigir erros.

## Fundamentos e limites

- [Faber, Adult Piano Adventures](https://pianoadventures.com/product/adult-piano-adventures-all-in-one-course-book-1/) é uma referência para integrar prática e compreensão musical em adultos. Não reproduzimos o curso.
- [Royal Conservatory, Preparatory A](https://files.rcmusic.com/sites/default/files/files/RCM-Piano-Syllabus-2015.pdf#page=15) inclui padrões de cinco dedos. [Hoffman Academy](https://www.hoffmanacademy.com/blog/c-major-scale-on-piano) explica a posição inicial e as passagens para uma oitava nas duas mãos.
- [My Fun Piano Studio](https://www.myfunpianostudio.com/pianomagic/The_C_Blues_Scale.pdf) ensina a escala de blues. Usamos o indicador no Mi bemol, ponto não explicitado na extração textual da ficha. [Pianote](https://www.pianote.com/blog/blues-scale-formula/) explica os graus.
- [Estudo sobre pausas e consolidação](https://pubmed.ncbi.nlm.nih.gov/19673774/) encontrou ganhos maiores no reteste após uma pausa prolongada precoce. A tarefa melódica foi realizada por músicos não pianistas. O protocolo usou blocos cronometrados. Sugerir pausa após três tentativas completas é uma adaptação.
- A ordem, os registos, a subida e descida, o andamento inicial de 60 BPM e o critério de 15% são escolhas de implementação. Não há validação experimental deste percurso como método completo para adultos.


## NAS com Docker Compose

Extrai o ZIP para uma pasta dedicada. Executa nessa pasta docker compose up -d --build. A primeira build requer acesso à imagem node:24-alpine. Configura o proxy inverso da NAS com HTTPS e certificado de confiança para http://127.0.0.1:8088. Se usares um proxy em contentor na mesma rede Docker, aponta para http://preludio:8080. O MIDI liga-se ao computador onde usas o navegador. O indicador de pedal monitoriza CC64. O pedal sustenta as notas do piano virtual.

Uso pessoal, sem autenticação. Restringe a rede e o proxy a utilizadores de confiança. Todos os dispositivos que acedem ao endereço partilham o mesmo perfil. Não publiques o serviço aberto na Internet. Para testar no computador com Node 24, executa node server.cjs e abre http://localhost:8080. Abrir index.html diretamente continua a funcionar apenas em modo local.

A base SQLite fica em /data/preludio.sqlite no volume history do projeto Compose, separado da imagem. Atualiza na mesma pasta e com o mesmo nome de projeto usando docker compose up -d --build. Não uses down -v. Para cópia de segurança, para o serviço, guarda o volume pelo gestor da NAS e reinicia. Para restaurar, repõe o volume com o serviço parado e preserva as permissões do utilizador node. Usa armazenamento local da NAS para o volume.

Conclui uma ronda e confirma em Evolução. O servidor guarda todas as rondas completas, o navegador recebe as 1000 mais recentes e tenta reenviar as pendentes a cada 30 segundos. Não apagues os dados do navegador enquanto existirem envios por concluir. O mapa mostra 30 rondas por filtro. A pauta usa até 12 rondas de leitura para reforçar referências difíceis. Pistas e erros de oitava têm peso extra. Dados antigos sem notas individuais não entram no mapa.

## Sessão pessoal

Em cada arranque, 7 minutos de leitura e 5 para cada uma das outras três áreas ficam reservados. Dos 8 minutos restantes, até 6 são usados para repetir compassos difíceis. Distribui-se o saldo por dificuldade, com peso decrescente de 0,8 por ronda anterior nas últimas dez de cada estudo. Erros, pistas, oitavas e desvios rítmicos aumentam a prioridade. O estudo técnico é o de maior dificuldade estimada. A primeira sessão usa valores neutros. O andamento pode descer 5 BPM ou subir 3 BPM. Recomeça novas rondas dentro do bloco. Pausa pelo botão da sessão. O relógio corre em segundo plano, reinicia ao recarregar e não interrompe automaticamente a prática após 30 minutos. O algoritmo é uma heurística, não um método clinicamente validado.

## Peças completas e mãos

Escolhe Plano de estudo e uma peça. Direita e Esquerda apresentam as respetivas partes em separado. Ambas reúne os ataques que coincidem no tempo. Verde indica a direita e lilás a esquerda. C D E F G A B representam Dó Ré Mi Fá Sol Lá Si. Os Dós indicam também a oitava. Os números grandes são sugestões de dedos, do polegar (1) ao mindinho (5). As letras do computador continuam disponíveis para o registo central. Usa o Yamaha para o teclado completo.

Em Guiado podes completar o acorde uma nota de cada vez. Em Ritmo a janela é de 190 ms por acorde. Avaliam-se ataques, intervalos e, com CC64 ativo, o pedal. A duração efetiva das teclas e a dedilhação real não são avaliadas. Ouvir reproduz apenas a parte escolhida. O algoritmo de dedilhação considera a ordem dos dedos, a extensão dos acordes e os movimentos entre ataques. É uma proposta automática, sem validação individual por um professor. No tema de Beyer a direita segue os números impressos.

A progressão sugere direita, esquerda e ambas. Uma execução conjunta em Ritmo sem erros e com desvio médio até 15% conclui a peça. Histórico e recomendações distinguem as mãos. As rondas dos antigos excertos não concluem as versões integrais. Seguinte permite saltar. +10 min acrescenta um bloco. A seleção de nível mínimo é local. Para estudar sem temporizador abre uma peça diretamente fora da sessão.

## Fontes e adaptações

scores.js contém ambas as partes e é suficiente para a NAS. full.cjs é o conversor local e precisa da pasta G Major Music do Synthesia. A aplicação usa as versões completas das fontes selecionadas. O número de repetições depende da versão. Coincidências exatas na mesma tecla contam como um ataque. A extração MIDI usa tempos musicais e o andamento escolhido, sem reproduzir todos os controladores e nuances da interpretação original.

- Beyer, Op. 101, tema inicial completo, Peters 1895, pp. 10–11. A parte do professor foi reduzida para uma mão. Não inclui as variações seguintes. https://archive.org/details/imslp-im-klavierspiel-op101-beyer-ferdinand
- Schumann, Melodie, Kullak, 1878, p. 3. https://archive.org/details/album56piecespou00schu
- Gurlitt, Marcha, Schirmer, 1895, p. 3. https://archive.org/details/albumleavesforyo00gurl
- MIDI pessoais do Synthesia, G Major Music. Au clair de la lune (2 - Medium), Russian Folksong, Aria-Notebook AM Bach e Big Bad Goblin Blues.
- Minueto BWV Anh. 114, Bach-Gesellschaft. https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=75 O MusicXML disponível em Evolução é apenas o antigo excerto de quatro compassos.
- Satie, Gymnopédie n.º 1. MIDI de domínio público do Mutopia, fonte Dover, reimpressão das edições francesas originais. Acordes redistribuídos entre as mãos. https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=37
- Burgmüller, Consolation, Litolff, século XIX. https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=224
- Joplin, The Entertainer, edição de 1902. https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=263

Para caber no NP-12, os sons abaixo de C2 são elevados uma oitava em Satie e Joplin. As transcrições manuais poderão conter diferenças em relação às partituras. As anotações manuscritas acrescentadas aos exemplares digitalizados não foram tratadas como instruções musicais.


## Pauta e repetição

As 11 peças têm pauta dupla. Os ataques são destacados quando chegam ao teclado na demonstração e enquanto se espera pela nota no modo guiado. A parte que não estás a praticar fica esbatida. Usa as setas para navegar. Clica num compasso para o repetir, depois Shift + clique no fim do trecho. Também podes preencher o primeiro e o último número e carregar em Repetir. Ouvir demonstra a seleção. Peça inteira sai do loop e recomeça a obra. As voltas não contam como uma peça concluída no histórico.

A partitura de estudo segue a versão tocável. O MIDI não preserva toda a grafia editorial. A duração é quantizada e algumas vozes sobrepostas, notas ligadas entre compassos e ornamentos são simplificados. A escolha de ♯ ou ♭ é estimada pela tonalidade e contexto. Dourado indica sustenido e rosa indica bemol. A tecla física de F♯ e G♭ é a mesma.

Notação por VexFlow 4.2.5 (MIT, VEXFLOW-LICENSE.txt). Amostras isoladas Salamander Grand Piano, Alexander Holm, Yamaha C5, CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ via https://tonejs.github.io/audio/salamander/ . Seleção de 21 MP3 incluída em samples.js. As restantes alturas usam transposição por reprodução e a velocidade MIDI altera volume e brilho. Não é necessário acesso externo para a pauta ou o áudio.


## Reforço automático e pedal

Em Evolução, Compassos a reforçar mostra a obra, o compasso, a mão, o motivo e o andamento pretendido. Seleciona uma entrada para começar imediatamente ou inicia a sessão de 30 minutos. Até dois blocos de três minutos são reservados para as prioridades mais altas. Se um compasso tiver um único ataque, a aplicação inclui um compasso vizinho para permitir avaliar o intervalo. Sem dificuldades identificadas o plano usa o tempo nas quatro áreas habituais.

São guardados erros de tecla, acordes fora da janela de simultaneidade e desvios rítmicos relativos por compasso. As avaliações recentes pesam mais. A app também guarda tentativas interrompidas e voltas em loop, separadas dos resultados completos. Resultados antigos permitem recuperar erros de nota quando a sequência de eventos coincide com a versão atual. O histórico antigo não contém desvios rítmicos por compasso.

Os blocos automáticos começam em Ritmo a cerca de 80% da velocidade de referência, com mínimo de 25% do andamento da peça, ou retomam o último treino bem-sucedido. Duas voltas seguidas sem erros e com cada intervalo dentro de 15% aumentam 3 BPM até ao objetivo. Dois ou mais erros numa volta baixam 3 BPM. O modo Guiado permite repetir sem acelerar. Estes limiares são decisões de implementação.

O botão Dicas da peça abre orientações específicas e as fontes externas. Os textos ficam disponíveis offline. A indicação de pedal ao lado das mãos é a ação recomendada para a nota destacada. O estado no topo vem do MIDI CC64. O amarelo assinala uma diferença entre estado e orientação, como aviso visual. A classificação usa os tempos dos movimentos. As sugestões não representam marcações originais. A demonstração mostra as ações sem automatizar o pedal físico. Em Satie muda com o baixo. Em Consolation experimenta mudanças com os acordes sustentados. Em The Entertainer o pedal curto em certos saltos é opcional. Para as restantes peças a orientação inicial é trabalhar sem pedal, para ouvir a articulação e a ligação dos dedos.

## Avaliação de pedal e andamento relativo

Ao ligar o piano, pressiona e solta o pedal antes da primeira nota. Enquanto não receber CC64, a aplicação deixa o pedal sem classificação. Cada movimento é comparado com o ataque real da nota ou do acorde. O modelo usa o pedal como interruptor no limiar 64. Não mede meio pedal nem a ressonância acústica. As sugestões são um exercício de interpretação, sem pretender estabelecer uma única execução válida.

Em cada troca, a aplicação espera a libertação no ataque e a nova pressão pouco depois, até 100 ms após o ataque como alvo. Nos saltos de Joplin a pressão tem como alvo a própria oitava. A tolerância de estudo varia de 50 a 120 ms com o andamento e a distância à nota seguinte. O fim de uma passagem sustentada usa a duração prevista para a última nota. Ações fora da janela de associação podem surgir como omissões ou ações extra. As estatísticas distinguem pressões e libertações antecipadas, tardias, em falta e adicionais. Em Evolução podes rever os resultados. A partir de 80% no pedal, uma passagem integral em Ritmo pode concluir a peça se também cumprir os critérios de notas e ritmo. A aceleração automática em loop exige duas voltas sem erros de pedal. Os compassos com dificuldades no pedal entram nas prioridades dos 30 minutos, com contexto anterior sempre que disponível.

A barra vai de 25% a 125%. Clica na referência para voltar a 100%. O motor usa BPM inteiros, arredondados à unidade, em semínimas por minuto. A referência dos ficheiros MIDI é 140 para o Minueto, 120 para Au clair de la lune, 100 para Russian Folksong, 60 para Gymnopédie, 152 para Consolation, 100 para Aria, 200 para Big Bad Goblin Blues e 72 para The Entertainer. A app usa referências de estudo para Beyer (84), Schumann (72), Gurlitt (112) e técnica (60). Não são indicações metronómicas dos compositores.
