// Text, musical interpretation profiles, and curated YouTube links are bundled offline.
const guidance={
 5:['Sognandoilpiano','https://www.youtube.com/watch?v=50P1PV0_4XQ','Dá um pouco mais de peso ao primeiro tempo. Mantém o segundo e o terceiro leves e deixa a última nota desaparecer sem a acentuar.','O professor recomenda reduzir o pedal. Nesta fase toca sem ele para ouvir a articulação.'],
 6:['Beyer · Peters, pp. 10–11','https://archive.org/details/imslp-im-klavierspiel-op101-beyer-ferdinand','Conta os quatro tempos em voz alta. Sustenta a nota da direita enquanto a esquerda marca as pulsações.','O tema pede legato. Procura ligar as notas com os dedos, sem pedal.'],
 7:['Tous au piano','https://tous-au-piano.com/tutoriel-apprendre-air-simple-piano-au-clair-de-la-lune/','Localiza as três notas iniciais da melodia na pauta e no teclado. Treina os ataques repetidos antes de juntar o baixo. O arranjo pode diferir do tutorial.','Solta o pedal para conseguires ouvir cada repetição da melodia.'],
 8:['Melodie · aula de interpretação','https://www.youtube.com/watch?v=NsDFCs0DpCI','Canta mentalmente a linha superior e mantém a esquerda mais suave. Experimenta prolongar uma nota com o dedo enquanto o seguinte se prepara.','O tutorial trabalha a ligação pelos dedos. Começa com o pedal solto para não misturar as colcheias do acompanhamento.'],
 9:['Gurlitt · Schirmer, p. 3','https://archive.org/details/albumleavesforyo00gurl','Conta duas pulsações por compasso. Subdivide a primeira em quatro partes para acertar na semicolcheia depois da nota pontuada.','Respeita as pausas da marcha. Deixa o pedal solto para cortar o som no momento certo.'],
 10:['Beth Tomlin · versões lenta e rápida','https://www.youtube.com/watch?v=wJDXWgE2wyc','Compara a versão lenta com a rápida aos 43 segundos. Repete as notas sem endurecer o pulso e conserva o mesmo pulso na esquerda.','Toca sem pedal nesta versão de estudo para separar as notas repetidas.'],
 11:['E-MusicMaestro · Gymnopédie n.º 1','https://www.e-musicmaestro.com/members/resources/view/179','Faz sobressair a melodia sem dar demasiado peso aos acordes. Ouve a continuidade entre o baixo e o acorde seguinte.','Muda o pedal com o novo baixo. Levanta-o ao tocar o baixo e volta a pressionar antes de soltares a tecla. Mantém até ao baixo seguinte.'],
 12:['Consolation · estudo n.º 13','https://www.youtube.com/watch?v=rbw7y0Iz7QY','Ouve a linha que se move na mão esquerda e mantém o desenho de colcheias mais leve. Pratica primeiro sem pedal.','Experimenta renovar o pedal em cada acorde longo da esquerda. Solta-o quando começa o movimento rápido ou quando a harmonia se mistura.'],
 13:['G Major Music Theory · Aria','https://www.gmajormusictheory.org/Freebies/Classics/BachAria/BachAria.html','Ouve as duas vozes em separado. Mantém três tempos iguais quando a melodia passa pelas notas curtas.','Mantém o pedal levantado para ouvir as duas vozes com independência.'],
 14:['Gilbert DeBenedetti · Big Bad Goblin Blues','https://gmajormusictheory.org/Freebies/Level4/4GoblinBlues/4GoblinBlues.pdf','Marca duas pulsações fortes por compasso. Mantém o baixo firme enquanto a direita entra entre os tempos.','Deixa o pedal solto para tornar claras as pausas e os ataques do baixo.'],
 15:['Lisa Witt · The Entertainer','https://www.youtube.com/watch?v=dP8pwyYaa7g','Treina só o salto entre o baixo e o acorde. Quando o pulso estiver regular, acrescenta as síncopas da direita. O tutorial usa uma versão simplificada.','Nos saltos da oitava para o acorde, experimenta premir o pedal com a oitava e soltá-lo no acorde. É uma opção de interpretação. No resto do trecho, mantém o pedal solto.'],
 16:['G Major Music · Sonatina em Dó (Latour)','https://www.gmajormusictheory.org/Freebies/Classics/Latour/Latour.html','Articula as escalas da direita com dedos firmes e soltos, mantendo o baixo leve nos tempos fortes.','Toca sem pedal (seco) para preservar a transparência clássica e ouvir cada nota da escala com clareza.'],
 17:['G Major Music · Minueto em Fá (L. Mozart)','https://www.gmajormusictheory.org/Freebies/Classics/LMozartMinF/LMozartMinF.html','Sente a dança em 3/4 com apoio gentil no tempo 1 e respiração natural no fim de cada frase de quatro compassos.','Sem pedal: no estilo barroco/galante, o pedal borra o contraponto entre as duas mãos.'],
 18:['Pianote · 12-Bar Blues','https://www.youtube.com/watch?v=kLFkT3LBWzA','Mantém a mão esquerda em ostinato constante (I7–IV7–V7) enquanto a direita responde com frases curtas da escala de blues.','Sem pedal (seco): no blues o pedal apaga o swing percussivo e mistura o Mi♭ com o Mi♮.'],
 19:['Mutopia · Bach BWV 846','https://www.mutopiaproject.org/ftp/BachJS/BWV846/wtk1-prelude1/','Deixa cada compasso fluir como um único acorde arpejado, sem acentuar o polegar nas notas repetidas.','Usa pedal sincopado a cada compasso: levanta no ataque do novo baixo (tempo 1) e volta a premir logo a seguir para sustentar a harmonia.'],
 20:['Mutopia · Burgmüller Op. 100 n.º 2','https://www.mutopiaproject.org/ftp/BurgmullerJFF/O100/25EF-02/','Contrasta os acordes leves em staccato da esquerda com as corridas rápidas e articuladas da direita; começa devagar para não tensar o pulso.','Toca sem pedal (seco) para manter o staccato crocante e as escalas cristalinas.'],
 21:['Amy Pellegrini · 2-5-1 Jazz Ballad','https://www.youtube.com/watch?v=bGLyt0lTFio','Explora a sonoridade quente dos acordes de concha (fundamental + 7.ª) na esquerda enquanto a direita canta as 9.ªs e 6.ªs sem pressa.','Usa pedal sincopado suave em cada mudança harmónica (por compasso) — contraste direto com o blues seco.'],
 22:['G Major Music · Clementi Op. 36 n.º 1','https://www.gmajormusictheory.org/Freebies/Classics/Clementi36_1/Clementi36_1.html','Trabalha a igualdade nas escalas ascendentes e descendentes e marca claramente os contrastes entre passagens forte e piano.','Sem pedal (seco): a clareza clássica exige articulação pura pelos dedos.'],
 23:['Mutopia · Chopin Op. 28 n.º 4','https://www.mutopiaproject.org/ftp/ChopinFF/O28/Chop-28-4/','Faz a melodia longa da direita cantar com peso do braço enquanto os acordes cromáticos da esquerda pulsam em pianíssimo constante.','Pedal sincopado romântico obrigatório: limpa o pedal a cada mudança de acorde na esquerda para ligar a melodia sem acumular dissonâncias.'],
 24:['Piano & Voice · Walking Bass Blues','https://www.youtube.com/watch?v=6PtsN9Xgztc','Mantém o baixo caminhante em semínimas contínuas na esquerda como um contrabaixo acústico e encaixa os acordes curtos da direita em contratempo.','Sem pedal (seco): o baixo caminhante precisa de ataque articulado e notas limpas sem mistura harmónica.'],
 25:['G Major Music · Für Elise (Beethoven)','https://www.gmajormusictheory.org/Freebies/Classics/FurElise/FurElise.html','Toca o motivo inicial suave e fluido sem acelerar; liga o arpejo da mão esquerda diretamente à entrada da direita.','Pedal harmónico seletivo: prime o pedal quando entra o baixo arpejado (Lá menor / Mi7 / Dó / Sol) e solta-o antes da anacruse Mi–Ré♯–Mi para não borrar o cromatismo.']
}

// Structured interpretation metadata: dynamics, touch intensity, articulation, balance, practice steps & oEmbed-verified YouTube links.
const pieceProfiles={
 5:{
  dyn:'mp–mf',intensity:'balanced',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=50P1PV0_4XQ',ytBy:'Sognandoilpiano',
  pt:{touch:'Elegante e dançante',art:'Non-legato leve na esquerda · cantabile na direita',bal:'Destaca a melodia da direita; mantém o baixo barroco leve nos tempos 2 e 3.',steps:['Apoia suavemente o 1.º tempo de cada compasso de 3/4.','Evita acentuar a última nota de cada frase curta.','Pratica mãos separadas a 75% antes de juntar.']},
  en:{touch:'Graceful & dance-like',art:'Light non-legato bass · singing right hand',bal:'Bring out the right-hand melody while keeping beats 2 and 3 feather-light.',steps:['Give gentle weight to beat 1 of each 3/4 bar.','Taper phrase endings instead of accenting the last note.','Practice hands separately at 75% tempo before combining.']}
 },
 6:{
  dyn:'mp',intensity:'soft',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=WQkcfjWW4ys',ytBy:'Piano4Hands',
  pt:{touch:'Calmo e ligado (legato)',art:'Legato puro pelos dedos',bal:'Deixa a semibreve da direita soar cheia enquanto a esquerda acompanha suave.',steps:['Conta 1-2-3-4 em voz alta para sentir a semibreve inteira.','Mantém os 5 dedos relaxados sobre as teclas Dó–Sol.','Transfere o peso de um dedo para o seguinte sem levantar o pulso.']},
  en:{touch:'Calm & connected (legato)',art:'Pure finger legato',bal:'Let the right-hand whole note ring warmly over a softer left-hand pulse.',steps:['Count 1-2-3-4 aloud to sustain each whole note fully.','Keep all five fingers relaxed over C–G.','Transfer arm weight smoothly from finger to finger without wrist tension.']}
 },
 7:{
  dyn:'mp',intensity:'soft',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=654qoGuW-Pg',ytBy:'Miss Jenny C',
  pt:{touch:'Simples e sereno',art:'Notas repetidas articuladas · frases ligadas',bal:'Melodia clara na direita; acompanhamento minimalista e discreto na esquerda.',steps:['Solta bem a tecla entre notas repetidas para não falhar ataques.','Respira ligeiramente no final de cada frase de 4 compassos.','Mantém o tempo estável nas notas longas finais.']},
  en:{touch:'Simple & serene',art:'Clean repeated notes · lyrical phrasing',bal:'Clear melody on top; understated accompaniment underneath.',steps:['Release the key cleanly between repeated melody notes.','Take a gentle musical breath every four bars.','Hold final long notes for their full count without rushing.']}
 },
 8:{
  dyn:'p–mp',intensity:'soft',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=NsDFCs0DpCI',ytBy:'Josh Wright',
  pt:{touch:'Suave e cantabile',art:'Legato expressivo sem pedal',bal:'Canta a melodia superior (mp) e mantém as colcheias da esquerda bem suaves (p).',steps:['Toca a direita sozinha cantando a frase para definir o legato.','Na esquerda, mantém o pulso flexível para colcheias uniformes.','Prepara o dedo seguinte antes de soltar a nota anterior.']},
  en:{touch:'Soft & cantabile',art:'Expressive finger legato',bal:'Let the top melody sing (mp) while keeping left-hand eighth notes quiet (p).',steps:['Play the right hand alone while mentally singing the line.','Keep a supple wrist for even left-hand eighth notes.','Prepare the next finger before releasing the current key.']}
 },
 9:{
  dyn:'mf–f',intensity:'energetic',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=aT61wvmPJAk',ytBy:'Timothy TK Murray',
  pt:{touch:'Firme, marcial e enérgico',art:'Ritmo pontuado nítido · pausas secas',bal:'Ataque decidido nas duas mãos com baixo marcando o passo de marcha.',steps:['Subdivide mentalmente o 1.º tempo em 4 semicolcheias para acertar no ritmo pontuado.','Corta o som exatamente nas pausas — sem prolongar notas.','Usa um ataque firme mas sem bater com os ombros tensos.']},
  en:{touch:'Firm, crisp & energetic',art:'Sharp dotted rhythms · clean rests',bal:'Confident attack in both hands with a steady marching bass.',steps:['Subdivide beat 1 into four sixteenths to nail the dotted rhythm.','Release cleanly on every rest to keep the march character crisp.','Play boldly using arm weight rather than stiff fingers.']}
 },
 10:{
  dyn:'mf',intensity:'balanced',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=wJDXWgE2wyc',ytBy:'Beth Tomlin Piano',
  pt:{touch:'Vivo e rítmico',art:'Ataques regulares em notas repetidas',bal:'Melodia folclórica viva na direita; esquerda estável a marcar o tempo.',steps:['Evita endurecer o antebraço nas notas repetidas.','Treina primeiro a 70% para garantir regularidade antes de acelerar.','Compara o fraseado lento e rápido no exemplo em vídeo.']},
  en:{touch:'Lively & rhythmic',art:'Even articulated repeated notes',bal:'Bright folk melody on top; steady rhythmic grounding in the left hand.',steps:['Keep your forearm loose during repeated notes.','Lock in evenness at 70% speed before increasing tempo.','Compare slow and fast phrasing in the video example.']}
 },
 11:{
  dyn:'pp–p',intensity:'soft',pedalMode:'syncopated',
  yt:'https://www.youtube.com/watch?v=2WfaotSK3mI',ytBy:'Rousseau',
  pt:{touch:'Muito suave, lento e contemplativo',art:'Legato suspenso com pedal sincopado',bal:'Acordes da esquerda em pianíssimo (pp); melodia da direita flutuante (p).',steps:['Mantém o andamento calmo (sem acelerar nas notas longas).','Troca o pedal exatamente ao tocar o novo baixo de cada compasso.','Pousa os acordes da esquerda juntos e muito leves, sem bater.']},
  en:{touch:'Very soft, slow & meditative',art:'Floating legato with syncopated pedal',bal:'Whisper-quiet left-hand chords (pp); lyrical, unhurried melody (p).',steps:['Resist speeding up during long sustained bars.','Change the pedal cleanly on beat 1 of each new bass note.','Land left-hand chords together gently from close to the keys.']}
 },
 12:{
  dyn:'mp–mf',intensity:'balanced',pedalMode:'selective',
  yt:'https://www.youtube.com/watch?v=rbw7y0Iz7QY',ytBy:'Jane',
  pt:{touch:'Caloroso e fluente',art:'Colcheias leves · acordes sustentados',bal:'Destaca a voz expressiva sem deixar o acompanhamento de colcheias abafar.',steps:['Pratica primeiro sem pedal para controlar a fluidez das colcheias.','Renova o pedal apenas nos acordes sustentados longos.','Solta o pedal logo que a passagem rápida começa.']},
  en:{touch:'Warm & flowing',art:'Light rippling eighths · sustained chords',bal:'Shape the singing line clearly above airy eighth-note figurations.',steps:['Practice dry first to polish smooth hand shifts.','Refresh pedal selectively on sustained chordal harmonies.','Lift the pedal immediately when fast scalar motion begins.']}
 },
 13:{
  dyn:'mp',intensity:'balanced',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=xfwD9oKxC2k',ytBy:'Margaret Denton Piano',
  pt:{touch:'Clássico, claro e equilibrado',art:'Polifonia limpa a duas vozes',bal:'Trata direita e esquerda como dois instrumentos independentes a dialogar.',steps:['Ouve separadamente a linha do baixo antes de juntar as mãos.','Mantém a pulsação ternária firme quando entram notas curtas.','Sem pedal para preservar a independência barroca das vozes.']},
  en:{touch:'Clear, balanced Baroque dialogue',art:'Clean two-voice counterpoint',bal:'Treat left and right hands as two independent melodic instruments.',steps:['Listen to the bass line on its own before combining hands.','Keep three steady beats when shorter ornaments enter.','Play dry so both Baroque voices remain transparent.']}
 },
 14:{
  dyn:'mf–f',intensity:'energetic',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=056svSBi9WQ',ytBy:'Yousteena',
  pt:{touch:'Agressivo, divertido e com balanço',art:'Ataques secos · pausas marcadas',bal:'Baixo forte e decidido na esquerda; síncopes incisivas na direita.',steps:['Sente duas pulsações fortes por compasso (2/2).','Destaca as blue notes com ataque confiante e curto.','Mantém o pedal totalmente solto para o groove respirar.']},
  en:{touch:'Bold, playful & punchy',art:'Dry percussive groove · crisp rests',bal:'Strong driving bass underneath; incisive syncopated riffs on top.',steps:['Feel two strong beats per bar (cut-time pulse).','Accent blue notes with confident, detached articulation.','Keep the pedal completely up so the blues groove pops.']}
 },
 15:{
  dyn:'mf–f',intensity:'energetic',pedalMode:'selective',
  yt:'https://www.youtube.com/watch?v=dP8pwyYaa7g',ytBy:'Pianote',
  pt:{touch:'Alegre, saltitante e sincopado',art:'Stride crocante · síncopes precisas',bal:'Baixo stride elástico sem pesar; melodia ragtime brilhante na direita.',steps:['Treina isoladamente os saltos oitava → acorde na esquerda (em loop).','Mantém o andamento constante — ragtime nunca deve correr.','Usa pedal curto opcional só nos saltos grandes da oitava.']},
  en:{touch:'Bright, bouncy & syncopated',art:'Crisp ragtime stride · tight syncopation',bal:'Springy, buoyant stride left hand; sparkling syncopated melody on top.',steps:['Loop left-hand octave-to-chord jumps slowly until effortless.','Keep a strict, unhurried tempo (Joplin warned never to rush ragtime).','Optional brief pedal on wide bass leaps only; keep everything else dry.']}
 },
 16:{
  dyn:'mp–mf',intensity:'balanced',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=6ZZR3RG-rRU',ytBy:'Piano Susan',
  pt:{touch:'Luminoso e clássico',art:'Escalas claras · acompanhamento leve',bal:'Mão direita brilhante e articulada; esquerda suave sem cobrir a melodia.',steps:['Mantém os dedos curvos e próximos das teclas nas escalas de Dó maior.','Atenção às mudanças de posição entre frases de 4 compassos.','Toca completamente sem pedal para desenvolver clareza clássica.']},
  en:{touch:'Bright & classical',art:'Crisp scale runs · light accompaniment',bal:'Sparkling right-hand melody; gentle, unobtrusive left-hand support.',steps:['Keep curved fingers close to the keys through C-major scale runs.','Notice clean hand-position resets every four measures.','Play completely dry to build classical finger clarity.']}
 },
 17:{
  dyn:'mp–mf',intensity:'balanced',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=U42hwKlemg0',ytBy:'Piano Susan',
  pt:{touch:'Cortês, leve e fluido',art:'Fraseado galante em 3/4 · Si♭ atento',bal:'Equilíbrio leve com destaque melódico na direita e baixo dançante.',steps:['Lembra-te do Si♭ em toda a peça (armadura de Fá maior).','Marca suavemente o tempo 1 e alivia o tempo 3 de cada compasso.','Pratica sem pedal para ouvir a elegância dos intervalos.']},
  en:{touch:'Courtly, light & graceful',art:'Galant 3/4 phrasing · watch B♭ key signature',bal:'Airy balance with a clear top line and buoyant bass.',steps:['Remember every B is B♭ throughout (F major key signature).','Lean gently into beat 1 and lift lightly on beat 3.','Keep it dry so the Baroque/Galant intervals stay crisp.']}
 },
 18:{
  dyn:'mf–f',intensity:'energetic',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=kLFkT3LBWzA',ytBy:'Pianote',
  pt:{touch:'Firme, com groove e balanço',art:'Ostinato shuffle seco · fraseado blues',bal:'Esquerda constante e percussiva; direita expressiva nas blue notes (Mi♭, Sol♭).',steps:['Memoriza a forma de 12 compassos: 4× Dó7, 2× Fá7, 2× Dó7, Sol7, Fá7, Dó7, Sol7.','Treina o padrão da esquerda (5.ª → 6.ª) em loop até sair no automático.','Mantém o pedal solto para não embaralhar o groove.']},
  en:{touch:'Firm, groovy & driving',art:'Dry shuffle ostinato · blues phrasing',bal:'Steady percussive left-hand groove; expressive right-hand blues licks.',steps:['Internalize the 12-bar blueprint: 4× C7, 2× F7, 2× C7, G7, F7, C7, G7.','Loop the left-hand 5th-to-6th shuffle pattern until automatic.','Stay completely dry so the percussive rhythm and blue notes stay razor-sharp.']}
 },
 19:{
  dyn:'p–mp',intensity:'soft',pedalMode:'syncopated',
  yt:'https://www.youtube.com/watch?v=frxT2qB1POQ',ytBy:'Rousseau',
  pt:{touch:'Sereno, cristalino e fluente',art:'Arpejos contínuos uniformes com pedal harmónico',bal:'Deixa o baixo inicial ressoar fundo e mantém as notas superiores igualadas e suaves.',steps:['Pensa em cada compasso como um bloco harmónico (experimenta tocar as notas juntas primeiro).','Não deixes o polegar saltar mais alto do que os outros dedos nos arpejos.','Troca o pedal no 1.º tempo de cada compasso para um som limpo de catedral.']},
  en:{touch:'Serene, crystalline & flowing',art:'Even rolling arpeggios with harmonic pedal',bal:'Give warm depth to each opening bass note; keep upper arpeggios silky and even.',steps:['Learn each measure as a blocked chord first to hear the harmony.','Keep your thumb gentle so it does not poke out of the arpeggio.','Change the pedal cleanly on beat 1 of every bar for lush, blur-free resonance.']}
 },
 20:{
  dyn:'p–f',intensity:'energetic',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=k9Sj0wVjoig',ytBy:'Charles Szczepanek',
  pt:{touch:'Ágil, vivo e muito contrastante',art:'Staccato leve + rajadas rápidas em legato',bal:'Acordes da esquerda leves como pluma (p); corridas e acentos em crescendo (f).',steps:['Pratica os grupos rápidos de 5 notas devagar com pulso solto antes de acelerar.','Exagera o contraste entre as secções suaves (p) e fortes (f).','Sem pedal: a vivacidade da Arabesque depende de articulação limpa.']},
  en:{touch:'Agile, sparkling & high-contrast',art:'Crisp staccato chords + rapid legato runs',bal:'Feather-light staccato left hand (p); dramatic bursts and crescendos (f).',steps:['Practice the quick 5-note bursts slowly with a loose wrist first.','Commit boldly to dynamic contrasts between quiet (p) and loud (f) phrases.','Play dry — crisp articulation is the heart of L’Arabesque.']}
 },
 21:{
  dyn:'p–mp',intensity:'soft',pedalMode:'syncopated',
  yt:'https://www.youtube.com/watch?v=bGLyt0lTFio',ytBy:'Amy Pellegrini',
  pt:{touch:'Íntimo, quente e cantabile (balada jazz)',art:'Legato suave com acordes de concha (3.ª e 7.ª)',bal:'Esquerda macia nos shell voicings (p); direita expressiva destacando 9.ªs e 6.ªs (mp).',steps:['Ouve a resolução suave da cadência ii–V–I (Dm7 → G7 → Cmaj7).','Toca as notas dos acordes da esquerda em simultâneo mas sem peso excessivo.','Troca o pedal sincopado em cada novo acorde para ligar a harmonia com calor.']},
  en:{touch:'Intimate, warm & lyrical (jazz ballad)',art:'Smooth legato over root+7th shell voicings',bal:'Soft, velvety left-hand shell voicings (p); singing right-hand 9ths & 6ths (mp).',steps:['Listen closely to the voice-leading across Dm7 → G7 → Cmaj7 (ii–V–I).','Place left-hand shell voicings softly and evenly together.','Use smooth syncopated pedal on each chord change for warm ballad sustain.']}
 },
 22:{
  dyn:'p–f',intensity:'energetic',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=bnGIX5stN9c',ytBy:'Lang Lang',
  pt:{touch:'Spiritoso — brilhante, enérgico e preciso',art:'Escalas articuladas · contrastes súbitos f / p',bal:'Mão direita brilhante nas escalas; esquerda limpa nos baixos de Alberti e acordes.',steps:['Divide a sonatina em secções (Exposição, Desenvolvimento, Recapitulação) com o Loop.','Mantém os dedos ágeis e evita acelerar nas escalas descendentes.','Toca seco (sem pedal) para clareza clássica absoluta.']},
  en:{touch:'Spiritoso — bright, crisp & energetic',art:'Articulated classical scales · bold f / p contrast',bal:'Crisp, sparkling right-hand scales; tidy, non-heavy left-hand accompaniment.',steps:['Break the movement into short loop sections (Exposition, Development, Recap).','Keep fingers agile and avoid rushing downward scale runs.','Play completely dry for classic Viennese clarity.']}
 },
 23:{
  dyn:'pp–mf',intensity:'soft',pedalMode:'syncopated',
  yt:'https://www.youtube.com/watch?v=CU9RgI9j7Do',ytBy:'Rousseau',
  pt:{touch:'Profundo, melancólico e expressivo',art:'Cantabile romântico com pedal sincopado',bal:'Direita canta com braço pesado e relaxado; esquerda sussurra os acordes repetidos (pp).',steps:['Pratica a esquerda sozinha ouvindo a descida cromática quase impercetível.','Mantém os pulsos da esquerda muito mais baixos do que a nota longa da direita.','Troca o pedal em cada mudança harmónica para evitar acumular acordes.']},
  en:{touch:'Deep, melancholic & expressive',art:'Romantic cantabile with syncopated pedal',bal:'Let the right hand sing with relaxed arm weight; whisper left-hand chords (pp).',steps:['Practice the left hand alone to hear the slow chromatic chord descent.','Keep repeated left-hand chords well beneath the sustained melody note.','Refresh the pedal cleanly on every harmonic shift so chords never blur.']}
 },
 24:{
  dyn:'mf',intensity:'energetic',pedalMode:'dry',
  yt:'https://www.youtube.com/watch?v=6PtsN9Xgztc',ytBy:'Piano and Voice with Brenda',
  pt:{touch:'Solto, articulado e com swing',art:'Baixo caminhante constante · comping sincopado',bal:'Esquerda firme e contínua (como contrabaixo); direita leve e pontual nos acordes.',steps:['Atenção ao Si♭ da tonalidade de Fá e às notas de passagem cromáticas no baixo.','Treina os 12 compassos do baixo caminhante sozinho até manter pulso impecável.','Mantém o pedal completamente solto para preservar o swing.']},
  en:{touch:'Swinging, articulated & grounded',art:'4-to-the-bar walking bass · syncopated comping',bal:'Steady acoustic-bass feel in the left hand; crisp, buoyant chords in the right.',steps:['Watch B♭ (key of F) and chromatic approach notes in the walking bass.','Loop the left-hand walking bass alone until the quarter-note pulse is rock solid.','Keep the pedal up at all times so the walking bass stays punchy and clear.']}
 },
 25:{
  dyn:'pp–mf',intensity:'soft',pedalMode:'selective',
  yt:'https://www.youtube.com/watch?v=wfF0zHeU3Zs',ytBy:'Rousseau',
  pt:{touch:'Delicado, íntimo e fluido',art:'Legato entre mãos · anacruse seca e leve',bal:'Direita doce e contínua; arpejos da esquerda macios ligando suavemente à melodia.',steps:['Não aceleres a anacruse Mi–Ré♯–Mi; mantém o mesmo pulso do arpejo seguinte.','Pratica a passagem suave de mão esquerda para mão direita nos compassos de Lá menor e Mi7.','Usa o pedal apenas sobre os arpejos do baixo e levanta antes do retorno cromático.']},
  en:{touch:'Delicate, intimate & flowing',art:'Seamless hand-to-hand legato · clean dry pickup',bal:'Tender singing right hand; soft left-hand arpeggios blending smoothly upward.',steps:['Keep the opening E–D♯–E pickup unhurried and aligned with the pulse.','Practice smooth left-to-right handoffs in the A-minor and E7 broken chords.','Use pedal on the arpeggiated bass measures, then lift cleanly before chromatic pickups.']}
 }
}

let physical=null,expectedPedal=false
const customPedalRules={}
function pedalCue(id,t){
 if(customPedalRules[id]){
  const rule=customPedalRules[id],bar=meters[id]||4
  if(rule==='dry')return 'up'
  if(rule==='per-bar')return t%bar===0?'change':'hold'
  if(rule==='per-half-bar'){
   if(t%bar===0)return 'change'
   if(t%(bar/2)===0&&scores[id]?.[1]?.some(e=>e[0]===t))return 'change'
   return 'hold'
  }
  if(rule==='bass-arpeggio'){
   const barStart=Math.floor(t/bar)*bar
   const hasBass=scores[id]?.[1]?.some(e=>e[0]===barStart)
   if(hasBass&&t-barStart<bar-1)return t===barStart?'change':'hold'
   return 'up'
  }
 }
 if(id===11)return t%3===0?'change':'hold'
 if(id===19||id===21)return t%4===0?'change':'hold'
 if(id===23){
  if(t%4===0)return 'change'
  if(t%4===2&&scores[23][1].some(e=>e[0]===t))return 'change'
  return 'hold'
 }
 if(id===25){
  const barStart=Math.floor(t/3)*3
  const hasBass=scores[25][1].some(e=>e[0]===barStart)
  if(hasBass&&t-barStart<2)return t===barStart?'change':'hold'
  return 'up'
 }
 if(id===15){
  const beat=Math.floor(t)
  const low=scores[15][1].filter(e=>e[0]===beat).map(e=>e[1])
  const chord=scores[15][1].filter(e=>e[0]===beat+.5)
  if(low.length===2&&Math.abs(low[0]-low[1])===12&&chord.length>=2&&t<beat+.5)return t===beat?'down':'hold'
 }
 if(id===12){
  const chord=scores[12][1].filter(e=>e[0]<=t&&e[0]+e[2]>t&&e[2]>=2)
  if(chord.length>=2)return chord.some(e=>e[0]===t)?'change':'hold'
 }
 return 'up'
}
function pedalState(j){
 const row=lesson.rows?.[j]
 let state=row?pedalCue(pieceId,row[0].t):'up'
 if(pieceId===11&&j>0&&row&&barAt(j)!==barAt(j-1))state='change'
 return state
}
function renderTouchBadge(){
 const badge=$('#touchBadge')
 if(!badge)return
 const prof=pieceProfiles[pieceId]
 if(!prof){badge.hidden=true;return}
 const lang=currentLang==='en-US'?prof.en:prof.pt
 badge.hidden=false
 badge.dataset.intensity=prof.intensity
 badge.innerHTML='<span class="dyn-code">'+prof.dyn+'</span><span>'+lang.touch+'</span>'
 badge.title=tr('touchBadgeTitle')
}
function renderPedal(j){
 const row=lesson.rows?.[j],state=pedalState(j)
 const el=$('#pedalGoal')
 const initial=j===0||pedalCue(pieceId,lesson.rows?.[j-1]?.[0].t??0)==='up'
 expectedPedal=state!=='up'
 el.textContent=!row?tr('pedalCueRelease'):state==='up'?tr('pedalCueUp'):state==='down'?tr('pedalCueDown'):state==='change'||initial?(initial?tr('pedalCuePressAfter'):tr('pedalCueChange')):tr('pedalCueHold')
 el.dataset.state=state
 el.title=localizedGuidance(pieceId)?.[3]||tr('pedalCueTitle')
 renderTouchBadge()
 comparePedal()
}
function comparePedal(){
 const mismatch=physical!==null&&!demo&&!reading&&lesson?.rows&&expectedPedal!==physical
 $('#pedal').style.color=mismatch?'#ffcd72':physical?'var(--mint)':''
 const goal=$('#pedalGoal')
 if(goal)goal.dataset.mismatch=mismatch?'true':''
}
function lessonAdvice(){
 const [author,link,tip,pedalTip]=localizedGuidance(pieceId)
 const loc=localizedLesson(pieceId,lesson)
 const prof=pieceProfiles[pieceId]
 const pLang=prof?(currentLang==='en-US'?prof.en:prof.pt):null
 const pedalModeLabel=prof?tr('pedalMode_'+prof.pedalMode):''
 const profileHtml=prof?(
  '<div class="advice-grid">'+
   '<div class="advice-stat" data-intensity="'+prof.intensity+'"><small>'+tr('adviceDynamics')+'</small><strong>'+prof.dyn+' · '+pLang.touch+'</strong></div>'+
   '<div class="advice-stat"><small>'+tr('adviceArticulation')+'</small><strong>'+pLang.art+'</strong></div>'+
   '<div class="advice-stat"><small>'+tr('advicePedalMode')+'</small><strong>'+pedalModeLabel+'</strong></div>'+
  '</div>'+
  '<small>'+tr('adviceBalance')+'</small><p>'+pLang.bal+'</p>'+
  '<small>'+tr('adviceSteps')+'</small><ul class="advice-list">'+pLang.steps.map(s=>'<li>'+s+'</li>').join('')+'</ul>'+
  (prof.yt?'<a class="yt-card" target="_blank" rel="noopener" href="'+prof.yt+'">'+
   '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>'+
   '<div><strong>'+tr('adviceWatchYt')+'</strong><span>'+prof.ytBy+' · '+loc.name+' ↗</span></div>'+
  '</a>':'')
 ):''
 show(
  '<h2>'+loc.name+'</h2>'+
  profileHtml+
  '<small>'+tr('adviceHowTo')+'</small><p>'+tip+'</p>'+
  '<small>'+(pieceId===11?tr('advicePedalBass'):tr('advicePedalStudy'))+'</small><p>'+pedalTip+'</p>'+
  '<p>'+tr('adviceLegend')+'</p>'+
  '<a target="_blank" rel="noopener" href="'+link+'">'+author+' ↗</a>'+
  (pieceId===15?'<a target="_blank" rel="noopener" href="https://cascademethod.com/wp-content/uploads/2020/03/Piano-Teacher-Care-Package-Update.pdf#page=49">'+tr('adviceRagtimeLink')+'</a>':'')+
  '<p>'+tr('adviceFootnote')+'</p>'
 )
}
