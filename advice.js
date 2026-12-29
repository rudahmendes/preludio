// Text and source links are bundled so advice stays available on the NAS without Internet.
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
 15:['Lisa Witt · The Entertainer','https://www.youtube.com/watch?v=dP8pwyYaa7g','Treina só o salto entre o baixo e o acorde. Quando o pulso estiver regular, acrescenta as síncopas da direita. O tutorial usa uma versão simplificada.','Nos saltos da oitava para o acorde, experimenta premir o pedal com a oitava e soltá-lo no acorde. É uma opção de interpretação. No resto do trecho, mantém o pedal solto.']
}
let physical=null,expectedPedal=false
function pedalCue(id,t){
 if(id===11)return t%3===0?'change':'hold'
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
function renderPedal(j){
 const row=lesson.rows?.[j],state=pedalState(j)
 const el=$('#pedalGoal')
 const initial=j===0||pedalCue(pieceId,lesson.rows?.[j-1]?.[0].t??0)==='up'
 expectedPedal=state!=='up'
 el.textContent=!row?'↑ Soltar pedal':state==='up'?'↑ Pedal solto':state==='down'?'↓ Premir na oitava':state==='change'||initial?(initial?'↓ Premir após ataque':'↕ Trocar pedal'):'↓ Manter pedal'
 el.dataset.state=state
 el.title=guidance[pieceId]?.[3]||''
 comparePedal()
}
function comparePedal(){
 const mismatch=physical!==null&&!demo&&!reading&&lesson?.rows&&expectedPedal!==physical
 $('#pedal').style.color=mismatch?'#ffcd72':physical?'var(--mint)':''
 const goal=$('#pedalGoal')
 if(goal)goal.dataset.mismatch=mismatch?'true':''
}
function lessonAdvice(){
 const [author,link,tip,pedalTip]=guidance[pieceId]
 show('<h2>'+lesson.name+'</h2><small>COMO PRATICAR</small><p>'+tip+'</p><small>'+(pieceId===11?'PEDAL COM O BAIXO':'PEDAL · SUGESTÃO DE ESTUDO')+'</small><p>'+pedalTip+'</p><p>↓ Pressiona após o ataque. ↕ Levanta e volta a pressionar. ↑ Deixa solto. O estado recebido do NP-12 aparece no topo. A indicação acompanha a próxima nota no modo de prática.</p><a target="_blank" rel="noopener" href="'+link+'">'+author+' ↗</a>'+(pieceId===15?'<a target="_blank" rel="noopener" href="https://cascademethod.com/wp-content/uploads/2020/03/Piano-Teacher-Care-Package-Update.pdf#page=49">Pedal no ragtime · guia pedagógico ↗</a>':'')+'<p>As indicações são adaptações pedagógicas para esta versão. Com MIDI CC64 ativo, o pedal é avaliado pela indicação de estudo. Pressiona e solta antes de começar. São precisos 80% no pedal para concluir em Ritmo. As trocas são avaliadas em dois movimentos. A tolerância varia de 50 a 120 ms com o andamento.</p>')
}


