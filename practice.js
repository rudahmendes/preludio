const journalKey='preludio.scales.v1'
let journal=[],sessionCount=0,localOnly=false
try{journal=JSON.parse(localStorage.getItem(journalKey)||'[]')}catch{localOnly=true}
const dateLabel=r=>new Date(r.date).toLocaleDateString(currentLang)
const lastFor=(index,part)=>journal.find(r=>!r.practice&&r.index===index&&(!part||r.part===part))
function recommend(index){
 const r=lastFor(index,scores[index]?lesson.hand:null)
 if(!r||r.errors||!pedalPass(r))return [index,false,tr('guided')]
 if(!r.timed||r.deviation>0.15)return [index,true,tr('timed')]
 if(scores[index]&&!solved(index,'juntas'))return [index,false,tr('guided')]
 return [after(index),false,tr('guided')]
}
function review(index){
 const r=lastFor(index,scores[index]?lesson.hand:null)
 const [next,mode,label]=recommend(index)
 const dest=localizedLesson(next,lessons[next])
 const part=scores[next]?(next===index&&!solved(index,lesson.hand)?lesson.hand:suggestedPart(next)):dest.hand
 const summary=r?tr('reviewSummary',{date:dateLabel(r),mode:r.timed?tr('timed'):tr('guided'),tempo:r.tempo,errors:r.errors}):''
 $('#review span').textContent=(localOnly?tr('reviewNoLocal'):'')+summary+(sessionCount===3?tr('reviewBreak'):'')+tr('reviewNext',{mode:label,name:dest.name,part:localizedPart(part)})
 on('next',()=>{timed=mode;reset(next,false,part)})
}
function record(){
 const index=lessons.indexOf(lesson)
 const deviation=timed?times.reduce((sum,d)=>sum+Math.abs(d),0)/times.length/beat():null
 saveRound({date:Date.now(),pedalStats,bars:takeBars(),index,part:lesson.hand,tempo:Number($('#tempo').value),errors,timed,deviation,events})
 review(index)
}



