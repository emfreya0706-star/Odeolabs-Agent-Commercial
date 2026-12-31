import {DatabaseSync} from 'node:sqlite'
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {once} from 'node:events'

function open(file){
  const db=new DatabaseSync(file)
  db.exec('PRAGMA busy_timeout=5000')
  return db
}
if(!isMainThread){
  const {file,gate,kind,who}=workerData
  const db=open(file)
  const statement=db.prepare("UPDATE resource SET owner=? WHERE tenant='S' AND kind=? AND owner IS NULL")
  parentPort.postMessage('ready')
  Atomics.wait(gate,0,0,10000)
  const won=statement.run(who,kind).changes
  db.close()
  parentPort.postMessage(won)
}else if(process.argv[2]==='panne'){
  const db=open(process.argv[3])
  db.exec("INSERT INTO credit VALUES ('S','p1',90000)")
  db.exec("INSERT INTO intention VALUES ('mission1','inconnue')")
  // Simulateur distant, effet validé avant la réponse au processus local
  const provider=open(process.argv[3]+'.provider')
  provider.exec("INSERT INTO receipt VALUES ('mission1')")
  process.exit(71)
}else{
 const dir=mkdtempSync(tmpdir()+'/nj-')
 try{
 for(let rep=0;rep<5;rep++){
  const file=dir+'/'+rep
  let db=open(file)
  db.exec(`CREATE TABLE resource(tenant,kind,owner,PRIMARY KEY(tenant,kind));
    INSERT INTO resource VALUES ('S','10h',NULL),('S','11h',NULL),('S','stock',NULL),('B','stock',NULL);
    CREATE TABLE credit(tenant,ref,amount,PRIMARY KEY(tenant,ref));
    CREATE TABLE intention(id PRIMARY KEY,state);
    CREATE TABLE signature(party PRIMARY KEY,v);
    INSERT INTO signature VALUES ('client',2),('agence',2);
    CREATE TABLE job(id PRIMARY KEY,due,status);
    INSERT INTO job VALUES ('refus',2,'prévue'),('humain',2,'prévue'),('témoin',2,'prévue');
    UPDATE job SET status='annulée' WHERE id='refus';
    UPDATE job SET status='suspendue' WHERE id='humain'`)
  for(const kind of ['10h','stock']){
    const gate=new Int32Array(new SharedArrayBuffer(4))
    const pair=['a','b'].map(who=>new Worker(new URL(import.meta.url),{workerData:{file,gate,kind,who}}))
    const ready=await Promise.all(pair.map(w=>once(w,'message')))
    assert.deepEqual(ready,[['ready'],['ready']])
    const done=Promise.all(pair.map(w=>once(w,'message')))
    Atomics.store(gate,0,1)
    Atomics.notify(gate,0)
    const wins=(await done).flat()
    assert.deepEqual([...wins].sort(),[0,1])
    const owner=kind=>db.prepare("SELECT owner FROM resource WHERE kind=? AND tenant='S'").get(kind).owner
    const loser=wins[0]?'b':'a'
    if(kind==='10h'){
      assert.equal(owner('11h'),null)
      const book=agree=>agree?db.prepare("UPDATE resource SET owner=? WHERE tenant='S' AND kind='11h' AND owner IS NULL").run(loser).changes:0
      assert.equal(book(false),0)
      assert.equal(owner('11h'),null)
      assert.equal(book(true),1)
      assert.equal(book(true),0)
      assert.equal(owner('11h'),loser)
    }else{
      assert.equal(db.prepare("SELECT owner FROM resource WHERE tenant='B'").get().owner,null)
      assert.notEqual(owner(kind),loser)
    }
    console.log(JSON.stringify({rep,kind,wins,alternative:kind==='10h'?owner('11h'):null}))
  }
  const provider=open(file+'.provider')
  provider.exec('CREATE TABLE receipt(id)')
  assert.equal(db.prepare("SELECT count(*) n FROM signature WHERE v=2").get().n,2)
  db.close()
  const child=spawnSync(process.execPath,[fileURLToPath(import.meta.url),'panne',file])
  assert.equal(child.status,71)
  db=open(file)
  assert.equal(db.prepare("INSERT OR IGNORE INTO credit VALUES ('S','p1',90000)").run().changes,0)
  const sum=db.prepare("SELECT sum(amount) total FROM credit WHERE tenant='S'").get().total
  assert.equal(sum,90000)
  const pending=db.prepare("SELECT id FROM intention WHERE state='inconnue'").get()
  const receipt=provider.prepare("SELECT id FROM receipt WHERE id=?").get(pending.id)
  if(receipt)db.prepare("UPDATE intention SET state='reçue' WHERE id=?").run(receipt.id)
  assert.equal(db.prepare("SELECT state FROM intention").get().state,'reçue')
  const missions=provider.prepare('SELECT count(*) n FROM receipt').get().n
  assert.equal(missions,1)
  const jobs=db.prepare("SELECT id FROM job WHERE status='prévue' AND due<=?").all(2).map(j=>j.id)
  assert.deepEqual(jobs,['témoin'])
  console.log(JSON.stringify({rep,exit:child.status,sum,solde:300000-sum,missions,jobs}))
  provider.close()
  db.close()
 }
 }finally{rmSync(dir,{recursive:true,force:true})}
}
