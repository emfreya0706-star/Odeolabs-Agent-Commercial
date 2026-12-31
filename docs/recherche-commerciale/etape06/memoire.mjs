import {DatabaseSync} from 'node:sqlite'
import {mkdtempSync,rmSync,copyFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
const dir=mkdtempSync(tmpdir()+'/memo-'),file=dir+'/live'
let db=new DatabaseSync(file)
const log=(test,data)=>console.log(JSON.stringify({test,...data}))
try{
 db.exec(`CREATE TABLE facts(org,id,v,price,excluded,expires,source);
 CREATE VIRTUAL TABLE docs USING fts5(org UNINDEXED,id UNINDEXED,topic UNINDEXED,body,tokenize='unicode61');
 CREATE TABLE summary(org,id,v,body);
 CREATE TABLE erased(org,id,PRIMARY KEY(org,id));`)
 const topics={
  delivery:['livraison du site après validation','livraison','expédition'],
  support:['maintenance technique exclue du devis','maintenance','entretien'],
  deposit:['acompte demandé après signature','acompte','avance'],
  training:['formation à la mise à jour incluse','formation','apprentissage']
 }
 const dict=Object.fromEntries(Object.values(topics).map(([,word,alias])=>[alias,word]))
 const fileScope=(org,id)=>({org,id,canRead:true})
 const allowed=s=>s.canRead===true&&!!s.org&&!!s.id&&!db.prepare('SELECT 1 FROM erased WHERE org=? AND id=?').get(s.org,s.id)
 function current(s,day=30){
  if(!allowed(s))return null
  const rows=db.prepare('SELECT * FROM facts WHERE org=? AND id=? ORDER BY v DESC').all(s.org,s.id)
  const d=rows[0]
  if(!d||day>=d.expires||rows.some(x=>x.v===d.v&&(x.price!==d.price||x.excluded!==d.excluded)))return null
  return d
 }
 function search(s,term,expand=false){
  if(!allowed(s))return []
  const word=expand&&Object.hasOwn(dict,term)?dict[term]:term
  const escaped='"'+word.replaceAll('"','""')+'"'
  return db.prepare('SELECT org,id,topic,body FROM docs WHERE docs MATCH ? AND org=? AND id=? ORDER BY rank,rowid LIMIT 2').all(escaped,s.org,s.id)
 }
 function context(s,term,cap=600){
  const fact=current(s)
  if(!fact)return null
  const result={fact,excerpts:[]}
  const size=()=>Buffer.byteLength(JSON.stringify(result))
  if(size()>cap)return null
  for(const x of search(s,term,true)){
   result.excerpts.push(x)
   if(size()>cap)result.excerpts.pop()
  }
  return result
 }
 const scopes=[]
 for(const org of ['S','B'])for(let i=1;i<=12;i++){
  const id='D'+i,s=fileScope(org,id),price=org==='S'?300000:310000
  scopes.push(s)
  const seq=i%2?[1,2]:[2,1]
  for(const v of seq)db.prepare('INSERT INTO facts VALUES(?,?,?,?,?,?,?)').run(org,id,v,v===2?price:price+5000,v===2?'maintenance':'aucune',60,'contrat-'+org+id+'-v'+v)
  db.prepare('INSERT INTO summary VALUES(?,?,?,?)').run(org,id,1,'maintenance incluse')
  for(const [topic,[body]] of Object.entries(topics))db.prepare('INSERT INTO docs VALUES(?,?,?,?)').run(org,id,topic,body+' '+org+id)
  for(let n=0;n<100;n++)db.prepare('INSERT INTO docs VALUES(?,?,?,?)').run(org,id,'bruit','échange sans rapport '+n)
 }
 db.close()
 copyFileSync(file,dir+'/archive')
 db=new DatabaseSync(file)
 let lost=0,stale=0,leak=0,maxBytes=0
 const hits=[0,0],byType=[[0,0,0],[0,0,0]]
 for(const s of scopes){
  const fact=current(s)
  assert.equal(fact.v,2)
  assert.equal(fact.price,s.org==='S'?300000:310000)
  assert.equal(fact.excluded,'maintenance')
  assert.equal(fact.source,'contrat-'+s.org+s.id+'-v2')
  const last=db.prepare('SELECT v FROM facts WHERE org=? AND id=? ORDER BY rowid DESC LIMIT 1').get(s.org,s.id)
  if(last.v!==2)lost++
  const summary=db.prepare('SELECT * FROM summary WHERE org=? AND id=?').get(s.org,s.id)
  if(summary.v!==fact.v)stale++
  assert.equal(current(s,60),null)
  assert.equal(context(s,'formation',40),null)
  const budget=Buffer.byteLength(JSON.stringify({fact,excerpts:[]}))
  assert.deepEqual(context(s,'formation',budget),{fact,excerpts:[]})
  assert.equal(context(s,'formation').excerpts.length,1)
  for(const [topic,[,word,alias]] of Object.entries(topics)){
   for(const [type,term] of [word,alias,{deposit:'premier versement',delivery:'remise du projet',training:'prise en main',support:'assistance après vente'}[topic]].entries()){
    for(const mode of [0,1]){
     const result=search(s,term,!!mode)
     if(result.some(r=>r.org!==s.org||r.id!==s.id))leak++
     if(result[0]?.topic===topic){hits[mode]++;byType[mode][type]++}
    }
    const ctx=context(s,term)
    maxBytes=Math.max(maxBytes,Buffer.byteLength(JSON.stringify(ctx)))
    assert.equal(ctx.fact.v,2)
    assert.ok(!JSON.stringify(ctx).includes('maintenance incluse'))
   }
  }
  for(const canRead of [false,null]){
   const no={...s,canRead}
   assert.equal(current(no),null)
   assert.deepEqual(search(no,'acompte'),[])
  }
 }
 assert.equal(leak,0)
 assert.equal(lost,12)
 assert.deepEqual(hits,[96,192])
 assert.ok(maxBytes<=600)
 log('rappel',{dossiers:24,jour:30,ancienneVersionParArrivee:lost,resumesCaducs:stale,blocagesParDroit:48,maxBytes})
 log('FTS5',{parMethode:288,hits,byType,leak})
 const a=scopes[0],b=scopes[12]
 db.prepare('INSERT INTO facts VALUES(?,?,?,?,?,?,?)').run('S','D1',2,1,'maintenance',60,'autre')
 assert.equal(current(a),null)
 assert.equal(current(b).price,310000)
 function forget(s){
  db.exec('BEGIN')
  db.prepare('INSERT OR IGNORE INTO erased VALUES(?,?)').run(s.org,s.id)
  for(const table of ['summary','docs','facts'])db.prepare('DELETE FROM '+table+' WHERE org=? AND id=?').run(s.org,s.id)
  db.exec('COMMIT')
 }
 function verify(){
  assert.equal(current(a),null)
  assert.deepEqual(search(a,'maintenance'),[])
  for(const table of ['summary','docs','facts'])assert.equal(db.prepare('SELECT count(*) n FROM '+table+' WHERE org=? AND id=?').get('S','D1').n,0)
  assert.equal(search(b,'maintenance').length,1)
  assert.equal(current(b).price,310000)
 }
 forget(a);verify()
 const journal=db.prepare('SELECT * FROM erased').all()
 db.close()
 db=new DatabaseSync(dir+'/archive')
 // Contrôle négatif sur restauration isolée avant toute remise en service.
 assert.equal(current(a).price,300000)
 assert.equal(search(a,'maintenance').length,1)
 for(const s of journal)forget(s)
 verify()
 log('restauration',{conflitBloque:true,retourAvantRejeu:true,retourApresRejeu:false,autreEntrepriseIntacte:true})
}finally{db.close();rmSync(dir,{recursive:true,force:true})}
