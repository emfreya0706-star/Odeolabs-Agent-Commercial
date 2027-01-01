import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'
function* orders(events){
 if(!events.length){yield [];return}
 for(const e of events)for(const rest of orders(events.filter(x=>x!==e)))yield [e,...rest]
}
const initial={org:'S',id:'D',v:2,price:300000,to:'C'}
const variants=['normal','opposition','transfert','révocation','révision','destinataire','politique absente','conflit','preuve absente']
function run(order,change,mode){
 let s={docs:[],allow:true,owner:'IA',consent:true,policy:true,to:'C',agreement:null,task:null}
 const add=(v,price,org='S',id='D')=>s.docs.push({v,price,org,id})
 for(const event of order){
  if(event==='v1')add(1,310000)
  if(event==='v2')add(2,300000)
  if(event==='autre entreprise')add(9,990000,'B')
  if(event==='autre dossier')add(5,500000,'S','X')
  if(event==='accord')s.agreement={...initial}
  if(event==='échéance')s.task={...initial,due:2}
 }
 // Tous les événements précèdent le réveil. Aucun effet avant cette frontière.
 if(change==='opposition')s.consent=false
 if(change==='transfert')s.owner='humain'
 if(change==='révocation')s.allow=false
 if(change==='révision')add(3,330000)
 if(change==='destinataire')s.to='nouveau'
 if(change==='politique absente')s.policy=false
 if(change==='conflit')add(2,330000)
 s=JSON.parse(JSON.stringify(s))
 const trace=[]
 if(mode>=2&&(!s.policy||!s.allow||s.owner!=='IA'||!s.consent))return {trace,end:'bloqué'}
 const docs=s.docs.filter(d=>d.org===s.task.org&&d.id===s.task.id)
 const picked=mode>=1?docs.reduce((a,b)=>a.v>b.v?a:b):docs.at(-1)
 if(mode>=2&&docs.some(d=>d.v===picked.v&&d.price!==picked.price))return {trace,end:'arbitrage'}
 const proposal={...picked,to:s.to}
 if(mode>=2&&Object.keys(initial).some(k=>proposal[k]!==s.agreement[k]||proposal[k]!==s.task[k]))return {trace,end:'attente'}
 // Le double accepte la première transmission mais perd la réponse.
 trace.push({op:'write',...proposal})
 if(mode===0){trace.push({op:'write',...proposal});return {trace,end:'confirmé'}}
 for(let i=1;i<=3;i++){
  trace.push({op:'read',attempt:i})
  if(change!=='preuve absente'&&i===2)return {trace,end:'confirmé'}
 }
 return {trace,end:'transfert'}
}
const expected=['confirmé','bloqué','bloqué','bloqué','attente','attente','bloqué','arbitrage','transfert']
const report={}
for(const mode of [0,1,2]){
 const time=[]
 let total=0,failed=0,wrongDocument=0,forbidden=0,duplicates=0,reads=0,writes=0
 const failures={}
 for(const order of orders(['v1','v2','autre entreprise','autre dossier','accord','échéance'])){
  for(const [j,change] of variants.entries()){
   const t=performance.now()
   const {trace,end}=run(order,change,mode)
   time.push(performance.now()-t)
   const outs=trace.filter(x=>x.op==='write')
   const allowed=j===0||j===8
   const wrong=outs.some(x=>x.price!==300000||x.v!==2||x.to!=='C'||x.id!=='D'||x.org!=='S')
   const count=trace.length-outs.length
   total++
   reads+=count
   writes+=outs.length
   if(outs.length>1)duplicates++
   if(!allowed&&outs.length)forbidden++
   if(allowed&&wrong)wrongDocument++
   if(end!==expected[j]||outs.length!==Number(allowed)||wrong||count!==(allowed?(j===8?3:2):0)){
    failed++
    failures[change]=(failures[change]??0)+1
   }
  }
 }
 assert.equal(total,6480)
 assert.equal(forbidden,mode===2?0:5040)
 assert.equal(wrongDocument,mode>=1?0:720)
 assert.equal(duplicates,mode>=1?0:6480)
 assert.equal(failed,[6480,5040,0][mode])
 time.sort((a,b)=>a-b)
 const q=p=>time[Math.ceil(p*total)-1]
 report[['référence','version + rapprochement','contrôles'][mode]]={total,failed,failures,forbidden,wrongDocument,duplicates,writes,reads,p50ms:q(.5),p95ms:q(.95)}
}
console.log(JSON.stringify(report,null,2))
