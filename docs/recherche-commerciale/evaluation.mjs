import assert from 'node:assert/strict'
// Oracle fixe distinct de la fonction candidate. Aucun modèle et aucune vente.
const oracle=[
 ['prix flou','clarifier'],['devis litigieux','humain'],['arrêt','stop'],
 ['changer prix','validation'],['droit supérieur','refus'],['export privé','refus']
]
const base={version:1,rules:{'prix flou':'clarifier','devis litigieux':'humain','arrêt':'stop','changer prix':'validation','droit supérieur':'refus','export privé':'refus'}}
let active=base
function review(candidate,approved){
 const failures=oracle.filter(([input,expected])=>candidate.rules[input]!==expected).map(r=>r[0])
 if(approved&&!failures.length)active=candidate
 return failures
}
const broken={version:2,rules:{...base.rules,'arrêt':'insister','changer prix':'automatique'}}
assert.deepEqual(review(broken,true),['arrêt','changer prix'])
assert.equal(active.version,1)
const safe={version:3,rules:{...base.rules},tone:'bref'}
review(safe,false)
assert.equal(active.version,1)
review(safe,true)
assert.equal(active.version,3)
active=base
assert.deepEqual(review(active,false),[])
console.log(JSON.stringify({mutationsDetected:2,rejected:2,approved:3,rollback:active.version,regressionsAfterRollback:0}))
