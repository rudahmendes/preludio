const onlineMode=location.protocol.startsWith('http')
let statusKey=onlineMode?'statusConnecting':'statusLocalOnly',busy=false
const statusLabel=()=>tr(statusKey)
for(const r of journal)if(!r.id){
 r.id='old-'+r.date+'-'+r.index
 r.events=[]
 r.pending=true
}
function cache(){
 try{localStorage.setItem(journalKey,JSON.stringify(journal));localOnly=false}catch{localOnly=true}
}
function saveRound(r){
 journal.unshift({...r,id:crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2),pending:true})
 if(!r.practice)sessionCount++
 cache()
 sync()
}
async function sync(){
 if(!onlineMode||busy)return
 busy=true
 try{
  for(const r of journal.filter(r=>r.pending)){
   const {pending,...body}=r
   const response=await fetch('/api/history',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(6000)})
   if(!response.ok)throw Error()
   r.pending=false
  }
  const response=await fetch('/api/history',{signal:AbortSignal.timeout(6000)})
  if(!response.ok)throw Error()
  const remote=await response.json()
  journal=[...new Map([...journal,...remote].map(r=>[r.id,r])).values()].sort((a,b)=>b.date-a.date)
  statusKey='statusSynced'
 }catch{statusKey='statusOffline'}
 finally{busy=false;cache();if(journal.some(r=>r.pending)&&statusKey==='statusSynced')sync()}
}
const ready=Promise.all([songsReady,sync()])
setInterval(sync,30000)
function stats(rounds){
 const table={}
 for(const r of rounds)for(const [target,played,hint] of r.events||[]){
  const cell=table[target]??={total:0,wrong:0,oct:0,hints:0}
  cell.total++;cell.hints+=hint
  if(target!==played){cell.wrong++;if((target-played)%12===0)cell.oct++}
 }
 return table
}
function weakNotes(){
 return Object.entries(stats(journal.filter(r=>r.index===-1).slice(0,12)))
 .map(([n,c])=>[Number(n),(c.wrong+c.oct+c.hints)/(c.total+2)])
 .filter(([n,v])=>v>0&&positions[n]).sort((a,b)=>b[1]-a[1]).map(([n])=>n)
}
function difficulty(index){
 const rows=journal.filter(r=>!r.practice&&r.index===index).slice(0,10)
 if(!rows.length)return .25
 let sum=0,weights=0
 rows.forEach((r,j)=>{
  const w=.8**j
  const extra=r.events?.filter(([a,b,h])=>h||(a!==b&&(a-b)%12===0)).length||0
  sum+=w*Math.min(1,(r.errors+extra)/Math.max(1,r.events?.length||10)*2+(r.deviation??0)+(1-(pedalMark(r)??100)/100))
  weights+=w
 })
 return sum/weights
}
function plan(){
 const technique=[2,3,0,1].sort((a,b)=>difficulty(b)-difficulty(a))[0]
 const id=repertoire()
 const blocks=[[-1,tr('blockReading'),7],[technique,tr('blockTechnique'),5],[id,localizedLesson(id,lessons[id]).name,5],[passed(4)&&id!==14?14:4,tr('blockBlues'),5]]
 const scores=blocks.map(([id])=>difficulty(id)+.05)
 const drills=priorities().slice(0,2)
 for(let j=0;j<8-drills.length*3;j++){
  const priority=scores.map((s,k)=>s/(1+blocks[k][2]-(k?5:7)))
  blocks[priority.indexOf(Math.max(...priority))][2]++
 }
 blocks.splice(2,0,...drills.map(d=>[d.index,exerciseLabel(d),3,d]))
 return blocks
}
function beginBlock(id){
 checkpoint();loop=null
 if(id===-1)return startReading()
 const part=scores[id]?suggestedPart(id):null
 const r=lastFor(id,part)
 timed=!!r&&!r.errors
 reset(id,false,part)
 if(r){
  const shift=r.errors||!pedalPass(r)||r.deviation>.15?-5:r.timed?3:0
  $('#tempo').value=Math.max(Math.round(reference(id)*.25),Math.min(Math.max(reference(id),r.tempo),r.tempo+shift))
  reset(id,false,part)
 }
}
on('history',()=>{
 const blocks=since!==null||elapsed?daily:plan()
 const filters=tr('historyFilters')
 show('<h2>'+tr('historyTitle')+'</h2><p id="sync"></p><small>'+blocks.reduce((s,b)=>s+b[2],0)+' MIN · '+(since!==null||elapsed?tr('historySessionCurrent'):tr('historySessionNext'))+'</small><p>'+blocks.map(([id,label,min])=>label+' '+min+' min').join(' · ')+'</p><p id="focus"></p><small>'+tr('historyDrillsTitle')+'</small><div id="drills"></div><small>'+tr('historyMapTitle')+'</small><p><select id="scope">'+filters.map(f=>'<option>'+f+'</option>').join('')+'</select></p><div id="map"></div><p>'+tr('historyMapCaption')+'</p><small>'+tr('historyRecentTitle')+'</small><div id="rounds"></div><a href="assets/menuet.musicxml" download>'+tr('historyDownloadXml')+'</a> <a href="assets/menuet.mid" download>'+tr('historyDownloadMid')+'</a>')
 $('#sync').textContent=tr('historyRounds',{status:statusLabel(),count:journal.length})+(localOnly?tr('historyNoStorage'):'')
 const techIdx=blocks[1]?.[0]??2
 const techLoc=localizedLesson(techIdx,lessons[techIdx])
 $('#focus').textContent=tr('historyFocusTech',{name:techLoc.name,hand:localizedPart(lessons[techIdx].hand)})+(weakNotes().length?tr('historyFocusWeak',{notes:weakNotes().map(noteName).join(', ')}):tr('historyFocusStart'))
 showDrills()
 function render(){
  const filter=$('#scope').selectedIndex
  const rows=journal.filter(r=>!filter||filter===(r.index===-1?1:r.index<4?2:[4,14,18,21,24].includes(r.index)?4:3))
  const table=stats(rows.slice(0,30))
  $('#map').replaceChildren()
  for(const [n,c] of Object.entries(table)){
   const item=document.createElement('div')
   item.style.background='hsl('+(c.wrong?Math.max(0,55-150*c.wrong/c.total):160)+' 42% 23%)'
   item.textContent=noteName(+n)+' · '+c.wrong+'/'+c.total+'\n'+tr('historyMapLine2',{oct:c.oct,hints:c.hints})
   $('#map').append(item)
  }
  if(!Object.keys(table).length)$('#map').textContent=tr('historyMapEmpty')
  $('#rounds').replaceChildren()
  for(const r of rows.slice(0,30)){
   const line=document.createElement('p')
   const rName=r.index===-1?tr('blockReading'):lessons[r.index]?(localizedLesson(r.index,lessons[r.index]).name+' '+(r.part?localizedPart(r.part):(scores[r.index]?tr('historyOldExcerpt'):localizedPart(lessons[r.index].hand)))+' · '+r.tempo+' BPM'):('#'+r.index+' · '+r.tempo+' BPM')
   line.textContent=(r.practice?tr('historyExcerpt'):'')+new Date(r.date).toLocaleString(currentLang)+' · '+rName+' · '+tr('historyErrors',{errors:r.errors})+(r.timed?tr('historyDeviation',{dev:Math.round(r.deviation*100)}):'')
   line.textContent+=pedalSummary(r)
   $('#rounds').append(line)
  }
 }
 $('#scope').onchange=render;render()
})






