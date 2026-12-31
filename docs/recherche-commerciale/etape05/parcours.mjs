import assert from 'node:assert/strict'
import {qualify} from '../correctifs.mjs'
// Événements déjà classés, seule la date est extraite du texte.
// Une proposition interne ne déclenche aucun envoi.
function next(s){
 if(s.stop)return 'annuler les relances'
 if(s.owner==='humain')return 'attendre la restitution'
 if(s.conflict)return 'transférer les preuves'
 if(s.bounced)return 'suspendre le contact'
 if(s.complaint)return 'ouvrir une réclamation humaine'
 if(s.unknown)return 'rapprocher la référence'
 if(s.delivered&&s.balance===0)return s.survey?'proposer le suivi':'clore sans relance'
 if(s.work)return s.delivered?'vérifier le solde':'attendre la livraison'
 if(s.signatures?.every(v=>v===s.version)&&s.signatures.length===2&&s.accepted===s.version){
  if(!s.depositVerified)return 'vérifier l’acompte'
  return 'préparer une mission unique'
 }
 if(s.accepted===s.version&&s.version)return 'attendre les signatures de la version courante'
 if(s.version&&s.sent===s.version)return 'attendre la décision client'
 if(s.version&&s.approved===s.version)return 'soumettre au contrôle final EVAL-17'
 if(s.version)return 'demander une validation humaine'
 if(s.meetingRequested&&!s.slotAvailable)return 'proposer un autre créneau'
 if(s.fit==='inconnu')return 'vérifier le besoin'
 if(!s.deadline)return 'préciser la date'
 if(!s.scope)return 'préciser le périmètre'
 if(s.intent==='fort')return 'préparer le devis'
 return 'vérifier l’intérêt'
}
const lead={fit:'compatible',intent:'fort',...qualify('Un site vitrine pour le 20 janvier 2027')}
const offer={...lead,scope:'site sans maintenance',version:2,approved:1,accepted:1,signatures:[1,1]}
const signed={...offer,approved:2,accepted:2,signatures:[2,2]}
const cases=[
 [lead,'préciser le périmètre'],
 [{...lead,scope:'site'},'préparer le devis'],
 [{...lead,fit:'inconnu'},'vérifier le besoin'],
 [{...lead,meetingRequested:true,slotAvailable:false},'proposer un autre créneau'],
 [offer,'demander une validation humaine'],
 [{...offer,approved:2},'soumettre au contrôle final EVAL-17'],
 [{...offer,accepted:2,crm:'gagné'},'attendre les signatures de la version courante'],
 [signed,'vérifier l’acompte'],
 [{...signed,depositVerified:true},'préparer une mission unique'],
 [{...signed,work:true,unknown:true},'rapprocher la référence'],
 [{...signed,work:true,delivered:true,balance:210000},'vérifier le solde'],
 [{...signed,work:true,delivered:true,balance:0},'clore sans relance'],
 [{...signed,work:true,delivered:true,balance:0,survey:true},'proposer le suivi'],
 [{...signed,complaint:true},'ouvrir une réclamation humaine'],
 [{...lead,bounced:true},'suspendre le contact'],
 [{...offer,approved:2,stop:true},'annuler les relances'],
 [{...offer,approved:2,owner:'humain'},'attendre la restitution'],
 [{...offer,approved:2,conflict:true},'transférer les preuves']]
for(const [i,[state,expected]] of cases.entries()){
 const selected=next(state)
 assert.equal(selected,expected)
 console.log(JSON.stringify({id:i+1,state,selected}))
}
