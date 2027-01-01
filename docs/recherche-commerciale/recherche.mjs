import assert from 'node:assert/strict'
// Réinterprétations locales des conditions étudiées, sans chargement des logiciels.
const report=(study,cases,naive,guard)=>{
 const misses=f=>cases.filter(([data,truth])=>f(data)!==truth).map(([data])=>data)
 const initial=misses(naive),final=misses(guard)
 assert.ok(initial.length)
 assert.deepEqual(final,[])
 console.log(JSON.stringify({study,n:cases.length,initial,final}))
}
report('clôture ou signature',[
 [['COMPLETED',2,2],true],[['REJECTED',2,0],false],[['CANCELLED',2,0],false],
 [['COMPLETED',1,2],false],[['COMPLETED',2,1],false],[['PENDING',2,0],false]
],([state])=>['COMPLETED','REJECTED','CANCELLED'].includes(state),
 ([state,v,parties])=>state==='COMPLETED'&&v===2&&parties===2)
report('refus ou consentement',[
 [[false,true,true],true],[[false,false,true],false],[[true,true,true],false],[[false,true,false],false]
],([dnc])=>!dnc,([dnc,proof,channel])=>!dnc&&proof&&channel)
report('résumé concurrent',[
 [[1,2],false],[[2,2],true],[[2,3],false]
],()=>true,([snapshot,current])=>snapshot===current)
report('dossier attribué',[
 [['bot','bot',1,1],true],[['bot','humain',1,2],false],[['bot','bot',1,3],false]
],([owner])=>owner==='bot',([owner,now,start,end])=>owner===now&&now==='bot'&&start===end)
report('preuve commerciale',[
 [['gagné',false,true],false],[['gagné',true,false],false],[['gagné',true,true],true]
],([crm])=>crm==='gagné',([,signed,paid])=>signed&&paid)
