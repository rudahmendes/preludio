const technique='https://www.hoffmanacademy.com/blog/c-major-scale-on-piano'
const blues='https://www.myfunpianostudio.com/pianomagic/The_C_Blues_Scale.pdf'
const five='https://files.rcmusic.com/sites/default/files/files/RCM-Piano-Syllabus-2015.pdf#page=15'
function scale(name,hand,steps,digits,tip,source,teacher,genre='Técnica clássica'){
 const notes=steps.map(s=>s+(hand==='direita'?60:48))
 return {name,hand,notes:notes.concat(notes.slice(0,-1).reverse()),fingers:digits+[...digits].reverse().slice(1).join(''),tip,source,teacher,genre,tempo:60,key:source===blues?'Dó blues':'Dó maior'}
}
const octave=[0,2,4,5,7,9,11,12]
const lessons=[
 scale('Cinco dedos','direita',octave.slice(0,5),'12345','Põe o polegar no Dó central, à esquerda de duas teclas pretas. Usa um dedo por tecla.',five,'Royal Conservatory · Preparatory A'),
 scale('Cinco dedos','esquerda',octave.slice(0,5),'54321','Começa com o mindinho no Dó abaixo do central. Mantém os dedos perto das teclas.',five,'Royal Conservatory · Preparatory A'),
 scale('Uma oitava','direita',octave,'12312345','Ao subir, passa o polegar por baixo do médio para chegar ao Fá.',technique,'Hoffman Academy'),
 scale('Uma oitava','esquerda',octave,'54321321','Ao subir, passa o médio por cima do polegar para tocar Lá.',technique,'Hoffman Academy'),
 scale('Escala de blues','direita',[0,3,5,6,7,10,12],'1234123','Ouve a tensão do Sol♭ antes do Sol. Passa o polegar para o Sol.',blues,'My Fun Piano Studio · The C Blues Scale','Jazz e blues')
]
const names=['Dó','Dó♯','Ré','Mi♭','Mi','Fá','Sol♭','Sol','Lá♭','Lá','Si♭','Si']
let ctx,master,voices=new Map(),sustaining=false
const bank=new Map()
function loadPiano(){
 if(ctx)return
 ctx=new AudioContext()
 master=ctx.createDynamicsCompressor()
 master.threshold.value=-16;master.ratio.value=4
 master.connect(ctx.destination)
 for(const [key,data] of Object.entries(samples)){
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  bank.set(+key,ctx.decodeAudioData(bytes.buffer))
 }
}
function stopVoice(n){
 const voice=voices.get(n)
 if(!voice)return
 voices.delete(n)
 if(voice.src){
  voice.g.gain.setTargetAtTime(0,ctx.currentTime,.065)
  voice.src.stop(ctx.currentTime+.45)
 }
}
function release(n){
 if(sustaining&&voices.has(n))voices.get(n).held=true
 else stopVoice(n)
}
function sustain(down){
 sustaining=down
 if(!down)voices.forEach((v,n)=>{if(v.held)stopVoice(n)})
}
async function sound(n,v=85,duration=1.6){
 if(!window.AudioContext)return
 loadPiano()
 if(ctx.state==='suspended')ctx.resume()
 stopVoice(n)
 const voice={}
 voices.set(n,voice)
 const root=Math.max(36,Math.min(96,Math.round(n/3)*3))
 const sample=await bank.get(root)
 if(voices.get(n)!==voice)return
 const src=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter()
 src.buffer=sample;src.playbackRate.value=2**((n-root)/12)
 filter.type='lowpass';filter.frequency.value=1500+14800*(v/127)**2
 g.gain.value=.95*(v/100)**1.4
 src.connect(filter).connect(g).connect(master)
 voice.src=src;voice.g=g
 src.onended=()=>{if(voices.get(n)===voice)voices.delete(n)}
 src.start()
 setTimeout(()=>{if(voices.get(n)===voice)release(n)},duration*1000)
}
if(window.AudioContext)loadPiano()
const noteName=n=>tr('noteNames')[n%12]+(Math.floor(n/12)-1)
lessons.push({...menuet,name:'Minueto em Sol',genre:'Barroco · BWV Anh. 114',key:'Compassos 1–4',tempo:52,hand:'direita',fingers:'5123451131234511',tip:'Conta três pulsações por compasso. As colcheias ocupam meia pulsação.',teacher:'Mutopia · Bach-Gesellschaft · dedilhação sugerida',source:'https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=75'})


