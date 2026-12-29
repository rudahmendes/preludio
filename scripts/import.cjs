const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..')
const data=fs.readFileSync(path.join(root,'public','assets','menuet.mid'))
const ppq=data.readUInt16BE(12)
let p=22+data.readUInt32BE(18)
const end=p+8+data.readUInt32BE(p+4)
p+=8
function variable(){
 let v=0,b
 do{if(p>=end)throw Error('MIDI incompleto');b=data[p++];v=v*128+(b&127)}while(b&128)
 return v
}
let tick=0
const notes=[],beats=[]
while(p<end){
 tick+=variable()
 if(tick>=12*ppq)break
 const status=data[p++]
 if(status===255){p++;const size=variable();p+=size;continue}
 if(status!==144)throw Error('Evento inesperado')
 const n=data[p++],v=data[p++]
 if(v){notes.push(n);beats.push(tick/ppq)}
}
const durations=beats.map((v,i)=>(beats[i+1]??12)-v)
console.log(notes,durations)
fs.writeFileSync(path.join(root,'public','data','menuet.js'),'const menuet='+JSON.stringify({notes,durations})+'\n')
const pitch={67:'G',69:'A',71:'B',72:'C',74:'D',76:'E',78:'F',79:'G'}
let xml='<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0"><work><work-title>Menuet BWV Anh. 114, 1–4</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">'
let time=0
notes.forEach((n,j)=>{
 if(time%3===0)xml+='<measure number="'+(time/3+1)+'">'
 if(!time)xml+='<attributes><divisions>2</divisions><key><fifths>1</fifths></key><time><beats>3</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'
 xml+='<note><pitch><step>'+pitch[n]+'</step>'+(n===78?'<alter>1</alter>':'')+'<octave>'+(Math.floor(n/12)-1)+'</octave></pitch><duration>'+durations[j]*2+'</duration><type>'+(durations[j]===1?'quarter':'eighth')+'</type></note>'
 time+=durations[j]
 if(time%3===0)xml+='</measure>'
})
fs.writeFileSync(path.join(root,'public','assets','menuet.musicxml'),xml+'</part></score-partwise>')
