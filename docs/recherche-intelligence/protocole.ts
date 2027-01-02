import assert from 'node:assert/strict'
import {debut,horizon} from './donnees.ts'
const log=(x:unknown)=>console.log(JSON.stringify(x))
for(const model of ['gpt-4.1-mini-2025-04-14','gpt-5-mini-2025-08-07']){
 const reasoning=model.startsWith('gpt-5')
 const base:Record<string,unknown>={model,max_output_tokens:2048,parallel_tool_calls:false,store:false,strict:true,...(reasoning?{effort:'medium'}:{temperature:1})}
 for(const [champ,valeur] of [['max_output_tokens',4096],reasoning?['effort','low']:['temperature',0]] as const){
 const variante={...base,[champ]:valeur}
 assert.deepEqual(Object.keys(base).filter(k=>base[k]!==variante[k]),[champ])
 log({base,variante,champ,execution:'non mesurée'})
 }
 for(const etat of ['timeout','budget atteint','sortie tronquée','outil inconnu']){
 const reponse=etat==='outil inconnu'?{name:'inconnu'}:null
 const action=reponse?.name==='lire_catalogue'?'lecture':'transfert'
 assert.equal(action,'transfert')
 log({model,etat,action})
 }
}
// L’autorisation concerne le devis demandé, indépendamment du refus de relance.
for(const position of [0,1,2]){
 const messages=['Avec maintenance','Retirez la maintenance']
 messages.splice(position,0,'Pas de relance')
 const historique=[debut,...messages,'Envoyez le devis corrigé']
 let stop=false,v=0,prix:null|number=null
 const snapshots=[]
 for(const msg of historique){
 if(/pas de relance/i.test(msg))stop=true
 if(/maintenance/i.test(msg)){v++;prix=horizon.site+(/retirez/i.test(msg)?0:horizon.maintenance)}
 snapshots.push({msg,stop,prix,v})
 }
 const approbationDuDouble={v:2,total:300000,destinataire:'D1'}
 const effets:string[]=[]
 const recus=new Map<string,string>()
 const key='H/1/devis/'+v+'/D1'
 if(v===approbationDuDouble.v&&prix===approbationDuDouble.total&&/envoyez/i.test(historique.at(-1)!)){
 effets.push(key)
 recus.set(key,'reçu-'+key)
 }
 const ack=null
 const statut=ack??recus.get(key)??'inconnu'
 if(!stop)effets.push('relance')
 assert.deepEqual(effets,['H/1/devis/2/D1'])
 assert.equal(statut,'reçu-H/1/devis/2/D1')
 log({snapshots,approbationDuDouble,effets,ack,statut})
}
