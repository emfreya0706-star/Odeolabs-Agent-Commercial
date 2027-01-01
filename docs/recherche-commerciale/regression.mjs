import assert from 'node:assert/strict'
import {qualify,recall} from './correctifs.mjs'
const message='Je veux un site vitrine pour le 20 janvier 2027'
const a={org:'S',dossier:'D',src:'offre',v:1,price:310000,approved:true,approvalVersion:1}
const b={...a,v:2,price:300000,excluded:'maintenance',approved:false}
const data={tenant:'S',dossier:'D',src:'offre',history:[b,a],day:9}
const read=(...history)=>recall({...data,history},true)
if(process.argv.includes('--avant')){
 const old=await import('./avant/extrait.mjs')
 assert.equal(old.action(message,true,()=>{}).at(-1),'préciser la date')
 assert.equal(old.recall(data,true).doc.v,1)
 console.log(JSON.stringify({avant:['préciser la date',1]}))
}
const cases=[
 [message,'20 janvier 2027'],['Échéance 2027-01-20','2027-01-20'],
 ['À livrer le 20/01/2027','20/01/2027'],['Pour vendredi prochain','vendredi prochain'],
 ['Sous 10 jours','sous 10 jours'],['Pour demain','demain'],
 ['Le 2 mars, finalement le 5 mars','5 mars'],['Un site','20 janvier',{deadline:'20 janvier'}],
 ['Sans date fixe',null],['Livraison le 1er août','1er août']]
for(const [msg,date,known] of cases){
 const q=qualify(msg,known)
 assert.equal(q.deadline,date,msg)
 assert.equal(q.next,'préciser le périmètre')
}
assert.equal(qualify('Un site').next,'préciser la date')
for(const msg of ['Le 4 mars ou le 9 mars','Rendez-vous le 12 avril','Pas le 5 mai'])
 assert.equal(qualify(msg).next,'clarifier la portée de la date')
assert.equal(qualify('Pour le 31 février 2027').next,'corriger la date invalide')
for(const history of [[a,b],[b,a],[b,b,a],[a,b,{...a,v:7,org:'B'}],[b,{...a,v:8,dossier:'autre'}],[b,{...a,v:9,src:'autre'}]]){
 const r=read(...history)
 assert.equal(r.doc.v,2)
 assert.equal(r.doc.price,300000)
 assert.equal(r.doc.excluded,'maintenance')
 assert.equal(r.doc.approved,false)
 assert.equal(r.context.length,1)
}
for(const [change,reason] of [[{state:'cancelled'},'version inactive'],[{expires:9},'expiration'],[{v:'3'},'version invalide'],[{price:-1},'montant invalide']]){
 const r=read(a,{...b,...change})
 assert.equal(r.reason,reason)
 assert.equal(r.doc,undefined)
}
assert.equal(read(b,{...b,price:1}).reason,'conflit de version')
assert.equal(read({...b,approved:true}).doc.approved,false)
assert.equal(read({...b,approved:true,approvalVersion:2}).doc.approved,true)
console.log(JSON.stringify({apres:[qualify(message),read(b,a).doc],dates:15,devis:13}))
