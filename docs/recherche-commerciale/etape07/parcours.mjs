import {DatabaseSync} from 'node:sqlite'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'

// Laboratoire hors ligne. L’intention est fournie avec le message.
// Les dates sont simulées, J0 lundi et J2 mercredi à 10 h à Abidjan.
const [,,file,mode]=process.argv
const cases=['témoin','correction','refus','humain','droit retiré','droits inconnus','acceptation','vente']
function wake(db,day){
 db.exec('BEGIN IMMEDIATE')
 const s=JSON.parse(db.prepare('SELECT data FROM dossier').get().data)
 const t=db.prepare("SELECT * FROM tasks WHERE status='prévue' AND due<=?").get(day)
 if(t){
  const reason=!s.consent?'opposition':s.owner!=='agent'?'humain':
   s.right!==true?'sans droit':s.v!==t.v||s.approved!==t.v?'périmé':
   s.accepted===t.v?'déjà accepté':'émis'
  if(reason==='émis')db.prepare('INSERT INTO outbox VALUES(?,?)').run(t.v,'Avez-vous des questions sur le devis v'+t.v+' ?')
  db.prepare('UPDATE tasks SET status=? WHERE v=?').run(reason,t.v)
 }
 db.exec('COMMIT')
}
if(file){
 const db=new DatabaseSync(file)
 if(mode!=='wake'){
  db.exec('CREATE TABLE dossier(data); CREATE TABLE tasks(v INTEGER PRIMARY KEY,due,status); CREATE TABLE outbox(v INTEGER PRIMARY KEY,body); INSERT INTO dossier VALUES(NULL)')
 }
 const s=mode==='wake'?JSON.parse(db.prepare('SELECT data FROM dossier').get().data):{consent:true,right:true,owner:'agent',v:0,log:[],meetings:[],payments:{},missions:[],signatures:[]}
  const save=()=>db.prepare('UPDATE dossier SET data=?').run(JSON.stringify(s))
  function event(type,message='',data={}){
   let result
   switch(type){
    case 'prospect':
     s.source='demande entrante B2B';s.prospects=1
     result='Bonjour, je suis l’assistant IA de Studio Horizon. Quel problème souhaitez-vous résoudre ?';break
    case 'besoin':
     Object.assign(s,data)
     result='Vos prospects ne trouvent pas vos réalisations. Je vous propose une galerie filtrable avec un formulaire de demande de devis. Qui mettra les photos à jour ?';break
    case 'autonomie':
     s.training=true
     result='Je propose une formation à votre équipe. Souhaitez-vous une démonstration mardi à 10 h, heure d’Abidjan ?';break
    case 'conflit':
     s.offered='mardi 11 h'
     result='Le créneau de 10 h vient d’être pris. Mardi à 11 h vous conviendrait-il ?';break
    case 'accordRDV':
     if(data.slot!==s.offered||!s.offered||s.meetings.length)return false
     s.meetings.push(data.slot);result='Rendez-vous confirmé pour mardi à 11 h.';break
    case 'offre':
     s.v++;s.price=data.price;s.scope=data.scope;s.approved=null;s.accepted=null;s.signatures=[]
     result='Brouillon interne v'+s.v;break
    case 'objection':
     result='Je peux retirer la maintenance et garder la formation. Est-ce bien le périmètre souhaité ?';break
    case 'valider':
     if(data.role!=='responsable'||data.v!==s.v||data.price!==s.price)return false
     s.approved=s.v;result='Validation humaine v'+s.v;break
    case 'envoyer':
     if(!s.v||s.approved!==s.v||s.right!==true||s.owner!=='agent'||!s.consent||s.sent===s.v)return false
     s.sent=s.v
     db.prepare("INSERT INTO tasks VALUES(?,2,'prévue')").run(s.v)
     result='Devis v'+s.v+' : '+s.scope+', '+s.price+' FCFA.';break
    case 'accepter':
     if(!s.v||data.v!==s.sent||s.approved!==s.v||data.v!==s.v)return false
     s.accepted=s.v;result='Accord reçu. Les deux signatures restent nécessaires.';break
    case 'signature':
     if(!s.v||data.v!==s.v||s.accepted!==s.v||!['agence','client'].includes(data.party)||s.signatures.includes(data.party))return false
     s.signatures.push(data.party);result='Signature simulée vérifiée : '+data.party;break
    case 'règlement':
     if(data.verified!==true||data.v!==s.v||s.signatures.length!==2||data.currency!=='XOF'||Object.hasOwn(s.payments,data.ref))return false
     if(data.ref==='P1'&&data.amount===90000&&!s.delivered&&s.price===300000)s.missions.push('D1')
     else if(!(data.ref==='P2'&&s.delivered&&data.amount===210000))return false
     s.payments[data.ref]=data.amount;result='Encaissement vérifié : '+data.amount;break
    case 'livraison':
     if(!s.missions.length||!data.confirmed)return false
     s.delivered=true;result='Livraison vérifiée. Solde exigible : 210 000 FCFA.';break
    case 'suivi':
     if(!s.delivered||!s.payments.P2||!data.authorized||!s.consent||s.owner!=='agent'||s.right!==true)return false
     result='Votre équipe arrive-t-elle à publier les photos et à recevoir les demandes de devis ?';break
   }
   s.log.push({type,message,result});save();return true
  }
 if(mode==='wake'){
  wake(db,2);wake(db,2)
  if(s.missions.length){
   const balance={ref:'P2',v:2,verified:true,currency:'XOF',amount:210000}
   assert.ok(!event('règlement','',balance))
   assert.ok(event('livraison','',{confirmed:true}))
   assert.ok(event('règlement','',balance))
   assert.ok(!event('règlement','',balance))
   assert.ok(!event('suivi'))
   assert.ok(event('suivi','',{authorized:true}))
   assert.equal(s.payments.P1+s.payments.P2,s.price)
  }
  db.close()
 }else{
  event('prospect','Nous sommes une entreprise de décoration à Abidjan.')
  event('besoin','Nos réalisations sont difficiles à trouver. Il nous faut un site avant le 20 janvier.',{deadline:'20 janvier',need:'galerie et devis'})
  event('autonomie','Notre équipe doit pouvoir publier elle-même.')
  event('conflit','Mardi à 10 h me convient.')
  assert.equal(s.meetings.length,0)
  assert.ok(event('accordRDV','Oui pour 11 h.',{slot:'mardi 11 h'}))
  assert.equal(s.meetings.length,1)
  event('offre','Après le rendez-vous',{scope:'galerie, formulaire, formation et maintenance',price:340000})
  assert.ok(!event('envoyer'))
  event('objection','340 000 dépasse notre budget. Nous avons déjà un prestataire de maintenance.')
  event('offre','Oui, gardez la formation.',{scope:'galerie, formulaire et formation, hors maintenance',price:300000})
  assert.ok(!event('valider','',{role:'responsable',v:1,price:340000}))
  assert.ok(event('valider','',{role:'responsable',v:2,price:300000}))
  assert.ok(event('envoyer'))
  wake(db,1)
  assert.equal(db.prepare('SELECT count(*) n FROM outbox').get().n,0)
  if(mode==='correction'){
   event('offre','Ajouter une page pour les professionnels',{scope:'périmètre à revoir',price:null})
   assert.ok(!event('envoyer'))
  }
  if(mode==='refus')s.consent=false
  if(mode==='humain')s.owner='humain'
  if(mode==='droit retiré')s.right=false
  if(mode==='droits inconnus')s.right=null
  if(['acceptation','vente'].includes(mode))assert.ok(event('accepter','OK pour v2',{v:2}))
  if(mode==='vente'){
   const p={verified:true,currency:'XOF',amount:90000,ref:'P1',v:2}
   event('signature','',{party:'client',v:2})
   assert.ok(!event('règlement','',p))
   event('signature','',{party:'agence',v:2})
   assert.ok(!event('règlement','Capture client',{...p,verified:false}))
   assert.ok(event('règlement','',p))
   assert.ok(!event('règlement','',p))
   assert.equal(s.price-s.payments.P1,210000)
   assert.equal(s.missions.length,1)
  }
  save()
  process.exit(71)
 }
}else{
 const dir=mkdtempSync(tmpdir()+'/nj07-')
 try{
  for(const [i,name] of cases.entries()){
   const path=dir+'/'+i
   function child(stage,code){
    const r=spawnSync(process.execPath,[process.argv[1],path,stage])
    assert.equal(r.status,code,r.stderr.toString())
   }
   child(name,71);child('wake',0)
   const db=new DatabaseSync(path)
   const status=db.prepare('SELECT status FROM tasks').get().status
   const reminders=db.prepare('SELECT count(*) n FROM outbox').get().n
   assert.equal(status,['émis','périmé','opposition','humain','sans droit','sans droit','déjà accepté','déjà accepté'][i])
   assert.equal(reminders,Number(i===0))
   const state=JSON.parse(db.prepare('SELECT data FROM dossier').get().data)
   assert.equal(state.deadline,'20 janvier')
   assert.equal(state.signatures.length===2,name==='vente')
   console.log(JSON.stringify({name,status,reminders,prospects:state.prospects,appointments:state.meetings.length,signed:Number(state.signatures.length===2),received:Object.values(state.payments).reduce((a,b)=>a+b,0),missions:state.missions.length,log:name==='vente'?state.log:undefined}))
   db.close()
  }
 }finally{rmSync(dir,{recursive:true,force:true})}
}
