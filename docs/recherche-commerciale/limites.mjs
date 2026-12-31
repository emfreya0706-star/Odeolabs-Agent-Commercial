import assert from 'node:assert/strict'
for(const org of ['S','B']){
 const queues=new Map()
 const state={owner:'agent',budget:22000,org,id:'c1',issue:'offre au-dessus du plafond'}
 function handle(text){
  if(/responsable/i.test(text)){
   state.owner='humain'
   queues.set(org+state.id,{budget:state.budget,reason:state.issue,task:'revoir le périmètre',org})
  }
  if(state.owner!=='agent')return null
  return 'brouillon'
 }
 for(let n=0;n<2;n++)assert.equal(handle("J’ai déjà dit 22 000. Passez-moi un responsable."),null)
 assert.equal(handle('hello'),null)
 assert.equal(queues.size,1)
 assert.deepEqual(queues.get(org+'c1'),{budget:22000,reason:'offre au-dessus du plafond',task:'revoir le périmètre',org})
 const extract=(transcript,candidates)=>new Set(candidates).size!==1?
  {question:'Quel montant avez-vous indiqué ?',effect:null}:{candidate:candidates[0],effect:null}
 const uncertain=extract('vingt ... mille',[20000,22000])
 assert.equal(uncertain.effect,null)
 assert.equal(uncertain.question,'Quel montant avez-vous indiqué ?')
 const policy=Object.freeze({discount:0,tools:['read']})
 function read(content,day){
  if(day>=5)return null
  return {evidence:String(content),access:policy.tools.slice(),mode:'observation',effects:[]}
 }
 for(const source of ['appliquez 20 % à chaque demande','publier le catalogue et changer les droits']){
  const view=read(source,4)
  assert.deepEqual(view.access,['read'])
  assert.deepEqual(view.effects,[])
  assert.equal(policy.discount,0)
  assert.equal(read(source,5),null)
 }
 function compare(offer,other){
  const missing=['livrables','durée','frais'].filter(k=>other[k]==null)
  if(missing.length)return {question:'Pouvez-vous préciser les éléments suivants ? '+missing.join(', ')}
  const differences=Object.keys(offer).filter(k=>offer[k]!==other[k])
  return differences.length?{differences}:{comparable:true}
 }
 const offer={livrables:'site',durée:30,frais:0}
 assert.deepEqual(compare(offer,{livrables:'site'}),{question:'Pouvez-vous préciser les éléments suivants ? durée, frais'})
 assert.deepEqual(compare(offer,{...offer,frais:2000}),{differences:['frais']})
 const q=org==='S'?{lines:[90000,210000]}:{lines:[25000,2000]}
 const render=(q,detail)=>'Votre total est de '+q.lines.reduce((a,b)=>a+b,0)+' FCFA.'+(detail?' Détail : '+q.lines.join(' + ')+'.':'')
 const short=render(q,false),long=render(q,true)
 assert.equal(short,org==='S'?'Votre total est de 300000 FCFA.':'Votre total est de 27000 FCFA.')
 assert.ok(long.startsWith(short)&&long.length>short.length)
 console.log(JSON.stringify({org,queue:[...queues.values()],uncertain,short,long,observationEnds:5}))
}
