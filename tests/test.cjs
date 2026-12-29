const {chromium}=require(process.env.USERPROFILE+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright')
const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert')
const root=path.resolve(__dirname,'..')
const folder=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'preludio-'))
const url='http://127.0.0.1:18587'
let server,browser
async function start(){
 server=spawn(process.execPath,[path.join(root,'server','server.cjs')],{cwd:root,env:{...process.env,PORT:'18587',DATA_DIR:folder},stdio:'inherit'})
 for(let j=0;j<40;j++){await new Promise(r=>setTimeout(r,100));try{if((await fetch(url)).ok)return}catch{}}
 throw Error('Servidor indisponível')
}
;(async()=>{
 try{
 await start()
 browser=await chromium.launch({channel:'msedge',headless:true})
 const p=await browser.newPage({viewport:{width:1280,height:850}})
 p.on('pageerror',console.error)
 await p.goto(url)
 await p.evaluate(()=>ready)
 await p.click('#session')
 await p.evaluate(async()=>{
 const port={}
 Object.defineProperty(navigator,'requestMIDIAccess',{value:async()=>({inputs:new Map([[0,port]])})})
 await document.querySelector('#midi').onclick()
 port.onmidimessage({data:[176,64,127]})
 if(!document.querySelector('#pedal').textContent.includes('pressionado'))throw Error('pedal')
 pedal(null)
 const before=plan()[0][2]
 hit(deck[0]+12);hit(deck[0]+12)
 document.querySelector('#next').click()
 for(const n of deck)hit(n)
 if(wrongOctave!==2||plan()[0][2]<=before||!weakNotes().length)throw Error('adaptação')
 let minutes=0
 for(const block of daily){minutes+=block[2];since=Date.now()-minutes*60000;tick()}
 if(minutes!==30||since!==null)throw Error('sessão')
 muted=true
 for(let j=0;j<lessons.length;j++)for(const part of scores[j]?modes:[null]){
 reset(j,false,part)
 for(let step=0;step<lesson.notes.length;step++){
 const row=targets(step)
  for(const left of [true,false]){
 const ns=row.filter(e=>e.left===left).map(e=>e.n)
 if(Math.max(...ns)-Math.min(...ns)>12)throw Error('span '+j)
 }
 if(row.some(e=>!keys[e.n]||!(e.f>=1&&e.f<=5))||new Set(row.map(e=>e.left+":"+e.f)).size!==row.length)throw Error('finger '+j)
 for(const e of row.slice().reverse())port.onmidimessage({data:[144,e.n,90]})
 if(i!==step+1)throw Error('acorde '+j)
 }
 if(i!==lesson.notes.length||errors)throw Error('notas')
 }
 })
 const totalAllRounds=await p.evaluate(()=>1+lessons.reduce((s,_,j)=>s+(scores[j]?3:1),0))
 await p.waitForFunction(n=>!busy&&journal.length===n&&!journal.some(r=>r.pending),totalAllRounds,{timeout:45000})
 await p.evaluate(()=>{
  if(plan()[2][0]!==6)throw Error('fase inicial')
  journal.unshift({index:6,part:'juntas',errors:0,timed:true,deviation:.1})
  if(plan()[2][0]!==7)throw Error('progressão')
  journal.shift()
  for(const id of course){
   const l=lessons[id]
   if(l.notes.length!==l.fingers.length||l.notes.some(n=>!keys[n])||l.durations.length!==l.notes.length)throw Error(l.name)
  }
  if(keys[69].textContent!=='A'||keys[61].textContent!=='C♯'||white.length+black.length!==61)throw Error('nomes')
  journal.unshift({index:6,part:'direita',errors:0,timed:true,deviation:.1})
  if(suggestedPart(6)!=='esquerda')throw Error('esquerda')
  journal.unshift({index:6,part:'esquerda',errors:0,timed:true,deviation:.1})
  if(suggestedPart(6)!=='juntas')throw Error('juntas')
  journal.splice(0,2)
  reset(5,false,'juntas')
 })
 await p.click('[data-part=esquerda]');await p.click('[data-part=juntas]');await p.evaluate(async()=>{
 pedal(null);muted=false
 const buffers=await Promise.all([...bank.values()])
 if(buffers.length!==21||buffers.some(b=>b.duration<.25))throw Error('samples')
 await sound(60,85,2);sustain(true);release(60)
 if(!voices.get(60)?.held)throw Error('sustain')
 sustain(false)
 if(voices.size)throw Error('release')
 if(spelling(66,0,5)!=='F♯'||spelling(66,0,14)!=='G♭')throw Error('spelling')
})
await p.click('[data-bar="2"]')
await p.click('[data-bar="3"]',{modifiers:['Shift']})
await p.evaluate((total)=>{
 if(loop.a!==2||loop.b!==3||barAt(0)!==2||barAt(lesson.rows.length-1)!==3)throw Error('intervalo')
 muted=true
 for(let r=0;r<2;r++)for(const row of lesson.rows)for(const e of row)hit(e.n)
 if(turns!==2||i!==0||journal.length!==total+2)throw Error('voltas')
},totalAllRounds)
await p.click('[data-part=esquerda]')
await p.evaluate(()=>{if(loop.b!==3||barAt(0)!==2)throw Error('mão')})
await p.click('#whole')
await p.fill('#barA','2')
await p.fill('#barB','2')
await p.click('#repeat')
await p.fill('#barA','2')
await p.evaluate(()=>{muted=false;document.querySelector('#tempo').value=140;reset()})
await p.click('#play')
await p.waitForFunction(()=>turns>0&&demo,null,{timeout:5000})
await p.evaluate(()=>{if(!voices.size||barAt(0)!==2)throw Error('demonstração')})
await p.click('#play')
await p.click('#whole')
await p.evaluate(()=>{document.querySelector('#tempo').value=52;reset()})
await p.click('[data-part=juntas]')
await p.evaluate(()=>{if(loop||barAt(0)!==1||!document.querySelector('.sounding'))throw Error('pauta');muted=false})
await p.evaluate(()=>{
 if(pedalCue(15,9)!=='down'||pedalCue(15,9.5)!=='up'||pedalCue(12,0)!=='change')throw Error('pedal por ataque')
 for(const id of course){
  if(!guidance[id]?.[1].startsWith('https://'))throw Error('dicas')
  if(!pieceProfiles[id]?.yt?.startsWith('https://www.youtube.com/watch?v='))throw Error('youtube '+id)
 }
 if(pedalCue(19,0)!=='change'||pedalCue(19,1)!=='hold'||pedalCue(18,0)!=='up'||pedalCue(21,0)!=='change'||pedalCue(24,0)!=='up'||pedalCue(25,2)!=='up'||pedalCue(25,6)!=='change')throw Error('new pedal cues')
 muted=true
 reset(11,false,'juntas')
 if(document.querySelector('#pedalGoal').dataset.state!=='change')throw Error('trocar')
 for(const e of targets(i))hit(e.n)
 if(document.querySelector('#pedalGoal').dataset.state!=='hold')throw Error('manter')
 reset(5,false,'juntas')
 if(document.querySelector('#pedalGoal').dataset.state!=='up')throw Error('soltar')
 while(barAt(i)===1)for(const e of targets(i))hit(e.n)
 hit(40)
 reset()
 const blocks=plan(),focus=blocks.find(b=>b[3])?.[3]
 if(!focus||focus.bar!==2||focus.part!=='juntas'||blocks.reduce((a,b)=>a+b[2],0)!==30)throw Error('reforço')
 startDrill(focus)
 const startBpm=roundTempo
 for(let r=0;r<2;r++)for(let j=0;j<lesson.rows.length;j++){
  start=performance.now()-interval(i?i-1:lesson.rows.length-1)
  for(const e of targets(i))hit(e.n)
 }
 if(roundTempo!==startBpm+3||solved(5,'juntas'))throw Error('aceleração '+JSON.stringify([startBpm,roundTempo,drillGoal,turns,cleanTurns,solved(5,'juntas')]))
})
await p.waitForFunction(()=>!busy&&!journal.some(r=>r.pending),null,{timeout:5000})
await p.screenshot({path:'maos.png'});await p.evaluate(()=>reset(6));await p.click('#library')
 await p.click('#raise')
 await p.evaluate(()=>{if(lesson.level!==2)throw Error('nível')})
 await p.click('#skip')
 await p.evaluate(()=>{if(lessons.indexOf(lesson)!==8)throw Error('seguinte')})
 await p.click('#extra')
 await p.click('#extra')
 await p.evaluate(()=>{if(daily.length!==2||daily[1][2]!==10)throw Error('extra')})
 await p.click('#history')
 await p.locator('dialog').screenshot({path:'evolucao.png'})
 const row=(await (await fetch(url+'/api/history')).json())[0]
 assert.equal((await fetch(url+'/api/history',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row)})).status,204)
 await new Promise(resolve=>{server.once('exit',resolve);server.kill()})
 await start()
 const q=await browser.newPage()
 await q.goto(url)
 const result=await q.evaluate(async()=>{await ready;return [journal.length,weakNotes(),plan(),stats(journal.filter(r=>r.index===-1))]})
 await q.evaluate(async()=>{
  muted=true;timed=true
  reset(14,false,'juntas')
  const slider=document.querySelector('#percent')
  slider.value=125;slider.onchange()
  if(beat()!==240)throw Error('125%')
  reset(11,false,'juntas');slider.value=100;slider.onchange()
  if(beat()!==1000)throw Error('100%')
  pedal(127);pedal(0)
  if(pedalEdges.length)throw Error('ativação')
  setLoop(1,2)
  const base=performance.now()+20
  for(let j=0;j<lesson.rows.length;j++){
   const t=base+lesson.rows[j][0].t*1000
   if(j===0)pedal(127,t-210)
   if(lesson.rows[j][0].t===3){pedal(0,t+180);pedal(127,t+320)}
   for(const e of targets(i))hit(e.n,85,t)
  }
  pedal(0,base+6000-250)
  finishPending()
  const r=journal[0]
  if(!r.practice||pedalPass(r)||!r.pedalStats.some(a=>a[3])||!r.pedalStats.some(a=>a[4]&&a[5]&&a[6])||!plan().some(b=>b[3]?.reason==='pedal'))throw Error(JSON.stringify(r.pedalStats))
  console.log(pedalSummary(r))
  pedal(0);setLoop(1,2)
  const t0=performance.now()+10,bpm=roundTempo,ms=beat()
  for(let j=0;j<lesson.rows.length;j++){
   const t=t0+lesson.rows[j][0].t*ms
   if(j===0)pedal(127,t+85)
   if(lesson.rows[j][0].t===3){pedal(0,t);pedal(127,t+85)}
   for(const e of targets(i))hit(e.n,85,t)
  }
  pedal(0,t0+ms*6);finishPending()
  if(pedalMark(journal[0])!==100)throw Error('pedal certo '+pedalSummary(journal[0]))
 })
 await q.waitForFunction(()=>!busy&&!journal.some(r=>r.pending),null,{timeout:5000})
 const saved=await (await fetch(url+'/api/history')).json()
 assert(saved.some(r=>r.pedalStats?.some(s=>s[2])))
 console.log('pedal OK')
 console.log(result);assert.equal(result[0],totalAllRounds+6);assert(result[2].some(b=>b[3]?.bar===2));assert(result[1].length)

 // Verify Custom Songs REST API (POST midiBase64 upsert, GET, frontend rendering, DELETE)
 const sampleMidi=fs.readFileSync(path.join(root,'public','assets','menuet.mid')).toString('base64')
 const songPayload={
  slug:'test-custom-song',level:3,
  name:{pt:'Estudo Personalizado',en:'Custom Study'},
  genre:{pt:'Biblioteca pessoal',en:'Personal library'},
  subtitle:{pt:'Teste API · piano solo',en:'API test · solo piano'},
  teacher:{pt:'Biblioteca pessoal',en:'Personal library'},
  tempo:88,meter:3,keySignature:'G',preferFlats:false,
  pedal:{mode:'syncopated',rule:'per-bar',pt:'Pedal por compasso.',en:'Pedal per measure.'},
  profile:{
   dyn:'p–mf',intensity:'soft',youtubeUrl:'https://www.youtube.com/watch?v=50P1PV0_4XQ',youtubeBy:'Test Pianist',
   pt:{touch:'Suave',art:'Legato',bal:'Direita em destaque.',tip:'Dica PT.',steps:['Passo 1','Passo 2']},
   en:{touch:'Soft',art:'Legato',bal:'Right hand leads.',tip:'Tip EN.',steps:['Step 1','Step 2']}
  },
  midiBase64:sampleMidi,maxBars:4
 }
 const createRes=await fetch(url+'/api/songs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(songPayload)})
 assert.equal(createRes.status,201)
 const created=await createRes.json()
 assert(created.id>=100&&created.slug==='test-custom-song')
 const upsertRes=await fetch(url+'/api/songs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...songPayload,level:4})})
 assert.equal(upsertRes.status,200)
 assert.equal((await upsertRes.json()).id,created.id)
 const cPage=await browser.newPage({viewport:{width:1280,height:850}})
 await cPage.goto(url)
 await cPage.evaluate(()=>ready)
 const customOk=await cPage.evaluate(id=>{
  reset(id,false,'juntas')
  return {
   loaded:!!lessons[id]?.isCustom,
   level:lessons[id]?.level,
   inCourse:course.includes(id),
   pedalState:document.querySelector('#pedalGoal').dataset.state,
   touchText:document.querySelector('#touchBadge').textContent
  }
 },created.id)
 assert(customOk.loaded&&customOk.level===4&&customOk.inCourse&&customOk.pedalState==='change'&&customOk.touchText.includes('p–mf'))
 const delRes=await fetch(url+'/api/songs/test-custom-song',{method:'DELETE'})
 assert.equal(delRes.status,200)
 console.log('custom songs API OK',customOk)
 }finally{server?.kill();await browser?.close()}
})()












