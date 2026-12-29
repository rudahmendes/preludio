// Quarter-note BPM. Entries absent from the source MIDI use a study reference.
const midiTempos={5:140,7:120,10:100,11:60,12:152,13:100,14:200,15:72,19:76,20:126,22:120,23:56,25:116}
function reference(id){return midiTempos[id]||({6:84,8:72,9:112,16:108,17:104,18:92,21:72,24:108})[id]||60}
function tempoView(){
 const id=lessons.indexOf(lesson),base=reference(id),input=$('#tempo'),slider=$('#percent')
 const bpm=Math.min(Math.round(base*1.25),Math.max(Math.round(base*.25),Number(input.value)))
 input.value=bpm
 slider.disabled=demo
 slider.value=Math.round(100*bpm/base)
 $('output').textContent=slider.value+'% · '+bpm+' BPM'
 $('#tempoBase').textContent='100% = '+base+' · '+(midiTempos[id]?'MIDI':tr('tempoStudy'))
 slider.setAttribute('aria-valuetext',$('output').textContent)
}
function wireTempo(){
 const slider=$('#percent')
 $('#tempoBase').onclick=e=>{e.preventDefault();if(!demo){slider.value=100;slider.onchange()}}
 slider.oninput=()=>{
  const bpm=Math.round(reference(lessons.indexOf(lesson))*slider.value/100)
  $('output').textContent=slider.value+'% · '+bpm+' BPM'
 }
 slider.onchange=()=>{
  $('#tempo').value=Math.round(reference(lessons.indexOf(lesson))*slider.value/100)
  reset()
 }
}
