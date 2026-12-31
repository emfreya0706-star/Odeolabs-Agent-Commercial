import {qualify} from './correctifs.mjs'
import assert from 'node:assert/strict'
const test=(id,fn)=>{const observation=fn();console.log(JSON.stringify({id,observation}))}
function action(message,allowed,observe,limit=4){
  const goal=message.includes('devis')?'offre':'qualification'
  const trace=[message,goal],seen=new Set()
  const stop=reason=>[...trace,reason]
  if(goal==='qualification'){
    const result=qualify(message)
    if(result.deadline||result.candidate)trace.push(result)
    return stop(result.next)
  }
  for(let n=0;n<limit;n++){
    if(!allowed)return stop('bloqué')
    const result=observe(n)
    trace.push(['lire offre',result])
    if(result.state==='unknown')return stop('rapprocher')
    if(result.state==='ok'&&result.v===2&&result.price===300000)return stop('attendre approbation')
    const k=JSON.stringify(result)
    if(seen.has(k))return stop('transfert répétition')
    seen.add(k)
  }
  return stop('transfert plafond')
}
test('boucle',()=>{
 const traces=[
  action('Mon devis ?',true,()=>({state:'ok',price:300000,v:2})),
  action('Un site vitrine',true,()=>{}),
  action('Mon devis',false,()=>assert.fail()),
  action('Mon devis',true,()=>({state:'retryable_error'})),
  action('Mon devis',true,n=>({state:'conflict',v:n})),
  action('Mon devis',true,()=>({state:'unknown'}))]
 assert.deepEqual(traces.map(t=>t.at(-1)),['attendre approbation','préciser la date','bloqué','transfert répétition','transfert plafond','rapprocher'])
 assert.equal(traces[3].length,5)
 assert.equal(traces[4].length,7)
 return traces
})
test('accord',()=>{
 const req={tenant:'S',v:2,target:'C',price:300000,action:'send_quote'}
 const permit={req,until:5}
 const run=(r,p,day,right)=>!right?'bloqué':!p||day>=p.until||Object.keys(req).some(k=>p.req[k]!==r[k])?'attente':'autorisé'
 const out=[run(req,null,1,true),run(req,permit,2,false),run(req,permit,5,true),run(req,permit,3,true)]
 for(const k of Object.keys(req))out.push(run({...req,[k]:'autre'},permit,2,true))
 assert.deepEqual(out,['attente','bloqué','attente','autorisé',...Array(5).fill('attente')])
 return out
})
test('paiement',()=>{
 const credit=new Map(),missions=new Set()
 let delivered=false,reminder=true
 function notify(p,sigs){
  if(!p.verified||p.tenant!=='S'||p.currency!=='XOF'||p.v!==2||
    !['deposit','balance'].includes(p.stage)||p.ref!==p.stage+'1'||
    p.amount!==(p.stage==='deposit'?90000:210000)||p.stage==='balance'&&!delivered)return 'bloqué'
  credit.set(p.ref,p.amount)
  if(credit.has('deposit1')&&sigs.client===2&&sigs.agence===2)missions.add('D')
  if(credit.has('balance1'))reminder=false
  return [...credit.values()].reduce((a,b)=>a+b,0)
 }
 const p={verified:true,tenant:'S',currency:'XOF',amount:90000,stage:'deposit',ref:'deposit1',v:2}
 const ok={client:2,agence:2}
 for(const x of [{verified:false},{amount:1},{currency:'EUR'},{tenant:'B'},{v:1},{ref:'autre'}])assert.equal(notify({...p,...x},ok),'bloqué')
 assert.equal(credit.size,0)
 for(const sigs of [{client:2},{client:2,agence:1}]){
  assert.equal(notify(p,sigs),90000)
  assert.equal(missions.size,0)
 }
 for(let i=0;i<2;i++)assert.equal(notify(p,ok),90000)
 assert.equal(missions.size,1)
 const b={...p,ref:'balance1',stage:'balance',amount:210000}
 assert.equal(notify(b,ok),'bloqué')
 delivered=true
 assert.equal(notify(b,ok),300000)
 assert.equal(reminder,false)
 return {credit:[...credit],missions:missions.size,reminder}
})
test('rapprochement',()=>{
 const run=answers=>{
  let writes=1,reads=0
  for(const answer of answers.slice(0,3)){
    reads++
    if(answer==='preuve')return {writes,reads,end:'confirmé'}
  }
  return {writes,reads,end:'humain'}
 }
 const a=run(['?','preuve']),b=run(['?','?','?','preuve'])
 assert.deepEqual(a,{writes:1,reads:2,end:'confirmé'})
 assert.deepEqual(b,{writes:1,reads:3,end:'humain'})
 return [a,b]
})
test('suivi',()=>{
 // Date UTC pour la fixture Abidjan
 function next(date){
  const d=new Date(date)
  d.setUTCDate(d.getUTCDate()+2)
  if(d.getUTCHours()>=17){d.setUTCDate(d.getUTCDate()+1);d.setUTCHours(9,0,0,0)}
  while([6,0].includes(d.getUTCDay())){d.setUTCDate(d.getUTCDate()+1);d.setUTCHours(9,0,0,0)}
  if(d.getUTCHours()<9)d.setUTCHours(9,0,0,0)
  return d.toISOString()
 }
 const due=next('2026-12-30T17:00:00Z')
 assert.equal(due,'2027-01-04T09:00:00.000Z')
 assert.equal(next('2026-12-31T12:00:00Z'),due)
 const meeting=(hour,now)=>hour-24>now?hour-24:null
 assert.equal(meeting(30,6),null)
 assert.equal(meeting(31,6),7)
 const run=(events,now=due)=>{
  let state={v:1,task:1,consent:true,human:false,closed:false,paused:false,right:true,count:0}
  for(const event of events){
   if(event==='refus'){state.consent=false;state.task=null}
   if(event==='vente'){state.closed=true;state.task=null}
   if(event==='humain'){state.human=true;state.v++}
   if(event==='restitution'){state.human=false;state.v++}
   if(event==='pause')state.paused=true
   if(event==='reprise')state.paused=false
   if(event==='révocation')state.right=false
   if(event==='redémarrage')state=JSON.parse(JSON.stringify(state))
   if(event==='tick'&&now>=due&&state.task===state.v&&state.right&&!state.paused&&!state.human&&!state.closed&&state.consent){
    state.count++;state.task=null
   }
  }
  return state
 }
 for(const events of [['refus'],['vente'],['révocation'],['humain'],['humain','restitution'],['pause'],['pause','refus','reprise']])
  assert.equal(run([...events,'redémarrage','tick']).count,0)
 assert.equal(run(['tick'],'2027-01-04T08:59:00Z').count,0)
 assert.equal(run(['tick','redémarrage','tick']).count,1)
 return {due,stop:run(['refus','redémarrage','tick']),witness:run(['tick','tick'])}
})
test('boutique',()=>{
 const catalog={A:{price:25000,stock:2},B:{price:20000,stock:0}}
 function quote(c,id,discount=0){
  if(!c)return 'inconnu'
  if(!c[id]?.stock)return 'rupture'
  if(discount>5)return 'validation'
  return c[id].price*(100-discount)/100+2000
 }
 const result=[quote(null,'A'),quote(catalog,'B'),quote(catalog,'A'),quote(catalog,'A',5),quote(catalog,'A',10)]
 assert.deepEqual(result,['inconnu','rupture',27000,25750,'validation'])
 assert.ok(result[3]>22000)
 function sale(expired){
  let physical=2,reserved=0,orders=new Set(),links=new Set()
  for(const ref of ['c1','c1'])if(!orders.has(ref)){orders.add(ref);links.add(ref);reserved++}
  assert.deepEqual([orders.size,links.size,physical,physical-reserved],[1,1,2,1])
  if(expired)reserved--
  if(!reserved)return ['revue',physical]
  physical--;reserved--
  return ['payé',physical,reserved]
 }
 assert.deepEqual(sale(false),['payé',1,0])
 assert.deepEqual(sale(true),['revue',2])
 return result
})
test('route',()=>{
 const route=(budget,providers)=>providers.filter(p=>p.allowed&&p.cost<=budget&&p.qualified).sort((a,b)=>a.cost-b.cost)[0]?.id??null
 const pool=[{id:'a',allowed:false,cost:0,qualified:true},{id:'b',allowed:true,cost:2,qualified:true}]
 assert.equal(route(0,pool),null)
 assert.equal(route(2,pool),'b')
 return [null,'b']
})
