const landmarkSource='https://app.hoffmanacademy.com/lessons/piano/staff-guide-notes-2019/video/'
const positions={48:117,53:99,60:75,67:51,72:33}
const hints={48:'Dó3 · segundo espaço da clave de Fá, a contar de baixo.',53:'Fá3 · linha entre os dois pontos da clave de Fá.',60:'Dó4 · linha suplementar entre as pautas.',67:'Sol4 · segunda linha da clave de Sol, a contar de baixo.',72:'Dó5 · terceiro espaço da clave de Sol, a contar de baixo.'}
let deck,wrongOctave,missed,attempted
function pedal(value,t0=now()){pedalSignal(value,t0);sustain(value>=64);physical=value===null?null:value>=64
 $('#pedal').textContent=tr('pedalPrefix')+(value===null?'—':value>=64?tr('pedalDown'):tr('pedalUp'))
 comparePedal();paintPedal()
}
function drawScore(){
 const n=deck[i],y=positions[n]
 $('#score').innerHTML=n?`<svg viewBox="0 0 300 150" role="img" aria-label="${tr('readingSvgAria')}">
 <path stroke="#b9c9de" stroke-width="1" d="M20 15V135 ${[15,27,39,51,63,87,99,111,123,135].map(v=>'M20 '+v+'H280').join(' ')} ${n===60?'M151 75H183':''}"/>
 <g fill="#e2ecff">
 <path fill="none" stroke="#e2ecff" stroke-width="3" d="M53 59 C39 54 46 39 56 41 C73 43 68 67 51 64 C34 62 32 46 46 33 Q69 13 54 3 Q44 12 51 33 L60 72 Q61 85 48 78"/>
 <circle cx="48" cy="76" r="4"/>
 <path d="M36 100 C36 81 67 81 63 102 Q60 118 36 126 Q56 114 56 99 C56 84 39 86 39 99Z"/>
 <circle cx="41" cy="100" r="5"/><circle cx="70" cy="93" r="2"/><circle cx="70" cy="105" r="2"/></g>
 <ellipse cx="167" cy="${y}" rx="8" ry="5.6" transform="rotate(-18 167 ${y})" fill="var(--mint)"/></svg>`:'<h2>'+tr('readingDone')+'</h2>'
 $('#count').textContent=i+' / '+deck.length
 $('#progress div').style.width=100*i/deck.length+'%'
 $('#accuracy').textContent=i+errors?Math.round(100*i/(i+errors))+'%':'—'
 $('#streak').textContent=tr('notesCount',{count:run})
 $('#review span').textContent=tr('readingOctaveErrors',{count:wrongOctave})
}
function startReading(){
 reset();reading=true;activeNotes=[];particles=[];paintPedal();document.body.classList.add('reading');wakeCanvas()
 $('#score').hidden=false
 $('#reading').textContent=tr('readingBack')
 $('#title').textContent=tr('readingTitle')
 $('#meta').textContent=tr('readingMeta')
 $('#info').textContent=tr('readingInfo')
 $('#source').href=landmarkSource;$('#source').textContent=tr('readingSource')
 for(const k of Object.values(keys)){k.classList.remove('target');k.dataset.finger=''}
 deck=[];wrongOctave=0;missed={};attempted=false
 for(const block of [[48,60,72],[48,53,60,67,72],weakNotes().slice(0,3)]){
  while(block.length){
   const choices=block.filter(n=>n!==deck.at(-1)||block.length===1)
   const n=choices[Math.floor(Math.random()*choices.length)]
   deck.push(n);block.splice(block.indexOf(n),1)
  }
 }
 $('#feedback').textContent=tr('readingStartMsg')
 $('#next').textContent=tr('readingShowHint')
 on('next',()=>{attempted=true;$('#feedback').textContent=tr('hints')[deck[i]];keys[deck[i]].classList.add('target')})
 on('reset',startReading)
 drawScore()
}
function answer(n){
 const target=deck[i]
 if(!target)return
 events.push([target,n,Number(attempted)]);attempted=false
 let message
 if(n!==target){
  errors++;run=0;missed[target]=(missed[target]||0)+1
  const difference=(target-n)/12
  if(Number.isInteger(difference)){
   wrongOctave++
   const diff=Math.abs(difference)
   message=tr('readingWrongOctave',{diff,unit:diff===1?tr('octaveSing'):tr('octavePlur'),dir:difference>0?tr('dirAbove'):tr('dirBelow')})
  }else message=tr('readingWrongNote',{played:noteName(n),hint:tr('hints')[target]})
 }else{
  keys[n].classList.remove('target')
  i++;run++;message=tr('readingRight',{note:noteName(n)})+(i===3?tr('readingRightJoin'):'')
  if(i===deck.length){
   saveRound({date:Date.now(),index:-1,tempo:0,errors,timed:false,deviation:null,events})
   const hardest=Object.keys(missed).sort((a,b)=>missed[b]-missed[a])[0]
   message=hardest?tr('readingFinishHard',{hint:tr('hints')[hardest]}):tr('readingFinishAll')
   $('#next').textContent=tr('readingNewRound');on('next',startReading)
  }
 }
 $('#feedback').textContent=message;drawScore()
}
on('reading',()=>reading?reset():startReading())
let daily,elapsed=0,since=null,stage=-1
function tick(){
 if(since===null)return
 const seconds=Math.floor((elapsed+Date.now()-since)/1000)
 const total=daily.reduce((s,b)=>s+b[2],0);const left=Math.max(0,total*60-seconds)
 let boundary=0,current=0;while(current<daily.length&&seconds>=(boundary+=daily[current][2]*60))current++
 if(current!==stage){
  stage=current
  if(stage<daily.length){const [id,label,minutes,drill]=daily[stage];if(drill)startDrill(drill);else beginBlock(id)}
  if(stage===daily.length){since=null;elapsed=0;stage=-1;$('#session').textContent=tr('sessionDone',{total});return}
 }
 $('#session').textContent='Ⅱ '+(daily[stage][3]?tr('sessionLoop',{bar:daily[stage][3].bar}):daily[stage][0]>=5?tr('sessionRepertoire'):daily[stage][1])+' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
on('session',async()=>{
 await ready;if(!elapsed&&since===null){checkpoint();daily=plan()}
 if(since!==null){elapsed+=Date.now()-since;since=null;$('#session').textContent=tr('sessionResume');return}
 since=Date.now();tick()
})
setInterval(tick,500)

on('extra',async()=>{
 await ready
 const previous=since!==null||elapsed?daily.at(-1)[0]:lessons.indexOf(lesson)
 const id=previous>=5?after(previous):repertoire()
 const block=[id,lessons[id].name,10]
 if(since!==null||elapsed)daily.push(block)
 else{daily=[block];stage=-1;elapsed=0;since=Date.now()}
 tick()
})


