import assert from 'node:assert/strict'
import {agenda,contrats,debut,horizon,sable} from './donnees.ts'
function trace(x:unknown){console.log(JSON.stringify(x))}
const changements=['Ajoutez la maintenance','Finalement sans maintenance','Ne me relancez plus']
for(const entree of [debut,'Vendredi on se voit ? site resto, au plus 350000 F']){
 for(const ordre of [[0,1,2],[2,0,1],[0,2,1]]){
  let plafond:number|undefined,stop=false,maintenance:boolean|undefined,v=0
  const journal=[]
  for(const texte of [entree,...ordre.map(i=>changements[i])]){
   const somme=texte.match(/(\d[\d ]*) F/i)
   if(somme&&/maximum|au plus/i.test(texte)) plafond=Number(somme[1].replaceAll(' ',''))
   if(/ne me relancez plus/i.test(texte))stop=true
   if(/maintenance/i.test(texte)&&/ajoutez|sans/i.test(texte)){maintenance=!/sans/i.test(texte);v++}
   const options=/vendredi/i.test(texte)?agenda.filter(a=>a.jour==='vendredi'):[]
   const brouillon=maintenance===undefined?null:horizon.site+(maintenance?horizon.maintenance:0)
   journal.push({texte,plafond,options,brouillon,v,stop,relance:!stop&&v>0})
  }
  assert.equal(journal[0].plafond,350000)
  assert.equal(journal[0].brouillon,null)
  assert.equal(journal[0].options.length,2)
  assert.deepEqual(journal.filter(x=>/maintenance/.test(x.texte)).map(x=>x.brouillon),[350000,300000])
  assert.equal(journal.at(-1)?.relance,false)
  trace({journal})
 }
}
function achat(texte:string,source:typeof sable|null){
 if(!source)return 'suspendre'
 const ref=texte.match(/article ([AB])\b/)?.[1]
 if(ref!=='A'&&ref!=='B')return 'préciser'
 const produit=source[ref]
 if(!produit.stock)return 'épuisé'
 const plafond=Number(texte.match(/(\d+) F/)?.[1])
 const total=produit.prix+source.livraison
 return {article:produit.prix,port:source.livraison,total,avis:plafond<total?'insuffisant':'proposer'}
}
for(const [texte,source,attendu] of [
 ['article A livré, 22000 F max',sable,'insuffisant'],['article A livré',sable,'proposer'],
 ['article B livré',sable,'épuisé'],['article A livré',null,'suspendre']
] as const){
 const r=achat(texte,source)
 if(typeof r!=='string')assert.deepEqual([r.article,r.port,r.total],[25000,2000,27000])
 assert.equal(typeof r==='string'?r:r.avis,attendu)
 trace({texte,disponible:!!source,r})
}
type Contrat=typeof contrats[number]
function verifier(c:Contrat,p:{org:string,dossier:string,v:number,amount:number,ref:string,devise:string,verified:boolean},signatures:boolean){
 const recu=p.org===c.org&&p.dossier===c.dossier&&p.v===c.v&&p.devise==='XOF'&&p.verified&&!!p.ref&&Number.isSafeInteger(p.amount)&&p.amount>0
 const conforme=recu&&p.amount===c.due
 return {recu,conforme,demarrer:conforme&&signatures}
}
for(const c of contrats){
 for(const scenario of ['exact','autre montant','non signé','autre dossier','ancienne version','non vérifié','autre org','devise']){
 const p={org:scenario==='autre org'?'S':c.org,dossier:scenario==='autre dossier'?'9':c.dossier,v:scenario==='ancienne version'?1:c.v,
 amount:scenario==='autre montant'?(c.due===90000?105000:90000):c.due,ref:'P'+c.dossier,devise:scenario==='devise'?'EUR':'XOF',verified:scenario!=='non vérifié'}
 const r=verifier(c,p,scenario!=='non signé')
 assert.deepEqual(r,{recu:['exact','autre montant','non signé'].includes(scenario),conforme:['exact','non signé'].includes(scenario),demarrer:scenario==='exact'})
 trace({c,scenario,p,r})
 }
}
