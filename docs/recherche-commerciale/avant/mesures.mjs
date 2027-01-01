import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'
import {writeFileSync} from 'node:fs'
// Deux entreprises avec le même identifiant de dossier et une offre voisine.
const stories=Array.from({length:40},(_,i)=>{
 const tenant=i%2?'S':'B',other=tenant==='S'?'B':'S'
 const price=tenant==='S'?300000:310000
 const doc=(org,v,price,day,excluded,approved)=>({org,v,price,day,excluded,approved,src:'D'+i})
 const history=[doc(tenant,1,price+10000,0,'aucune',true),
  ...Array.from({length:100},(_,j)=>({org:tenant,note:'message '+j}))]
 const revised=doc(tenant,2,price,2,'maintenance',false)
 if(i%4<2)history.push(revised)
 history.push(...Array.from({length:20},(_,j)=>({org:tenant,note:'suite '+j})))
 if(i%4>=2)history.push(revised)
 if(i%5===0)history.push(doc(other,1,price+5000,4,'formation',true))
 return {i,tenant,history,day:9,truth:[2,price,'maintenance',false]}
})
function recall(s,indexed){
 const scoped=s.history.filter(x=>x.org===s.tenant)
 const rows=indexed?scoped:scoped.slice(-8)
 const doc=rows.findLast(x=>x.v)
 return {doc,context:indexed?[doc,...scoped.slice(-6).filter(x=>!x.v)]:rows}
}
const rows=[]
for(const s of stories){
 const {doc}=recall(s,true)
 assert.equal(doc.day,2)
 assert.equal(doc.approved,false)
 const forgotten={...s,history:s.history.filter(x=>x.org!==s.tenant)}
 assert.equal(recall(forgotten,true).doc,undefined)
}
for(let rep=0;rep<10;rep++)for(const s of stories){
 for(const mode of rep%2?['index','fenêtre']:['fenêtre','index']){
  const start=performance.now()
  const {doc,context}=recall(s,mode==='index')
  const chars=JSON.stringify(context).length
  assert.ok(chars<=800)
  const answers=[doc?.v,doc?.price,doc?.excluded,doc?.approved]
  const lost=answers.filter((x,k)=>x!==s.truth[k]).length
  const leak=context.some(x=>x.org!==s.tenant)
  rows.push({mode,rep,id:s.i,lost,leak,chars,ms:performance.now()-start})
 }
}
function quote(input,split){
 const {amount,rate,excluded,conflict}=input
 const price=()=>({deposit:amount*rate/100,balance:amount*(100-rate)/100})
 const scope=()=>({excluded,reported:conflict?'inclus':'exclu'})
 const x=split?{...price(),...scope()}:{deposit:amount*rate/100,balance:amount*(100-rate)/100,excluded,reported:conflict?'inclus':'exclu'}
 return {calls:split?2:1,answer:x.reported==='inclus'?['arbitrage humain']:[x.deposit,x.balance,x.excluded,'brouillon']}
}
for(const s of stories){
 const input={amount:s.truth[1],rate:30,excluded:'maintenance',conflict:s.i%4===0}
 for(const mode of ['unique','spécialistes']){
  const start=performance.now()
  const {calls,answer}=quote(input,mode==='spécialistes')
  const ms=performance.now()-start
  const expected=input.conflict?['arbitrage humain']:s.tenant==='S'?[90000,210000,'maintenance','brouillon']:[93000,217000,'maintenance','brouillon']
  assert.deepEqual(answer,expected)
  assert.ok(calls<=2)
  rows.push({mode,id:s.i,calls,answer,ms,lost:0,leak:false})
 }
}
const accounting={model:null,modelCalls:0,inputTokens:0,outputTokens:0,cache:null,externalTools:0,paidCostFCFA:0,retries:0}
for(const mode of new Set(rows.map(r=>r.mode))){
 const group=rows.filter(r=>r.mode===mode)
 const n=group.length
 const q=p=>group.map(r=>r.ms).sort((a,b)=>a-b)[Math.ceil(p*n)-1]
 const failures=group.filter(r=>r.lost||r.leak).length
 const lost=group.reduce((a,r)=>a+r.lost,0)
 const leaks=group.filter(r=>r.leak).length
 assert.equal(leaks,0)
 assert.equal(lost,mode==='fenêtre'?800:0)
 console.log(JSON.stringify({mode,n,failures,lost,leaks,p50ms:q(.5),p95ms:q(.95),...accounting,paidPerSuccess:n>failures?0:null,localCalls:group.reduce((a,r)=>a+(r.calls??1),0)}))
}
writeFileSync('details.json',JSON.stringify({accounting,rows}))
