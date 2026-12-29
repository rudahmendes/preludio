const http=require('node:http'), fs=require('node:fs'),path=require('node:path')
const {DatabaseSync}=require('node:sqlite')
const dir=process.env.DATA_DIR||'data'
fs.mkdirSync(dir,{recursive:true})
const db=new DatabaseSync(path.join(dir,'preludio.sqlite'))
db.exec('CREATE TABLE IF NOT EXISTS rounds(id TEXT PRIMARY KEY,stamp INTEGER,body TEXT);CREATE INDEX IF NOT EXISTS recent ON rounds(stamp DESC)')
const insert=db.prepare('INSERT OR IGNORE INTO rounds VALUES(?,?,?)')
const files=['i18n.js','tempo.js','pedal-score.js','adaptive.js','advice.js','notation.js','samples.js','vexflow.js','hands.js','scores.js','course.js','extracts.js','index.html','style.css','engine.js','menuet.js','practice.js','app.js','reading.js','progress.js','menuet.mid','menuet.musicxml']
const integer=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max
function valid(r){
 return r&&(r.part===undefined||['direita','esquerda','juntas'].includes(r.part))&&typeof r.id==='string'&&/^[a-z0-9-]{8,80}$/i.test(r.id)&&integer(r.date,Date.now()+86400000)&&
 (r.index===-1||integer(r.index,63))&&integer(r.errors,100000)&&integer(r.tempo,250)&&typeof r.timed==='boolean'&&
 (r.deviation===null||Number.isFinite(r.deviation)&&r.deviation>=0)&&
 (r.practice===undefined||r.practice===true)&&(r.goal===undefined||integer(r.goal,250))&&
 (r.pedalStats===undefined||Array.isArray(r.pedalStats)&&r.pedalStats.length<=256&&r.pedalStats.every(s=>Array.isArray(s)&&s.length===9&&s.every(n=>integer(n,100000))))&&
 (r.bars===undefined||Array.isArray(r.bars)&&r.bars.length<=256&&r.bars.every(b=>Array.isArray(b)&&b.length===5&&b.every(n=>integer(n,100000000))))&&
 Array.isArray(r.events)&&r.events.length<=10000&&r.events.every(e=>Array.isArray(e)&&e.length===3&&e.every(n=>integer(n,127)))
}
http.createServer(async(req,res)=>{
 function send(code,body='',type='text/plain'){
  res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
  res.end(body)
 }
 try{
  const file=req.url==='/'?'index.html':req.url.slice(1)
  if(files.includes(file)&&['GET','HEAD'].includes(req.method))return send(200,fs.readFileSync(path.join(__dirname,file)),{js:'text/javascript',html:'text/html; charset=utf-8',css:'text/css',mid:'audio/midi',musicxml:'application/vnd.recordare.musicxml+xml'}[file.split('.')[1]])
  if(req.url!=='/api/history')return send(404)
  if(req.method==='GET')return send(200,'['+db.prepare('SELECT body FROM rounds ORDER BY stamp DESC LIMIT 1000').all().map(row=>row.body).join(',')+']','application/json')
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return send(403)
  let raw=''
  for await(const chunk of req){raw+=chunk;if(raw.length>256000)return send(413)}
  const r=JSON.parse(raw)
  if(!valid(r))return send(400)
  insert.run(r.id,r.date,JSON.stringify(r))
  send(204)
 }catch(e){if(!(e instanceof SyntaxError))console.error(e);send(e instanceof SyntaxError?400:500)}
}).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1')







