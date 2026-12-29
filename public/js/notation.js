// Meter in quarter-note units, from the MIDI time signature or printed score.
const meters={5:3,6:4,7:4,8:4,9:2,10:2,11:3,12:4,13:3,14:4,15:2,16:4,17:3,18:4,19:4,20:2,21:4,22:4,23:4,24:4,25:3}
const customSignatures={}
const customFlatPieces=new Set()
function signature(id,t){
 if(customSignatures[id])return customSignatures[id]
 if(id===15&&t>=168&&t<232)return 'F'
 return ({5:'G',7:'F',9:'D',10:'G',11:'D',13:'F',17:'F',23:'G',24:'F'})[id]||'C'
}
const flatNames=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B']
function spelling(n,t=0,id=lessons.indexOf(lesson)){
 const sig=signature(id,t)
 const flat=sig==='F'||sig.endsWith('b')||customFlatPieces.has(id)||[4,14,18,21,24].includes(id)||([8,12,15].includes(id)&&[3,8,10].includes(n%12))
 return (flat?flatNames:letters)[n%12]
}
let pieceId=-1,barSize=4,barCount=1,loop=null,turns=0,page=-1,marks=[],shownTick=-1,spelled=''
function barAt(j){return Math.floor((lesson.rows?.[j]?.[0].t||0)/barSize)+1}
function syncLayoutClasses(){
 const hasMusic=!$('#music').hidden
 document.body.classList.toggle('has-music',hasMusic)
 document.body.classList.toggle('has-staves',hasMusic&&!$('#staves').hidden)
}
function setPiece(id){
 if(pieceId!==id){loop=null;pieceId=id;turns=0}
 $('#music').hidden=!scores[id]
 syncLayoutClasses()
 if(!scores[id])return
 barSize=meters[id]
 barCount=1+Math.floor(parts.get(id).at(-1)[0].t/barSize)
 for(const key of ['#barA','#barB'])$(key).max=barCount
 if(!loop){$('#barA').value=1;$('#barB').value=1}
 page=-1;shownTick=-1
}
function setLoop(a,b){
 a=Math.min(barCount,Math.max(1,Math.trunc(a)||1))
 b=Math.min(barCount,Math.max(1,Math.trunc(b)||a))
 if(b<a)[a,b]=[b,a]
 if(!parts.get(pieceId).some(row=>row[0].t>=(a-1)*barSize&&row[0].t<b*barSize&&row.some(e=>lesson.hand==='juntas'||e.left===(lesson.hand==='esquerda')))){
  $('#feedback').textContent=tr('handPaused');return
 }
 $('#barA').value=a;$('#barB').value=b
 loop={a,b};turns=0;reset(undefined,demo)
}
function loopRestart(t){
 turns++
 i=0;events=[];misses={};times=[];run=errors=0;start=t;from=1
 if(typeof activeNotes!=='undefined')activeNotes=[]
 collected.clear();firstAttack=0;update()
}
function pagesize(){return Math.min(4,Math.max(1,Math.floor($('#music').clientWidth/325)))}
function wireSheet(){
 on('sheetToggle',()=>{$('#staves').hidden=!$('#staves').hidden;syncLayoutClasses();$('#sheetToggle').textContent=$('#staves').hidden?tr('sheetClosed'):tr('sheetOpen');page=-1;update()})
 on('previousPage',()=>drawPage(Math.max(1,page-pagesize())))
 on('nextPage',()=>drawPage(Math.min(barCount,page+pagesize())))
 on('repeat',()=>setLoop(+$('#barA').value,+$('#barB').value))
 on('whole',()=>{loop=null;turns=0;reset(undefined,demo)})
 let resizeTimer=0
 window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{page=-1;if(!reading)update()},120)})
}
function drawPage(first){
 page=first;marks=[];shownTick=-1
 const box=$('#staves')
 box.replaceChildren()
 for(let bar=first;bar<=Math.min(first+pagesize()-1,barCount);bar++){
  const wrap=document.createElement('button')
  wrap.className='measure'+(loop&&bar>=loop.a&&bar<=loop.b?' chosen':'')
  wrap.dataset.bar=bar
  wrap.title=tr('measureTitle',{bar})
  wrap.setAttribute('aria-label',wrap.title)
  wrap.onclick=e=>setLoop(e.shiftKey?+$('#barA').value:bar,bar)
  box.append(wrap)
  renderMeasure(wrap,bar)
 }
 $('#previousPage').disabled=first===1
 $('#nextPage').disabled=first+pagesize()>barCount
}
function renderMeasure(box,bar){
 const V=Vex.Flow,origin=(bar-1)*barSize,key=signature(pieceId,origin)
 const rows=parts.get(pieceId).filter(r=>r[0].t>=origin&&r[0].t<origin+barSize)
 const width=Math.max(360,Math.min(595,box.parentElement.clientWidth/pagesize()*1.23),rows.length*32+120)
 const renderer=new V.Renderer(box,V.Renderer.Backends.SVG)
 renderer.resize(width,226)
 const c=renderer.getContext()
 const voices=[],staves=[],groups=[],ties=[]
 for(const left of [false,true]){
  const clef=left&&![6,8,9,12].includes(pieceId)?'bass':'treble'
  const stave=new V.Stave(8,left?113:6,width-16)
  stave.addClef(clef).addKeySignature(key).addTimeSignature(pieceId===14?'2/2':barSize+'/4')
  if(!left)stave.setMeasure(bar)
  stave.setContext(c).draw();staves.push(stave)
  const ticks=[]
  const attacks=rows.map(row=>row.filter(e=>e.left===left)).filter(r=>r.length)
  let pos=0
  function write(length,chord){
   let previous=null
   while(length>0){
    const units=[32,24,16,12,8,6,4,3,2,1].find(n=>n<=length)
    const dotted=[24,12,6,3].includes(units)
    const value=32/(dotted?units/1.5:units)
    const names=chord?chord.map(e=>spelling(e.n,e.t).toLowerCase().replace('♯','#').replace('♭','b')+'/'+(Math.floor(e.n/12)-1)):[clef==='bass'?'d/3':'b/4']
    const note=new V.StaveNote({clef,keys:names,duration:String(value)+(dotted?'d':'')+(chord?'':'r'),auto_stem:true})
    if(dotted)V.Dot.buildAndAttach([note],{all:true})
    if(chord){
     groups.push({t:chord[0].t,left,note})
     if(previous){
      const ids=names.map((_,j)=>j)
      ties.push(new V.StaveTie({first_note:previous,last_note:note,first_indices:ids,last_indices:ids}))
     }
     previous=note
    }
    ticks.push(note)
    pos+=units;length-=units
   }
  }
  attacks.forEach((row,j)=>{
   const at=Math.round((row[0].t-origin)*8)
   const end=attacks[j+1]?Math.round((attacks[j+1][0].t-origin)*8):barSize*8
   write(at-pos)
   write(Math.min(end-at,Math.max(1,Math.round(Math.max(...row.map(e=>e.len))*8))),row)
  })
  write(barSize*8-pos)
  const voice=new V.Voice({num_beats:barSize,beat_value:4}).addTickables(ticks)
  voices.push(voice)
 }
 new V.StaveConnector(staves[0],staves[1]).setType(V.StaveConnector.type.SINGLE_LEFT).setContext(c).draw()
 V.Accidental.applyAccidentals(voices,key)
 const beams=voices.flatMap(v=>V.Beam.generateBeams(v.getTickables()))
 const format=new V.Formatter()
 voices.forEach(v=>format.joinVoices([v]))
 format.format(voices,width-staves[0].getNoteStartX()-28)
 voices.forEach((v,j)=>v.draw(c,staves[j]))
 beams.forEach(b=>b.setContext(c).draw())
 ties.forEach(tie=>tie.setContext(c).draw())
 const svg=box.querySelector('svg')
 svg.setAttribute('viewBox','0 0 '+width+' 226')
 svg.style.width='100%';svg.style.height='100%';svg.removeAttribute('height');svg.removeAttribute('width')
 for(const g of groups){
  const node=g.note.getSVGElement()
  if(node)marks.push({...g,node})
 }
}
function syncSheet(current){
 const t=lesson.rows?.[current]?.[0].t??lesson.rows?.at(-1)?.[0].t??0
 const nameset=signature(pieceId,t)+pieceId
 if(spelled!==nameset){
  for(const n of black){keys[n].textContent=spelling(n,t);keys[n].title=spelling(n,t)+(Math.floor(n/12)-1)}
  spelled=nameset
 }
 if(!lesson.rows||reading)return
 const bar=Math.floor(t/barSize)+1
 $('#measure').textContent=tr('measureLabel',{bar,total:barCount})+(loop?' · ↻ '+(turns+1):'')
 $('#repeat').classList.toggle('on',!!loop)
 if($('#staves').hidden)return
 if(page<1||bar<page||bar>=page+pagesize())drawPage(1+Math.floor((bar-1)/pagesize())*pagesize())
 if(shownTick===t)return
 shownTick=t
 for(const el of document.querySelectorAll('.measure'))el.classList.toggle('current',+el.dataset.bar===bar)
 for(const g of marks){
  const enabled=lesson.hand==='juntas'||g.left===(lesson.hand==='esquerda')
  g.node.classList.toggle('inactive',!enabled)
  g.node.classList.toggle('sounding',enabled&&g.t===t)
  g.node.classList.toggle('bass',g.left)
 }
}


