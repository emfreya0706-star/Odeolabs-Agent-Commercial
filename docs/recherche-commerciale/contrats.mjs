import assert from 'node:assert/strict'
const spec={
 calculate_quote:[['lines','revision'],['amount','revision']],
 book_appointment:[['slot','consent'],['booking']],
 check_signature:[['contract','revision'],['complete','revision']],
 check_payment:[['reference','due'],['amount','currency','reference']],
 upsert_lead:[['contact','source'],['lead']]
}
const fixture=[
 ['calculate_quote',{lines:[300000],revision:2},{amount:300000,revision:2}],
 ['book_appointment',{slot:'11h',consent:true},{booking:'r2'}],
 ['check_signature',{contract:'v2',revision:2},{complete:false,revision:2}],
 ['check_payment',{reference:'p1',due:90000},{amount:90000,currency:'XOF',reference:'p1'}],
 ['upsert_lead',{contact:'c1',source:'form'},{lead:'l1'}]
]
function keys(x,fields){
 return x&&typeof x==='object'&&Object.keys(x).length===fields.length&&fields.every(k=>Object.hasOwn(x,k))
}
const positive=n=>Number.isSafeInteger(n)&&n>0
const text=x=>typeof x==='string'&&x.trim().length>0
const check={
 calculate_quote:(a,b)=>Array.isArray(a.lines)&&a.lines.length>0&&a.lines.every(positive)&&positive(a.revision)&&a.revision===b.revision&&positive(b.amount)&&a.lines.reduce((x,y)=>x+y,0)===b.amount,
 book_appointment:(a,b)=>text(a.slot)&&a.consent===true&&text(b.booking),
 check_signature:(a,b)=>text(a.contract)&&positive(a.revision)&&a.revision===b.revision&&typeof b.complete==='boolean',
 check_payment:(a,b)=>text(a.reference)&&positive(a.due)&&a.reference===b.reference&&a.due===b.amount&&b.currency==='XOF',
 upsert_lead:(a,b)=>text(a.contact)&&text(a.source)&&text(b.lead)
}
function invoke(session,name,args,resource,observation){
 if(!Object.hasOwn(spec,name)||!session.allow.includes(name)||resource!==session.tenant)return 'blocked'
 const [input,output]=spec[name]
 if(!keys(args,input))return 'blocked'
 if(!keys(observation,output)||!check[name](args,observation))return 'unknown'
 return 'ok'
}
for(const [name,args,observation] of fixture){
 const session={tenant:'S',allow:[name]}
 const call=(a=args,b=observation,t='S')=>invoke(session,name,a,t,b)
 assert.equal(call(),'ok')
 assert.equal(call({...args,tenant:'B'}),'blocked')
 assert.equal(call(args,observation,'B'),'blocked')
 assert.equal(call(args,{}),'unknown')
 for(const field of Object.keys(observation))assert.equal(call(args,{...observation,[field]:null}),'unknown')
 session.allow=[]
 assert.equal(call(),'blocked')
 console.log(JSON.stringify({name,verified:['shape','extra','scope','missing','null','revoked']}))
}
// Version immuable et mission stable, y compris si l'avenant est rejoué
const missions=new Map()
function handover(id,v,signed){
 if(!signed)return 'attente'
 if(!missions.has(id)){missions.set(id,v);return 'création'}
 if(missions.get(id)>=v)return 'ignoré'
 missions.set(id,v)
 return 'avenant'
}
const changes=[handover('d1',2,true),handover('d1',3,false),handover('d1',3,true),handover('d1',3,true),handover('d1',2,true)]
assert.deepEqual(changes,['création','attente','avenant','ignoré','ignoré'])
assert.equal(missions.size,1)
const campaign=(source,proof,allowed)=>source&&proof&&allowed?'brouillon':'bloqué'
assert.equal(campaign('public',false,true),'bloqué')
const followup=(delivered,consent,complaint)=>complaint?'humain':delivered&&consent?'proposer':'silence'
assert.equal(followup(true,false,false),'silence')
assert.equal(followup(true,true,true),'humain')
const claim=(a,b)=>a.verified&&b.verified&&a.subject===b.subject
assert.equal(claim({name:'Lou',verified:true,subject:1},{name:'Lou',verified:false,subject:1}),false)
const intake=(sources,approved)=>!approved?'brouillon':new Set(sources.filter(x=>x.active).map(x=>x.price)).size===1?'publiable':'arbitrage'
assert.equal(intake([{active:true,price:150000},{active:true,price:120000}],true),'arbitrage')
assert.equal(intake([{active:true,price:150000},{active:false,price:120000}],false),'brouillon')
console.log(JSON.stringify({changes,tests:['public','consent','incident','identity','intake']}))
