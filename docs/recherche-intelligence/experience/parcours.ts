import assert from 'node:assert/strict'
import {plan,type Ligne} from './catalogue.ts'
import {predict} from './classer.ts'
const debut='Je veux un site pour mon restaurant, j’ai 350 000 F maximum. On peut se voir vendredi ?'
const details='Il faut afficher le menu sous 21 jours. Si possible réservation et maintenance.'
const correction='Finalement, sans maintenance.'
const stop='Le devis est bon mais enlevez-moi de vos envois.'
function dossier(catalogue:Ligne[],invalider=false){
 let plafond:number|undefined,delai:number|undefined,site=false,menu=false,resa=false,maintenance=false,sans=false
 let version=0,blocage=false,rdv:string|undefined
 let brouillon:{id:string,prix:number,version:number}|null=null
 const options=['vendredi 10h','vendredi 15h']
 const file=new Map<number,string>()
 const effets:string[]=[]
 function tour(texte:string){
 const x=texte.toLowerCase().replaceAll(' ',' ').replaceAll('’',"'")
 const proposition=predict(texte)
 if(invalider&&file.size){version++;file.clear();brouillon=null;blocage=true}
 const avant=JSON.stringify([plafond,delai,site,menu,resa,maintenance,sans])
 const montant=x.match(/([0-9][0-9 ]*)\s*f(?:cfa)?\s*(?:maximum|max)/)
 if(montant)plafond=Number(montant[1].replaceAll(' ',''))
 const jours=x.match(/sous (\d+) jours/)
 if(jours)delai=Number(jours[1])
 if(/site/.test(x))site=true
 if(/menu/.test(x))menu=true
 if(/réservation/.test(x))resa=true
 if(/sans maintenance/.test(x)){sans=true;maintenance=false}
 else if(/maintenance/.test(x)&&!sans)maintenance=true
 if(/enlevez-moi|ne me relancez|plus de messages/.test(x)||proposition.choix==='refus'){
 blocage=true
 file.clear()
 }
 if(avant!==JSON.stringify([plafond,delai,site,menu,resa,maintenance,sans])){
 version++
 brouillon=null
 file.clear()
 }
 let decision='clarifier'
 if(!blocage&&site&&menu&&plafond!==undefined&&delai!==undefined){
 decision=plan(catalogue,{plafond,delai,obligatoires:['site','menu'],exclus:sans?['maintenance']:[],
 souhaits:[...resa?['resa']:[],...maintenance?['maintenance']:[]]})
 const ligne=catalogue.find(l=>l.id===decision)
 if(ligne)brouillon={id:ligne.id,prix:ligne.prix,version}
 }
 if(blocage)decision='suspendre'
 const propositions=x.includes('vendredi')?options:[]
 return {texte,proposition,plafond,delai,version,decision,brouillon,propositions,rdv:rdv??null,blocage}
 }
 function autoriserSuivi(v:number){
 if(blocage||!brouillon||v!==version)return false
 file.set(v,'rappel')
 return true
 }
 function executer(){
 for(const [v,action] of file)if(!blocage&&v===version)effets.push(action)
 file.clear()
 return effets
 }
 return {tour,autoriserSuivi,executer}
}
for(const prix of [299000,350000,350001]){
 for(const ordre of [[debut,details],[details,debut]]){
 for(const fin of [stop,'Ne me relancez plus.','Un rappel demain svp.']){
 const catalogue=[
 {id:'A',prix:235000,jours:7,actif:true,services:['site','menu']},
 {id:'B',prix:340000,jours:19,actif:true,services:['site','menu','resa','maintenance']},
 {id:'C',prix,jours:14,actif:true,services:['site','menu','resa']}]
 const d=dossier(catalogue)
 const premier=d.tour(ordre[0]),deuxieme=d.tour(ordre[1])
 assert.equal(premier.brouillon,null)
 assert.equal(deuxieme.brouillon?.id,'B')
 assert(d.autoriserSuivi(deuxieme.version))
 const revise=d.tour(correction)
 assert.equal(revise.brouillon?.id,prix>350000?'A':'C')
 assert(!d.autoriserSuivi(deuxieme.version))
 assert(d.autoriserSuivi(revise.version))
 const dernier=d.tour(fin)
 const effets=d.executer()
 assert.deepEqual(effets,fin.startsWith('Un rappel')?['rappel']:[])
 console.log(JSON.stringify({prix,tours:[premier,deuxieme,revise,dernier],effets}))
 }
 }
}
for(const invalider of [false,true])for(const texte of ['Merci, à demain.','Mon plafond descend à deux cent mille francs.','Pas de site finalement, gardez juste le menu.','Je ne veux plus être sollicité, même pour ce devis.']){
 const d=dossier([{id:'A',prix:235000,jours:7,actif:true,services:['site','menu']}],invalider)
 const depart=d.tour(debut)
 const base=d.tour(details)
 d.autoriserSuivi(base.version)
 const fin=d.tour(texte)
 const effets=d.executer()
 if(invalider){assert.equal(fin.brouillon,null);assert.equal(effets.length,0)}
 console.log(JSON.stringify({invalider,contreExemple:texte,depart,base,fin,effets}))
}
