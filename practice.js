const journalKey='preludio.scales.v1'
let journal=[],sessionCount=0,localOnly=false
try{journal=JSON.parse(localStorage.getItem(journalKey)||'[]')}catch{localOnly=true}
const dateLabel=r=>new Date(r.date).toLocaleDateString('pt-PT')
const lastFor=(index,part)=>journal.find(r=>!r.practice&&r.index===index&&(!part||r.part===part))
function recommend(index){
 const r=lastFor(index,scores[index]?lesson.hand:null)
 if(!r||r.errors||!pedalPass(r))return [index,false,'Guiado']
 if(!r.timed||r.deviation>0.15)return [index,true,'Ritmo']
 if(scores[index]&&!solved(index,'juntas'))return [index,false,'Guiado']
 return [after(index),false,'Guiado']
}
function review(index){
 const r=lastFor(index,scores[index]?lesson.hand:null)
 const [next,mode,label]=recommend(index)
 const dest=lessons[next]
 const part=scores[next]?(next===index&&!solved(index,lesson.hand)?lesson.hand:suggestedPart(next)):dest.hand
 const summary=r?dateLabel(r)+' · '+(r.timed?'Ritmo':'Guiado')+' · '+r.tempo+' BPM · '+r.errors+' erros. ':''
 $('#review span').textContent=(localOnly?'Sem gravação local. ':'')+summary+(sessionCount===3?'Sugestão de pausa de 5 minutos. ':'')+'A seguir em '+label+' — '+dest.name+' · '+part+'.'
 on('next',()=>{timed=mode;reset(next,false,part)})
}
function record(){
 const index=lessons.indexOf(lesson)
 const deviation=timed?times.reduce((sum,d)=>sum+Math.abs(d),0)/times.length/beat():null
 saveRound({date:Date.now(),pedalStats,bars:takeBars(),index,part:lesson.hand,tempo:Number($('#tempo').value),errors,timed,deviation,events})
 review(index)
}



