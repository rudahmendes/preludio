const modes=['direita','esquerda','juntas']
const letters=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B']
const pitch=n=>spelling(n,lesson.rows?.[i]?.[0].t||0)+(Math.floor(n/12)-1)
const solved=(id,mode)=>journal.some(r=>!r.practice&&r.index===id&&r.part===mode&&r.timed&&pedalPass(r)&&!r.errors&&r.deviation<=.15)
function suggestedPart(id){return modes.find(m=>!solved(id,m))||'juntas'}
const parts=new Map()
let collected=new Set(),firstAttack=0
// Choose an ordered finger subset for every chord, then minimize travel across the phrase.
function fingering(rows,left){
 let previous=[]
 for(const row of rows){
  const chord=row.filter(e=>e.left===left)
  if(!chord.length)continue
  if(left)chord.reverse()
  const candidates=[]
  for(let mask=1;mask<32;mask++){
   const fingers=[1,2,3,4,5].filter(f=>mask&(1<<(f-1)))
   if(fingers.length!==chord.length)continue
   const offsets=[0,0,3,5,7,9]
   const anchors=fingers.map((f,j)=>chord[j].n*(left?-1:1)-offsets[f])
   const center=anchors.reduce((a,b)=>a+b)/anchors.length
   let cost=0
   if(Math.abs(chord[0].n-chord.at(-1).n)>=10&&(fingers[0]!==1||fingers.at(-1)!==5))cost+=80
   fingers.forEach((f,j)=>{
    cost+=(anchors[j]-center)**2*.6
    if([1,5].includes(f)&&[1,3,6,8,10].includes(chord[j].n%12))cost+=1.8
   })
   let best=Infinity,prev
   for(const p of previous){
    let shift=p.cost+Math.abs(center-p.center)*1.3
    for(let j=0;j<chord.length;j++)for(let k=0;k<p.chord.length;k++){
     const delta=(chord[j].n-p.chord[k].n)*(left?-1:1)
     const fd=fingers[j]-p.fingers[k]
     if(!delta&&fd)shift+=3
     if(delta&&!fd)shift+=p.chord[k].t+p.chord[k].len>chord[j].t+.02?90:5
     if(delta*fd<0)shift+=Math.min(fingers[j],p.fingers[k])===1?1.5:5
    }
    if(shift<best){best=shift;prev=p}
   }
   candidates.push({chord,fingers,center,cost:cost+(prev?best:0),prev})
  }
  previous=candidates
 }
 let path=previous.sort((a,b)=>a.cost-b.cost)[0]
 while(path){path.chord.forEach((e,j)=>e.f=path.fingers[j]);path=path.prev}
}
function compile(id){
 const grouped=new Map()
 scores[id].forEach((track,h)=>track.forEach(([t,key,len])=>{
  const n=key<36?key+12:key
  if(!grouped.has(t))grouped.set(t,new Map())
  const row=grouped.get(t)
  if(!row.has(n))row.set(n,{n,left:!!h,len,t})
 }))
 const rows=[...grouped.keys()].sort((a,b)=>a-b).map(t=>{
  const row=[...grouped.get(t).values()].sort((a,b)=>a.n-b.n)
  if(id===11&&row.length>1){
   let best=Infinity,split=0
   for(let j=0;j<=row.length;j++){
    const span=a=>a.length?a.at(-1).n-a[0].n:0
    const a=span(row.slice(0,j)),b=span(row.slice(j))
    const score=100*Math.max(0,a-12,b-12)+row.filter((e,k)=>e.left!==(k<j)).length+(b>10||a>10?1:0)
    if(score<best){best=score;split=j}
   }
   row.forEach((e,k)=>e.left=k<split)
  }
  return row
 })
 fingering(rows,false);fingering(rows,true)
 return rows
}
function prepare(id,mode){
 const l=lessons[id]
 collected.clear();firstAttack=0
 $('#hands').hidden=!scores[id]
 if(!scores[id]){setPiece(id);return}
 if(!parts.has(id))parts.set(id,compile(id))
 setPiece(id)
 let rows=parts.get(id).map(row=>row.filter(e=>mode==='juntas'||e.left===(mode==='esquerda'))).filter(row=>row.length)
 if(loop){
  const subset=rows.filter(r=>r[0].t>=(loop.a-1)*barSize&&r[0].t<loop.b*barSize)
  if(subset.length)rows=subset
  else loop=null
 }
 l.rows=rows;l.hand=mode
 l.notes=rows.map(row=>row[0].n)
 l.fingers=rows.map(row=>row[0].f).join('')
 l.durations=rows.map((row,j)=>rows[j+1]?rows[j+1][0].t-row[0].t:Math.max(...row.map(e=>e.len)))
 l.key=id===6?'Tema · acompanhamento reduzido':[11,15].includes(id)?'Peça completa · graves adaptados':id===7?'Peça completa · versão intermédia':'Peça completa'
 if(loop)l.durations[rows.length-1]=(loop.b-loop.a+1)*barSize+rows[0][0].t-rows.at(-1)[0].t
 if(id===11){l.source=mutopia(37);l.teacher='Mutopia · Gymnopédie n.º 1'}
 if(id===6)rows.forEach(row=>row.forEach(e=>{if(!e.left)e.f=[72,74,76,77].indexOf(e.n)+1}))
 l.tip='Roxo à esquerda, verde à direita. Toca as notas alinhadas em conjunto.'
 for(const b of document.querySelectorAll('[data-part]'))b.classList.toggle('active',b.dataset.part===mode)
}
function targets(j){
 if(lesson.rows)return lesson.rows[j]||[]
 return lesson.notes[j]?[{n:lesson.notes[j],f:+lesson.fingers[j],left:lesson.hand==='esquerda',len:1}]:[]
}
function wireParts(){
 for(const b of document.querySelectorAll('[data-part]'))b.onclick=()=>reset(undefined,false,b.dataset.part)
}




