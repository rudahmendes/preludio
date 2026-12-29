const mutopia=id=>'https://www.mutopiaproject.org/cgibin/piece-info.cgi?id='+id
const archive=id=>'https://archive.org/details/'+id
function piece(level,name,genre,key,tempo,music,fingers,tip,teacher='Synthesia · G Major Music',source=''){
 lessons.push({level,name,genre,key,tempo,...music,fingers,tip,teacher,source,hand:'direita'})
}
lessons[5].level=2
piece(1,'Tema · Op. 101 n.º 1','Beyer','Parte do aluno',60,{notes:[72,74,76,74,77,76,74,72],durations:Array(8).fill(4)},'12324321','Conta quatro pulsações por nota e liga os sons.','Peters · 1895 · p. 11',archive('imslp-im-klavierspiel-op101-beyer-ferdinand'))
piece(1,'Au clair de la lune','Tradicional','Frase inicial',60,{notes:extracts[2].notes.slice(0,11),durations:extracts[2].durations.slice(0,11)},'11123213221','Solta a tecla entre os Dós repetidos. Conta a duração da última nota.')
piece(2,'Melodie · Op. 68 n.º 1','Schumann','Compassos 1–4 · voz superior',52,{notes:[76,74,72,71,69,72,71,74,72,67,79,77,76,72,71,69,67],durations:[1,1,1,1,.5,.5,.5,.5,1,1,1,1,1,1,1,1,2]},'43212435215432121','Mantém a frase ligada. A última duração inclui a pausa final.','Kullak · 1878 · p. 3',archive('album56piecespou00schu'))
piece(3,'Marcha · Op. 101 n.º 1','Gurlitt','Compassos 1–4 · voz superior',48,{notes:[78,76,74,69,69,69,74,69,74,78,76],durations:[1,1,.75,.25,.5,.5,.5,.5,.5,.5,2]},'43211121243','Distingue a nota pontuada da semicolcheia curta. O último tempo inclui uma pausa.','Schirmer · 1895 · p. 3',archive('albumleavesforyo00gurl'))
piece(3,'Russian Folksong','Beethoven','Melodia inicial',54,extracts[5],'2444244453133222','Toca as notas repetidas com ataques regulares.')
piece(3,'Gymnopédie n.º 1','Satie','Entrada melódica · uma oitava abaixo',56,{notes:[66,69,67,66,61,59,61,62],durations:[1,1,1,1,1,1,1,2]},'35432123','Ouve a descida e mantém o pulso em três.','Paris · edição de 1895 · transcrição de estudo','https://imslp.org/wiki/3_Gymnop%C3%A9dies_(Satie,_Erik)')
piece(4,'Consolation · Op. 100 n.º 13','Burgmüller','Voz superior · início',48,extracts[0],'1454545413434343','Mantém as colcheias regulares ao mudar de posição.','Mutopia · Litolff · séc. XIX',mutopia(224))
piece(4,'Aria · Caderno de Anna Magdalena','Círculo de Bach','Voz superior · início',44,extracts[4],'11134543214323','Ouve as duas notas rápidas antes de tocar.')
piece(4,'Big Bad Goblin Blues','Blues','Excerto · pista superior',72,extracts[3],'45132145124513','Conta o espaço entre as entradas sem acelerar.')
piece(5,'The Entertainer','Scott Joplin','Dois motivos · uma oitava abaixo',40,{notes:extracts[1].notes.map(n=>n-12),durations:extracts[1].durations},'452131452131','Pratica a síncope devagar e conserva a duração das notas longas.','Mutopia · edição original de 1902',mutopia(263))
const course=[6,7,5,8,11,10,9,12,13,14,15]
const passed=id=>scores[id]?solved(id,'juntas'):journal.some(r=>r.index===id&&r.timed&&!r.errors&&r.deviation<=.15)
let floorLevel=1
try{floorLevel=Math.min(5,Math.max(1,Number(localStorage.getItem('minimumLevel'))||1))}catch{}
function repertoire(){
 const pool=course.filter(id=>lessons[id].level>=floorLevel)
 return pool.find(id=>!passed(id))??pool.sort((a,b)=>difficulty(b)-difficulty(a))[0]
}
function after(id){
 const pos=course.indexOf(id)
 return pos<0?(id===4?repertoire():id+1):course[pos+1]??repertoire()
}



