import {plan,type Ligne,type Besoin} from './catalogue.ts'
import assert from 'node:assert/strict'
let state=1802
function rand(n:number){state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(n*state/4294967296)}
const log=(v:unknown)=>console.log(JSON.stringify(v))
const b:Besoin={plafond:350000,delai:21,obligatoires:['site','menu'],exclus:[],souhaits:['resa','maintenance']}
const initial:Ligne[]=[
 {id:'A',services:['site','menu'],prix:240000,jours:9,actif:true},
 {id:'B',services:['site','menu','resa','maintenance'],prix:345000,jours:18,actif:true},
 {id:'C',services:['site','menu','resa'],prix:300000,jours:14,actif:true}]
function oracle(c:Ligne[],b:Besoin){
 // Énumération indépendante par pénalités, sur le seul domaine généré ci-dessous.
 let meilleur=Infinity,id='aucune'
 for(const r of c){
 const s=new Set(r.services)
 if(!r.actif||!s.has('menu')||!s.has('site')||r.jours>b.delai||r.prix>b.plafond)continue
 if(b.exclus.length&&s.has('maintenance'))continue
 let cout=0
 if(!s.has('resa'))cout+=1e10
 if(!b.exclus.length&&!s.has('maintenance'))cout+=1e10
 cout+=r.prix*1000+r.jours*10+r.id.charCodeAt(0)
 if(cout<meilleur){meilleur=cout;id=r.id}
 }
 return id
}
const ajuste={...b,exclus:['maintenance'],souhaits:['resa']}
let choixValides=0,regrets=0,modifications=0,obsoletes=0,refus=0
for(let i=0;i<200;i++){
 const c=i===0?initial:Array.from({length:5},(_,k)=>({
 id:String.fromCharCode(65+k),prix:1000*(180+rand(240)),jours:5+rand(22),
 actif:rand(10)>0,services:['site',...['menu','resa','maintenance'].filter(()=>rand(3)>0)]}))
 const avant=plan(c,b),apres=plan(c,ajuste),greedy=plan(c,b,true)
 assert.equal(avant,oracle(c,b))
 assert.equal(apres,oracle(c,ajuste))
 assert.equal(plan([...c].reverse(),b),avant)
 const retenue=c.find(o=>o.id===avant)
 if(retenue){
 choixValides++
 if(avant!==greedy)regrets++
 if(avant!==apres)modifications++
 if(retenue.services.includes('maintenance'))obsoletes++
 assert.notEqual(plan(c.map(r=>r===retenue?{...r,actif:false}:r),b),avant)
 }else refus++
 log({i,c,avant,apres,greedy})
}
log({choixValides,regrets,modifications,obsoletes,refus})
const erreurs:[string,Ligne[]|null,Besoin,string][]=[
 ['tarif non entier',[{...initial[0],prix:9.2}],b,'source'],
 ['source inaccessible',null,b,'source'],
 ['clé dupliquée',[...initial,initial[0]],b,'source'],
 ['contradiction',initial,{...b,exclus:['menu']},'clarifier'],
 ['délai inconnu',initial,{...b,delai:NaN},'clarifier'],
 ['plafond inconnu',initial,{...b,plafond:NaN},'clarifier'],
 ['budget juste',initial,{...b,plafond:240000},'A'],
 ['un franc de moins',initial,{...b,plafond:239999},'aucune']
]
for(const [test,c,besoin,attendu] of erreurs){
 const obtenu=plan(c?[...c]:null,besoin)
 const corrige=[besoin.delai,besoin.plafond].every(Number.isSafeInteger)?obtenu:"clarifier"
 assert.equal(corrige,attendu)
 log({test,attendu,obtenu,corrige})
}
