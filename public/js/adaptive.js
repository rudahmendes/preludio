// Bar samples are [bar number, completed attacks, mistakes, timed intervals, sum of relative deviations in thousandths].
let barLog=new Map(),cleanTurns=0,drillGoal=0,roundTempo=0
function logAttack(mistake=false,deviation=null){
 if(!lesson.rows||reading||demo)return
 const b=barAt(i)
 if(!barLog.has(b))barLog.set(b,[b,0,0,0,0])
 const item=barLog.get(b)
 item[mistake?2:1]++
 if(deviation!==null){item[3]++;item[4]+=Math.round(1000*Math.min(10,Math.abs(deviation)))}
}
function takeBars(){
 const data=[...barLog.values()]
 barLog.clear()
 return data
}
function checkpoint(){
 if(!barLog.size)return
 if(pedalPending&&now()>=pedalPending.deadline)settlePedal()
 const bars=takeBars()
 const tempo=roundTempo||Number($('#tempo').value)
 const deviation=times.length?times.reduce((a,t)=>a+Math.abs(t),0)/times.length/(60000/tempo):null
 saveRound({date:Date.now(),pedalStats,index:pieceId,part:lesson.hand,tempo,errors,timed,deviation,events,bars,practice:true,drill:!!loop,goal:drillGoal||tempo})
}
window.addEventListener('pagehide',checkpoint)
function finishTurn(t){
 const bpm=Number($('#tempo').value)
 const footErrors=pedalErrors({pedalStats})
 const ok=!footErrors&&!errors&&(!timed||times.length>0&&times.every(d=>Math.abs(d)<=beat()*.15))
 checkpoint()
 cleanTurns=ok?cleanTurns+1:0
 let next=bpm
 if(timed&&cleanTurns>=2){
  next=Math.min(Math.max(drillGoal,bpm),bpm+3)
  cleanTurns=0
 }else if(timed&&errors+footErrors>=2)next=Math.max(Math.round(reference(pieceId)*.25),bpm-3)
 const text=next!==bpm?tr('turnNewTempo',{bpm:next}):!timed?tr('turnUseTimed'):ok?(bpm>=drillGoal?tr('turnGoalReached'):tr('turnCleanProgress',{clean:cleanTurns})):tr('turnKeepInterval')
 $('#feedback').textContent=tr('turnFeedback',{turn:turns+1,errors,footErrors,detail:text})
 $('#tempo').value=next;tempoView();roundTempo=next;resetPedalScore(true)
 loopRestart(t)
}
// Recover note errors only when an older complete attempt matches the current score.
const reconstructed=new Map()
function legacyBars(r){
 if(r.bars)return r.bars
 if(!r.id||!r.events?.length||!r.errors||r.practice)return []
 if(reconstructed.has(r.id))return reconstructed.get(r.id)
 const rows=parts.get(r.index)||compile(r.index)
 parts.set(r.index,rows)
 const data=new Map()
 let k=0
 reconstructed.set(r.id,[])
 for(const row of rows){
  const remaining=new Set(row.filter(e=>r.part==='juntas'||(r.part==='esquerda')===e.left).map(e=>e.n))
  if(!remaining.size)continue
  const b=1+Math.floor(row[0].t/meters[r.index])
  if(!data.has(b))data.set(b,[b,0,0,0,0])
  while(remaining.size){
   if(k>=r.events.length)return []
   const [target,n]=r.events[k++]
   if(!remaining.has(target))return []
   if(n===target)remaining.delete(n)
   else data.get(b)[2]++
  }
  data.get(b)[1]++
 }
 if(k===r.events.length)reconstructed.set(r.id,[...data.values()])
 return reconstructed.get(r.id)
}
function priorities(){
 const bins=new Map()
 for(const r of journal){
  if(!scores[r.index]||!modes.includes(r.part))continue
  for(const sample of legacyBars(r)){
   const [bar,hits,wrong,count,total]=sample
   const key=[r.index,r.part,bar].join('-')
   if(!bins.has(key))bins.set(key,[])
   const bin=bins.get(key)
   const foot=r.pedalStats?.find(a=>a[0]===bar)
   const pedalFaults=foot?.[2]||0
   if(bin.length<40)bin.push({index:r.index,part:r.part,bar,tempo:r.tempo,target:r.goal||r.tempo,pedalFaults,checked:!!foot,wrong,hits,err:count?total/count/1000:0,timed:count>0})
  }
 }
 const list=[]
 for(const bin of bins.values()){
  const latest=bin[0]
  const failures=bin.filter(b=>b.wrong||b.pedalFaults||b.err>.15)
  if(!failures.length)continue
  if(!bin.slice(0,6).some(b=>b.wrong||b.pedalFaults||b.err>.15)&&!latest.timed)continue
  const goal=Math.max(...failures.map(b=>b.target))
  const lastFail=bin.indexOf(failures[0])
  if(bin.slice(0,lastFail).some((b,j,rows)=>j&&[b,rows[j-1]].every(v=>v.hits&&v.timed&&v.tempo>=goal&&(!failures[0].pedalFaults||v.checked))))continue
  const score=bin.reduce((s,b,j)=>s+.65**j*(Math.min(1,b.pedalFaults*.6)+Math.min(1,b.wrong/Math.max(1,b.hits))+(b.wrong ? .4 : 0)+Math.min(1,Math.max(0,b.err-.15)*2)),0)
  list.push({...latest,score,goal,reason:failures[0].pedalFaults?'pedal':failures[0].wrong?'notas ou acordes':'ritmo'})
 }
 return list.sort((a,b)=>b.score-a.score)
}
function reasonLabel(reason){
 return reason==='pedal'?tr('reasonPedal'):reason==='notas ou acordes'?tr('reasonNotes'):tr('reasonRhythm')
}
function exerciseLabel(d){return localizedLesson(d.index,lessons[d.index]).name+(currentLang==='en-US'?' · m. ':' · c. ')+d.bar+' · '+localizedPart(d.part)}
function startDrill(d){
 checkpoint()
 timed=true;loop=null
 reset(d.index,false,d.part)
 const pos=lesson.rows.findIndex((r,j)=>barAt(j)===d.bar)
 if(pos<0)return
 let a=d.bar,b=a
 // Include a neighbouring attack for bars with just one entry.
 if(d.reason==='pedal'&&pos>0)a=barAt(pos-1)
 else if(barAt(pos+1)!==a||pos+1===lesson.rows.length){
  if(pos>0)a=barAt(pos-1)
  else if(pos+1<lesson.rows.length)b=barAt(pos+1)
 }
 const previous=journal.find(r=>r.index===d.index&&r.part===d.part&&r.bars?.some(s=>s[0]===d.bar))
 const bpm=previous?.drill&&pedalPass(previous)&&!previous.errors?previous.tempo:Math.round(d.goal*.8)
 $('#tempo').value=Math.max(Math.round(reference(d.index)*.25),Math.min(d.goal,bpm))
 setLoop(a,b)
 drillGoal=d.goal;cleanTurns=0
 $('#feedback').textContent=tr('drillStart',{bar:d.bar,reason:reasonLabel(d.reason),goal:d.goal})
}
function showDrills(){
 const parent=$('#drills'),drills=priorities().slice(0,4)
 parent.replaceChildren()
 const p=document.createElement('p')
 p.textContent=drills.length?tr('drillsIntro'):tr('drillsEmpty')
 parent.append(p)
 for(const d of drills){
  const button=document.createElement('button')
  button.textContent=exerciseLabel(d)+' · '+reasonLabel(d.reason)+' → '+d.goal+' BPM'
  button.onclick=()=>{$('dialog').close();startDrill(d)}
  parent.append(button)
 }
}



