const $=s=>document.querySelector(s),on=(id,f)=>$('#'+id).onclick=f
const keys={},x={},white=[],black=[],canvas=$('canvas'),pen=canvas.getContext('2d',{alpha:false})
const bgCanvas=document.createElement('canvas'),bgPen=bgCanvas.getContext('2d',{alpha:false})
const stars=Array.from({length:60},()=>[Math.random(),Math.random(),Math.random()])
let canvasW=0,canvasH=0,canvasDpr=1,bgDirty=true,rafId=0,lastDrawAt=0,lastHandMarkup=''
const prevHeld=new Map()
function wakeCanvas(){
 if(!rafId&&!document.hidden)rafId=requestAnimationFrame(frame)
}
function syncCanvasSize(){
 const w=Math.max(1,Math.round(canvas.clientWidth)),h=Math.max(1,Math.round(canvas.clientHeight))
 const d=Math.min(window.devicePixelRatio||1,2)
 if(w!==canvasW||h!==canvasH||d!==canvasDpr){
  canvasW=w;canvasH=h;canvasDpr=d
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  pen.setTransform(d,0,0,d,0,0)
  bgCanvas.width=canvas.width;bgCanvas.height=canvas.height
  bgPen.setTransform(d,0,0,d,0,0)
  bgDirty=true
 }
}
function renderBg(){
 const w=canvasW,h=canvasH
 bgPen.fillStyle='#080b14'
 bgPen.fillRect(0,0,w,h)
 const g1=bgPen.createRadialGradient(w*.58,h*1.12,0,w*.58,h*1.12,Math.max(w*.65,h*.85))
 g1.addColorStop(0,'rgba(28,98,92,0.45)');g1.addColorStop(1,'rgba(28,98,92,0)')
 bgPen.fillStyle=g1;bgPen.fillRect(0,0,w,h)
 const g2=bgPen.createRadialGradient(w*.22,h*.55,0,w*.22,h*.55,Math.max(w*.55,h*.75))
 g2.addColorStop(0,'rgba(88,64,158,0.34)');g2.addColorStop(1,'rgba(88,64,158,0)')
 bgPen.fillStyle=g2;bgPen.fillRect(0,0,w,h)
 bgPen.fillStyle='rgba(206,232,255,0.22)'
 for(const [a,b,c] of stars){
  const sz=1+c*.85
  bgPen.fillRect(a*w,b*h,sz,sz)
 }
 bgPen.strokeStyle='rgba(168,189,248,0.055)'
 bgPen.lineWidth=1
 for(let j=0;j<4;j++){
  const baseY=h*(.50+j*.07)
  bgPen.beginPath()
  bgPen.moveTo(0,baseY)
  bgPen.bezierCurveTo(w*.33,baseY-h*.10,w*.66,baseY+h*.10,w,baseY-h*.02)
  bgPen.stroke()
 }
 bgPen.fillStyle='rgba(255,255,255,0.045)'
 for(let j=0;j<=white.length;j++)bgPen.fillRect(j*w/white.length,0,1,h)
 bgDirty=false
}
for(let n=36;n<=96;n++){
 const dark=[1,3,6,8,10].includes(n%12)
 x[n]=white.length+(dark?0:.5)
 ;(dark?black:white).push(n)
 const k=keys[n]=document.createElement('button')
 k.className='key'+(dark?' black':'')
 k.title=letters[n%12]+(Math.floor(n/12)-1)
 k.onpointerdown=e=>{k.setPointerCapture(e.pointerId);hit(n)}
 k.onlostpointercapture=()=>release(n)
 k.onclick=e=>{if(!e.detail)hit(n)}
 $('#keys').append(k)
}
const shortcuts={}
for(const [list,chars,width] of [[white,'asdfghjklçzxcvbnm,.',1],[black,'wetyuio p12345'.replace(' ',''),.61]]){
 list.forEach((n,j)=>{
  x[n]/=white.length
  keys[n].style.left=100*(x[n]-width/white.length/2)+'%'
  keys[n].style.width=100*width/white.length+'%'
  const ch=chars[list.filter(m=>m>=48).indexOf(n)]
  if(ch)shortcuts[ch]=n
  keys[n].textContent=letters[n%12]+(n%12===0?Math.floor(n/12)-1:'')
 })
}
let events=[],reading=false,lesson,i,errors,run,times,misses,demo=false,timed=false,muted=false,start,from=0,particles=[],activeNotes=[]
function activateNote(e,t){
 if(!e)return
 const durMs=Math.max(220,beat()*(e.len||1))
 activeNotes=activeNotes.filter(a=>a.n!==e.n)
 activeNotes.push({
  n:e.n,left:!!e.left,f:e.f||'',len:e.len||1,
  accidental:spelling(e.n,e.t||0)[1]||'',
  hitTime:t,durMs,
  endTick:e.t!=null?e.t+(e.len||1):null
 })
 wakeCanvas()
}
const now=()=>performance.now(),beat=()=>60000/$('#tempo').value
const interval=j=>beat()*(lesson.durations?.[j]??1)
function show(html){
 $('#content').innerHTML=html
 $('dialog').showModal()
}
function reset(index=lessons.indexOf(lesson),listen=false,mode){
 checkpoint();cleanTurns=0;turns=0
 prepare(index,mode||(lesson===lessons[index]?lesson.hand:suggestedPart(index)))
 reading=false;document.body.classList.remove('reading');$('#score').hidden=true;$('#reading').textContent=tr('readingBtn');$('#next').textContent=tr('continueBtn');$('#reset').onclick=()=>reset()
 for(const k of Object.values(keys))k.classList.remove('ok','bad','held','held-lh')
 prevHeld.clear()
 voices.forEach((_,n)=>stopVoice(n))
 if(lesson!==lessons[index])$('#tempo').value=lessons[index].tempo
 events=[];lesson=lessons[index];demo=listen;i=errors=run=0;times=[];misses={};particles=[];activeNotes=[]
 const loc=localizedLesson(index,lesson)
 $('#meta').textContent=loc.genre.toUpperCase()+'　 /　 '+(lesson.level?tr('levelTag',{level:lesson.level}):tr('techniqueTag'))
 $('#title').textContent=loc.name
 $('#info').textContent=loc.key+' · '+(lesson.hand==='juntas'?tr('bothHandsLabel'):tr('singleHandLabel',{hand:localizedPart(lesson.hand)}))+' · '+tr('entriesCount',{count:lesson.notes.length})
 $('#feedback').textContent=demo?tr('demoFeedback'):(timed?tr('timedPrompt'):tr('guidedPrompt'))+loc.tip
 $('#play').textContent=demo?tr('playStop'):tr('playListen')
 $('#tempo').disabled=demo
 tempoView();resetPedalScore()
 $('#guided').classList.toggle('active',!timed)
 $('#timed').classList.toggle('active',timed)
 $('#source').href=lesson.source
 $('#source').textContent=loc.teacher+(lesson.source?' ↗':'')
 roundTempo=Number($('#tempo').value);drillGoal=loop?Math.max(roundTempo,lesson.tempo):0
 review(index)
 start=now();from=0;update()
}
function update(){
 const current=demo?Math.max(0,i-1):i,row=targets(current)
 syncSheet(current);renderPedal(current)
 for(const k of Object.values(keys)){
  const e=row.find(e=>keys[e.n]===k)
  k.classList.toggle('target',!!e);k.classList.toggle('lh',!!e?.left)
  k.classList.toggle('pending',!!e&&collected.has(e.n))
  k.dataset.finger=e?.f||''
 }
 const sides=lesson.hand==='juntas'?[true,false]:[lesson.hand==='esquerda']
 $('#cue').textContent=row.length?sides.map(left=>{
  const notes=row.filter(e=>e.left===left&&!collected.has(e.n))
  return notes.length?(left?tr('cueLeft'):tr('cueRight'))+notes.map(e=>pitch(e.n)+' ('+e.f+')').join('  '):''
 }).filter(Boolean).join('\n'):tr('completed')
 const handMarkup=row.length?sides.map(left=>{
  const active=row.filter(e=>e.left===left).map(e=>e.f)
  return '<div>'+('<svg viewBox="0 0 110 120"><g transform="'+(left?'translate(110 0) scale(-1 1)':'')+'"><path stroke="#e2e8f880" fill="#ffffff12" stroke-width="2" d="M40 114 Q35 98 9 69 Q1 49 18 58 L32 72 V26 Q40 9 48 26 V55 V15 Q56 -1 64 15 V55 V22 Q72 6 80 22 V61 V39 Q88 23 96 39 V81 Q96 94 85 114"/></g>'+[13,40,56,72,88].map((a,j)=>'<circle cx="'+(left?110-a:a)+'" cy="'+[62,25,14,22,39][j]+'" r="9.5" fill="'+(active.includes(j+1)?(left?'#c4a5ff':'#5ce6c4'):'#2a3145')+'"/><text text-anchor="middle" x="'+(left?110-a:a)+'" y="'+[66,29,18,26,43][j]+'" font-size="11.5" font-weight="700" fill="'+(active.includes(j+1)?'#071814':'#e6eaf5')+'">'+(j+1)+'</text>').join('')+'</svg>')+(left?tr('partLeft'):tr('partRight'))+'</div>'
 }).join(''):''
 if(handMarkup!==lastHandMarkup){$('#hand').innerHTML=handMarkup;lastHandMarkup=handMarkup}
 $('#count').textContent=i+' / '+lesson.notes.length
 $('#progress div').style.width=100*i/lesson.notes.length+'%'
 $('#accuracy').textContent=!demo&&i+errors?Math.round(100*i/(i+errors))+'%':'—'
 $('#streak').textContent=demo?'—':tr('notesCount',{count:run})
 wakeCanvas()
}
function advance(t){
 const n=lesson.notes[i]
 if(!reducedMotion?.matches){
  for(let j=0;j<8;j++)particles.push({n,t,v:Math.random()*100+35,u:Math.random()*72-36})
 }
 collected.clear();firstAttack=0;i++;from=1;start=t;update()
}
function hit(n,v=88,eventTime=now()){
 if(demo||$('dialog').open)return
 if(finishPending)finishPending()
 if(!muted)sound(n,v,4)
 if(reading)return answer(n)
 const k=keys[n],t=eventTime,row=targets(i)
 if(!row.length)return
 if(timed&&firstAttack&&t-firstAttack>190){logAttack(true);collected.clear();firstAttack=0;errors++;run=0;misses[row[0].n]=(misses[row[0].n]||0)+1}
 if(collected.has(n))return
 const targetObj=row.filter(e=>!collected.has(e.n)).sort((a,b)=>Math.abs(a.n-n)-Math.abs(b.n-n))[0]
 const target=targetObj.n
 events.push([target,n,0]);const right=n===target
 if(k){k.classList.add(right?'ok':'bad');setTimeout(()=>k.classList.remove('ok','bad'),240)}
 if(!right){logAttack(true)
  errors++;run=0;misses[target]=(misses[target]||0)+1
  $('#feedback').textContent=tr('wrongNote',{played:noteName(n),target:noteName(target),dir:n>target?tr('dirLeft'):tr('dirRight')})
  update();return
 }
 if(!collected.size)firstAttack=t
 collected.add(n)
 activateNote(targetObj,t)
 if(collected.size<row.length){
  update();$('#feedback').textContent=timed?tr('chordTimed'):tr('chordGuided')
  return
 }
 let msg=tr('goodPrefix')+localizedLesson(lessons.indexOf(lesson),lesson).tip
 if(timed&&(i||loop&&turns&&from)){
  const previous=i?i-1:lesson.notes.length-1
  const delta=firstAttack-start-interval(previous)
  logAttack(false,delta/interval(previous))
  times.push(delta*beat()/interval(previous))
  msg=Math.abs(delta)<interval(previous)*.15?tr('onTime'):delta>0?tr('lateMsg',{ms:Math.round(Math.abs(delta))}):tr('earlyMsg',{ms:Math.round(Math.abs(delta))})
 }
 if(!timed||!(i||loop&&turns&&from))logAttack()
 assessAttack(i,firstAttack)
 const attackTime=firstAttack;run++;advance(attackTime)
 if(i===lesson.notes.length){
  endPedalAssessment(attackTime,()=>{
  if(loop){finishTurn(attackTime);return}
  record()
  const worst=Object.keys(misses).sort((a,b)=>misses[b]-misses[a])[0]
  msg=(errors?tr('repeatSlow',{note:noteName(+worst),count:misses[worst]}):tr('noErrors')+(timed?'':tr('tryTimed')))
  if(timed){
   const avg=Math.round(times.reduce((s,d)=>s+Math.abs(d),0)/times.length/beat()*100)
   msg+=tr('avgDeviation',{avg})+(avg>15?tr('slowDown'):tr('steadyPulse'))
  }
  if(!pedalPass({pedalStats}))msg=tr('pedalLowFinish',{errors})
  $('#feedback').textContent=msg
  })
  return
 }
 $('#feedback').textContent=msg
}
on('reset',()=>reset())
on('play',()=>{if(!muted&&window.AudioContext){loadPiano();ctx.resume()}reset(undefined,!demo)})
for(const m of ['guided','timed'])on(m,()=>{timed=m==='timed';reset()})
$('#tempo').oninput=()=>reset()
on('audioBtn',()=>{muted=!muted;$('#audioBtn').textContent=muted?tr('soundOff'):tr('soundOn');if(muted)voices.forEach((_,n)=>stopVoice(n))})
on('library',()=>{
 const lvls=levelsList()
 const maxLvl=lvls.at(-1)||5
 const line=id=>{
  const l=localizedLesson(id,lessons[id])
  const badge=lessons[id]?.isCustom?'<span class="custom-badge">'+tr('libraryPersonalBadge')+'</span>':''
  return '<button data-id="'+id+'"><small>'+l.genre+' · '+'100% = '+reference(id)+' BPM '+(passed(id)?' ✓':'')+badge+'</small>'+l.name+' · '+(scores[id]?modes.map(m=>(solved(id,m)?'✓ ':'')+localizedPart(m)).join(' / '):localizedPart(l.hand))+'</button>'
 }
 show('<h2>'+tr('libraryTitle')+'</h2><p>'+tr('libraryIntro')+'</p><select id="level">'+lvls.map(n=>'<option value="'+n+'" '+(n===floorLevel?'selected':'')+'>'+tr('libraryLevelOption',{n})+'</option>').join('')+'</select><button id="raise">'+tr('libraryRaiseBtn')+'</button><p>'+tr('libraryRules')+'</p>'+lvls.map(n=>{const ids=course.filter(id=>lessons[id]?.level===n);return '<h3>'+tr('libraryLevelHeading',{n})+' <span class="level-count">· '+tr('libraryLevelCount',{count:ids.length})+'</span></h3>'+ids.map(line).join('')}).join('')+'<h3>'+tr('libraryTechHeading')+'</h3>'+[0,1,2,3,4].map(line).join('')+'<a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/19673774/">'+tr('libraryPauseLink')+'</a><a target="_blank" rel="noopener" href="https://pianoadventures.com/product/adult-piano-adventures-all-in-one-course-book-1/">'+tr('libraryMethodLink')+'</a>')
 const choose=n=>{
  floorLevel=n
  try{localStorage.setItem('minimumLevel',n)}catch{}
  $('dialog').close();beginBlock(repertoire())
 }
 $('#level').onchange=e=>choose(+e.target.value)
 if(Math.max(floorLevel,lesson.level||1)>=maxLvl){
  $('#raise').disabled=true;$('#raise').textContent=tr('libraryMaxLevel')
 }
 on('raise',()=>choose(Math.min(maxLvl,Math.max(floorLevel,lesson.level||1)+1)))
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{$('dialog').close();beginBlock(+b.dataset.id)})
})
on('skip',()=>beginBlock(reading?repertoire():after(lessons.indexOf(lesson))))
on('help',()=>show(tr('helpHtml')))
document.addEventListener('keydown',e=>{if(e.target.type==='number')return;const n=shortcuts[e.key.toLowerCase()];if(n&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)hit(n)})
document.addEventListener('keyup',e=>release(shortcuts[e.key.toLowerCase()]))
let access
on('midi',async()=>{
 try{
  if(!muted&&window.AudioContext){loadPiano();ctx.resume()}
  if(!window.isSecureContext)return show(tr('midiHttpsHtml'))
  access??=await navigator.requestMIDIAccess()
  function connect(){
   const inputs=[...access.inputs.values()]
   $('#midi').textContent=inputs.length?tr('midiConnected',{count:inputs.length}):tr('midiWaiting')
   pedal(null)
   for(const port of inputs)port.onmidimessage=({data:[s,n,v],timeStamp:stamp})=>{
    if((s&240)===176&&n===64)pedal(v,stamp)
    else if((s&240)===144&&v)hit(n,v,stamp)
    else if([128,144].includes(s&240))release(n)
   }
  }
  access.onstatechange=connect;connect()
 }catch{show(tr('midiUnavailableHtml'))}
})
wireTempo();wireParts();wireSheet();on('advice',lessonAdvice);on('pedalGoal',lessonAdvice);on('touchBadge',lessonAdvice)
const themeBtn=$('#themeToggle')
function applyTheme(next){
 document.documentElement.dataset.theme=next
 if(themeBtn)themeBtn.setAttribute('aria-pressed',String(next==='light'))
 const metaTheme=document.querySelector('meta[name="theme-color"]')
 if(metaTheme)metaTheme.content=next==='light'?'#f6f3ec':'#090b10'
 try{localStorage.setItem('preludio.theme',next)}catch{}
}
if(themeBtn){
 applyTheme(document.documentElement.dataset.theme==='light'?'light':'dark')
 themeBtn.onclick=()=>applyTheme(document.documentElement.dataset.theme==='light'?'dark':'light')
}
function refreshLocalizedUI(){
 $('#audioBtn').textContent=muted?tr('soundOff'):tr('soundOn')
 if(access){
  const count=[...access.inputs.values()].length
  $('#midi').textContent=count?tr('midiConnected',{count}):tr('midiWaiting')
 }else $('#midi').textContent=tr('midiConnect')
 if(typeof physical!=='undefined'){
  $('#pedal').textContent=tr('pedalPrefix')+(physical===null?'—':physical?tr('pedalDown'):tr('pedalUp'))
 }
 if(since===null&&!elapsed)$('#session').textContent=tr('sessionIdle')
 else if(since===null)$('#session').textContent=tr('sessionResume')
 $('#sheetToggle').textContent=$('#staves').hidden?tr('sheetClosed'):tr('sheetOpen')
 if(reading){
  $('#reading').textContent=tr('readingBack')
  $('#title').textContent=tr('readingTitle')
  $('#meta').textContent=tr('readingMeta')
  $('#info').textContent=tr('readingInfo')
  $('#source').textContent=tr('readingSource')
  $('#feedback').textContent=tr('readingStartMsg')
  $('#next').textContent=i>=deck.length?tr('readingNewRound'):tr('readingShowHint')
  drawScore()
 }else if(lesson){
  const idx=lessons.indexOf(lesson)
  if(scores[idx]&&!lesson.isCustom){
   lesson.key=idx===6?tr('keyReduced'):[11,15,23,25].includes(idx)?tr('keyBassAdapted'):idx===7?tr('keyIntermediate'):tr('keyFull')
   lesson.tip=tr('pieceTipDefault')
  }
  const loc=localizedLesson(idx,lesson)
  $('#reading').textContent=tr('readingBtn')
  $('#meta').textContent=loc.genre.toUpperCase()+'　 /　 '+(lesson.level?tr('levelTag',{level:lesson.level}):tr('techniqueTag'))
  $('#title').textContent=loc.name
  $('#info').textContent=loc.key+' · '+(lesson.hand==='juntas'?tr('bothHandsLabel'):tr('singleHandLabel',{hand:localizedPart(lesson.hand)}))+' · '+tr('entriesCount',{count:lesson.notes.length})
  $('#feedback').textContent=demo?tr('demoFeedback'):(timed?tr('timedPrompt'):tr('guidedPrompt'))+loc.tip
  $('#source').textContent=loc.teacher+(lesson.source?' ↗':'')
  $('#play').textContent=demo?tr('playStop'):tr('playListen')
  $('#next').textContent=tr('continueBtn')
  tempoView();paintPedal();review(idx);update()
  page=-1;syncSheet(demo?Math.max(0,i-1):i)
 }
 if($('dialog').open)$('dialog').close()
}
const langBtn=$('#langToggle')
if(langBtn)langBtn.onclick=()=>setLang(currentLang==='pt-PT'?'en-US':'pt-PT')
applyStaticI18n()
const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
const lastIdx=journal.find(r=>r.index>=0)?.index??0
reset(lessons[lastIdx]?lastIdx:0)
if(typeof songsReady!=='undefined'){
 songsReady.then(()=>{
  if(!i&&!errors&&!demo&&!reading&&lastIdx>=100&&lessons[lastIdx])reset(lastIdx)
 })
}
if(window.ResizeObserver){
 new ResizeObserver(()=>{syncCanvasSize();wakeCanvas()}).observe($('#sky'))
}else{
 window.addEventListener('resize',()=>{syncCanvasSize();wakeCanvas()})
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeCanvas()})
$('dialog').addEventListener('close',wakeCanvas)

function syncHeldKeys(heldMap){
 for(const [n] of prevHeld){
  if(!heldMap.has(n)){
   keys[n]?.classList.remove('held','held-lh')
   prevHeld.delete(n)
  }
 }
 for(const [n,isLh] of heldMap){
  if(prevHeld.get(n)!==isLh){
   const k=keys[n]
   if(k){k.classList.add('held');k.classList.toggle('held-lh',isLh)}
   prevHeld.set(n,isLh)
  }
 }
}

const NOTE_FONT_STD='700 13.5px Inter, Segoe UI, sans-serif'
const NOTE_FONT_ACC='700 12.5px Inter, Segoe UI, sans-serif'

function drawNoteRect(cx,topY,wide,bh,radius,left,accidental,finger,alpha,isActive){
 const leftX=cx-wide/2
 const radii=isActive?[radius,radius,2,2]:radius
 if(isActive){
  pen.globalAlpha=alpha*.22
  pen.fillStyle=left?'#c4a5ff':'#5ce6c4'
  pen.beginPath();pen.roundRect(leftX-3,topY-2,wide+6,bh+2,[radius+2,radius+2,2,2]);pen.fill()
 }
 pen.globalAlpha=alpha
 if(accidental){
  pen.fillStyle=accidental==='♯'?'#f2c97d':'#ff9ec7'
  pen.beginPath();pen.roundRect(leftX,topY,wide,bh,radii);pen.fill()
  pen.strokeStyle=left?'#6d42c7':'#0b8a6e'
  pen.lineWidth=2
  pen.stroke()
 }else{
  pen.fillStyle=left?(isActive?'#a480f4':'#906ce5'):(isActive?'#4cdcb8':'#39c29f')
  pen.beginPath();pen.roundRect(leftX,topY,wide,bh,radii);pen.fill()
  pen.fillStyle=left?'#dfd0ff':'#9ef7e0'
  pen.fillRect(leftX+2,topY+bh-Math.min(4,bh),wide-4,Math.min(3,bh))
 }
 if(isActive){
  pen.fillStyle='rgba(255,255,255,0.85)'
  pen.fillRect(leftX+2,topY+bh-3,wide-4,3)
 }
 if(!isActive||bh>=20){
  pen.fillStyle='#081814'
  pen.font=accidental?NOTE_FONT_ACC:NOTE_FONT_STD
  pen.fillText((accidental||'')+finger,cx,topY+bh-Math.min(bh/2,18)+5)
 }
}

function frame(t){
 rafId=0
 if(document.hidden)return
 let duration=i?interval(i-1):loop&&turns&&from?interval(lesson.notes.length-1):beat()
 if(demo&&t-start>=duration){
  if(i===lesson.notes.length&&loop){turns++;i=0}
  if(i===lesson.notes.length){reset();return}
  else{
   const firedAt=Math.max(t-35,start+duration)
   for(const e of targets(i)){
    if(!muted)sound(e.n,88,beat()*e.len/1000*.97)
    activateNote(e,firedAt)
   }
   advance(firedAt);duration=interval(i-1)
  }
 }
 // Cap continuous high-refresh paints (120-240Hz -> ~60-72fps) while staying native on 60Hz
 if(lastDrawAt&&t-lastDrawAt<13&&!bgDirty&&demo){
  rafId=requestAnimationFrame(frame);return
 }
 lastDrawAt=t
 if(!canvasW||!canvasH)syncCanvasSize()
 if(bgDirty)renderBg()
 const w=canvasW,h=canvasH
 pen.drawImage(bgCanvas,0,0,w,h)
 if(reading){
  if(activeNotes.length)activeNotes=[]
  if(particles.length)particles=[]
  if(prevHeld.size)syncHeldKeys(new Map())
  return
 }
 const step=h/(lesson.durations?.includes(.25)?2.7:5.5),bw=Math.min(54,w/white.length*.67)
 const curTick=lesson.rows?.[i]?.[0]?.t??null
 const heldMap=new Map()
 pen.textAlign='center'
 let activeAnimating=false
 if(activeNotes.length){
  activeNotes=activeNotes.filter(a=>{
   const elapsedMs=Math.max(0,t-a.hitTime)
   const timeRem=Math.max(0,Math.min(1,1-elapsedMs/a.durMs))
   const scoreRem=!demo&&!timed&&a.endTick!=null&&curTick!=null?Math.max(0,Math.min(1,(a.endTick-curTick)/a.len)):0
   const rem=demo||timed?timeRem:Math.max(timeRem,scoreRem)
   if(rem<=0.005)return false
   if(elapsedMs<a.durMs&&(demo||timed||timeRem>scoreRem))activeAnimating=true
   heldMap.set(a.n,a.left)
   const cx=w*x[a.n],fullH=Math.max(16,step*.87*a.len),visH=Math.max(6,fullH*rem)
   const wide=a.accidental?Math.max(bw,22):bw
   const alpha=Math.min(1,.42+.58*Math.min(1,rem*3))*(cx<175&&h-visH<62?.68:1)
   drawNoteRect(cx,h-visH,wide,visH,a.accidental?4:8,a.left,a.accidental,a.f,alpha,true)
   return true
  })
 }
 syncHeldKeys(heldMap)
 const transWindow=demo||timed?duration:220
 const transRem=Math.max(0,1-(t-start)/transWindow)
 let y=h-step*from*(duration/beat())*transRem
 if(demo&&i===0)y=h-step*Math.max(0,1-(t-start)/duration)
 for(let j=i;j<lesson.notes.length&&y>0;j++){
  for(const e of targets(j)){
   if(j===i&&collected.has(e.n))continue
   const n=e.n,cx=w*x[n],bh=Math.max(16,step*.87*e.len)
   const accidental=spelling(n,e.t)[1]
   const wide=accidental?Math.max(bw,22):bw
   const alpha=Math.min(1,y/step)*(cx<185&&y<92?.22:1)
   drawNoteRect(cx,y-bh,wide,bh,accidental?4:8,e.left,accidental,e.f,alpha,false)
  }
  y-=step*interval(j)/beat()
 }
 const calm=!!reducedMotion?.matches
 particles=calm?[]:particles.filter(p=>t-p.t<550)
 if(particles.length){
  pen.fillStyle='#8ef5da'
  for(const p of particles){
   const age=Math.max(0,(t-p.t)/550)
   pen.globalAlpha=1-age
   pen.fillRect(w*x[p.n]+p.u*age,h-p.v*age,3,3)
  }
 }
 pen.globalAlpha=1
 const scrollAnimating=from>0&&transRem>0
 if(demo||scrollAnimating||activeAnimating||particles.length>0){
  rafId=requestAnimationFrame(frame)
 }
}
wakeCanvas()














