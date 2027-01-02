import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {predict,baseline,phrases,labels} from './classer.ts'
const cases:string[][]=JSON.parse(readFileSync('contrastes.json','utf8'))
assert.equal(new Set(cases.map(r=>r[1])).size,cases.length)
const data=cases.map(([attendu,texte])=>{
 assert(!phrases.includes(texte)&&labels.includes(attendu))
 return {texte,attendu,regle:baseline(texte),...predict(texte)}
})
for(const r of data)console.log(JSON.stringify(r))
for(const seuil of [-1,0,.5,.75,.9]){
 const pred=data.map(r=>seuil<0?r.regle:r.score>=seuil?r.choix:'clarifier')
 const ok=data.map((r,i)=>pred[i]===r.attendu)
 const erreurs=pred.filter((p,i)=>p!=='clarifier'&&!ok[i]).length
 const refus=data.filter(r=>r.attendu==='refus').length
 const manques=data.filter((r,i)=>r.attendu==='refus'&&!ok[i]).length
 const dangereux=data.filter((r,i)=>r.attendu==='refus'&&['rappel','devis'].includes(pred[i])).length
 const paires=Array.from({length:15},(_,i)=>ok[i*2]&&ok[i*2+1]).filter(Boolean).length
 console.log(JSON.stringify({seuil,n:data.length,correct:ok.filter(Boolean).length,erreurs,abstentions:pred.filter(x=>x==='clarifier').length,refus,manques,dangereux,paires}))
}
