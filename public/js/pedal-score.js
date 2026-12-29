// All input timestamps share the browser performance clock. A transition belongs
// to one attack only. Keep an early edge available until the next attack arrives.
let pedalStats=[],pedalEdges=[],pedalPending=null,pedalTimer,endingTimer,finishPending=null
let previousGoal=false,pedalKnown=false,pedalBaseline=false,lastPedalMessage=''
const pedalErrors=r=>(r?.pedalStats||[]).reduce((s,a)=>s+a[2],0)
function pedalMark(r){
 const rows=r?.pedalStats||[]
 const total=rows.reduce((s,a)=>s+a[1],0)
 return total?Math.round(100*(total-pedalErrors(r))/total):null
}
const pedalPass=r=>pedalMark(r)===null||pedalMark(r)>=80
function pedalSummary(r){
 const grade=pedalMark(r)
 if(grade===null)return ''
 const rows=r.pedalStats
 const counts=[3,4,5,6,7,8].map(k=>rows.reduce((s,a)=>s+a[k],0))
 const tags=tr('pedalTags')
 return tr('pedalSummaryTag',{grade})+counts.map((v,j)=>v?' · '+v+' '+tags[j]:'').join('')
}
function resetPedalScore(keepMessage=false){
 clearTimeout(pedalTimer);clearTimeout(endingTimer)
 pedalPending=null;finishPending=null;pedalStats=[];pedalEdges=[]
 previousGoal=false;pedalKnown=physical!==null;pedalBaseline=!!physical
 lastPedalMessage='';if(!keepMessage)paintPedal()
}
function paintPedal(){
 const panel=$('#pedalResult')
 if(!panel)return
 panel.hidden=!lesson?.rows||demo||reading
 if(panel.hidden)return
 const mark=pedalMark({pedalStats})
 panel.textContent=physical===null?tr('pedalNoEval'):(mark===null?tr('pedalReady'):tr('pedalScore',{mark}))+(lastPedalMessage?' · '+lastPedalMessage:'')
 panel.classList.toggle('warn',mark!==null&&mark<80)
}
function pedalSignal(value,t){
 const down=value>=64
 if(value===null){
  clearTimeout(pedalTimer);pedalPending=null;pedalEdges=[];pedalKnown=false;previousGoal=false
 }else if(!demo&&!reading&&lesson?.rows&&(i<lesson.rows.length||finishPending)){
  if(!pedalKnown){pedalKnown=true;pedalBaseline=false}
  if(!down&&i===0&&!collected.size&&!pedalPending&&!finishPending){
   pedalEdges=[];pedalBaseline=false;return
  }
  if(physical!==down&&(physical!==null||down))pedalEdges.push({down,t})
 }
}
function pedalAction(bar,kind,delta,problem){
 // [bar, assessed, incorrect, down early/late, up early/late, missing, extra]
 let s=pedalStats.find(a=>a[0]===bar)
 if(!s){s=[bar,0,0,0,0,0,0,0,0];pedalStats.push(s)}
 s[1]++
 if(!problem)return
 s[2]++;s[problem]++
 const action=kind?tr('pedalPressed'):tr('pedalReleased')
 const detail=problem===7?(kind?tr('pedalMissedPress'):tr('pedalMissedRelease')):problem===8?(kind?tr('pedalExtraPress'):tr('pedalExtraRelease')):tr('pedalDeltaDetail',{action,ms:Math.round(Math.abs(delta)),when:delta<0?tr('earlyWord'):tr('lateWord')})
 lastPedalMessage=(currentLang==='en-US'?'m. ':'c. ')+bar+' · '+detail
}
function settlePedal(cutoff=Infinity){
 const p=pedalPending
 if(!p)return
 clearTimeout(pedalTimer);pedalPending=null
 if(!pedalKnown)return
 const until=Math.min(cutoff,p.deadline)
 const edges=pedalEdges.filter(e=>e.t<=until)
 pedalEdges=pedalEdges.filter(e=>e.t>until)
 const before=pedalBaseline
 if(edges.length)pedalBaseline=edges.at(-1).down
 const need=p.actions.slice()
 if(p.initial&&before&&need[0]?.down)need.unshift({down:false,offset:0})
 for(const {down,offset} of need){
  const idx=edges.findIndex(e=>e.down===down)
  if(idx<0){pedalAction(p.bar,down,0,7);continue}
  for(const extra of edges.splice(0,idx))pedalAction(p.bar,extra.down,0,8)
  const delta=edges.shift().t-p.time-offset
  pedalAction(p.bar,down,delta,Math.abs(delta)<=p.margin?0:(down?3:5)+(delta>0?1:0))
 }
 if(!need.length&&!edges.length)pedalAction(p.bar,false,0,before?8:0)
 for(const extra of edges)pedalAction(p.bar,extra.down,0,8)
 paintPedal()
}
function queuePedal(time,bar,actions,initial,gap){
 if(pedalPending)settlePedal((time+pedalPending.time)/2)
 const margin=Math.max(50,Math.min(120,beat()*.13,gap*.28))
 const windowMs=Math.min(450,gap*.56)
 pedalPending={time,bar,actions,initial,margin,deadline:time+windowMs}
 pedalTimer=setTimeout(()=>settlePedal(),Math.max(0,time+windowMs-now()))
}
function assessAttack(j,t){
 if(!lesson.rows||demo||reading)return
 const state=pedalState(j)
 const down=state!=='up'
 // A sustained passage is one gesture. Do not dilute missed changes by counting held notes.
 if(down&&previousGoal&&state==='hold')return
 const actions=[]
 if(previousGoal)actions.push({down:false,offset:0})
 if(down)actions.push({down:true,offset:state==='down'?0:Math.min(100,beat()*.1,interval(j)*.2)})
 queuePedal(t,barAt(j),actions,!previousGoal,interval(j))
 previousGoal=down
}
function endPedalAssessment(t,done){
 if(!lesson.rows||!pedalKnown){settlePedal();done();return}
 const j=lesson.rows.length-1
 const gap=interval(j)
 const releaseAt=t+gap
 finishPending=()=>{
  if(!finishPending)return
  clearTimeout(endingTimer)
  finishPending=null
  settlePedal()
  if(previousGoal){
   queuePedal(releaseAt,barAt(j),[{down:false,offset:0}],false,beat())
   settlePedal()
  }
  previousGoal=false
  done()
 }
 if(previousGoal){
  $('#pedalGoal').textContent=tr('pedalCueHoldEnd')
  endingTimer=setTimeout(()=>{
   $('#pedalGoal').textContent=tr('pedalCueReleaseNow')
   endingTimer=setTimeout(()=>finishPending?.(),loop?160:420)
  },Math.max(0,releaseAt-now()))
 }else endingTimer=setTimeout(()=>finishPending?.(),Math.max(0,Math.min(350,gap*.55)+t-now()))
}
