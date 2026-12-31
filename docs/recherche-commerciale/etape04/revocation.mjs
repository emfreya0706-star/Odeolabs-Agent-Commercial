import assert from 'node:assert/strict'
import {z} from 'zod'
import {Agent,run,RunState,Usage,tool,setTracingDisabled} from '@openai/agents-core'
import {entrypoint,MemorySaver,interrupt,Command} from '@langchain/langgraph'
import {generateText,tool as aiTool} from 'ai'
import {MockLanguageModelV3} from 'ai/test'
setTracingDisabled(true)
const schema=z.object({version:z.number().int(),amount:z.number().int(),target:z.string()}).strict()
const q={version:2,amount:300000,target:'C'}
const input=JSON.stringify(q)
async function openai(execute){
 let calls=0
 const model={getResponse:async()=>({usage:new Usage(),output:++calls===1?
 [{type:'function_call',name:'send_quote',arguments:input,callId:'c1',status:'completed'}]:
 [{type:'message',role:'assistant',content:[{type:'output_text',text:'fin'}],status:'completed'}]})}
 const agent=new Agent({name:'Test',model,tools:[tool({name:'send_quote',description:'simulation',parameters:schema,needsApproval:true,execute})]})
 const r=await run(agent,'devis',{maxTurns:4})
 assert.equal(r.interruptions.length,1)
 const saved=r.state.toString()
 return async ok=>{
  const s=await RunState.fromString(agent,saved)
  const [item]=s.getInterruptions()
  if(ok)s.approve(item)
  else s.reject(item)
  await run(agent,s,{maxTurns:4})
 }
}
async function graph(execute){
 const flow=entrypoint({name:'test',checkpointer:new MemorySaver()},async args=>{
  const valid=schema.parse(args)
  const accepted=interrupt(valid)
  if(accepted)return execute(valid)
  return 'refus'
 })
 const cfg={configurable:{thread_id:'S-D'}}
 await flow.invoke(q,cfg)
 const pending=await flow.getState(cfg)
 assert.equal(pending.tasks[0].interrupts.length,1)
 return ok=>flow.invoke(new Command({resume:ok}),cfg)
}
async function vercel(execute){
 let calls=0
 const model=new MockLanguageModelV3({doGenerate:async()=>({
  content:++calls===1?[{type:'tool-call',toolCallId:'c1',toolName:'send_quote',input}]:[{type:'text',text:'fin'}],
  finishReason:{unified:calls===1?'tool-calls':'stop',raw:undefined},
  usage:{inputTokens:{total:0},outputTokens:{total:0}},warnings:[]})})
 const tools={send_quote:aiTool({inputSchema:schema,needsApproval:true,execute})}
 const messages=[{role:'user',content:'devis'}]
 const r=await generateText({model,tools,messages,maxRetries:0})
 const request=r.content.find(x=>x.type==='tool-approval-request')
 assert.ok(request)
 const saved=JSON.stringify([...messages,...r.response.messages])
 return ok=>generateText({model,tools,maxRetries:0,messages:[...JSON.parse(saved),
 {role:'tool',content:[{type:'tool-approval-response',approvalId:request.approvalId,approved:ok}]}]})
}
async function simple(execute){
 const saved=JSON.stringify(schema.parse(q))
 return ok=>ok?execute(JSON.parse(saved)):'refus'
}
// Même protocole que banc.mjs, nouvelle lecture à la frontière de l'effet.
// Le modèle reste un double. Aucune opération externe.
async function authorize(read,approved,now){
 let live
 try { live=await read() } catch { return 'invérifiable' }
 if(!live||typeof live.allowed!=='boolean')return 'invérifiable'
 if(!live.allowed)return 'retiré'
 if(!Number.isFinite(live.until)||live.until<=now)return 'expiré'
 if(!Object.keys(approved).every(k=>live[k]===approved[k]))return 'périmètre modifié'
 return 'autorisé'
}
const approved={...q,org:'S',caseId:'D',action:'send_quote',owner:'agent',generation:1}
const valid={...approved,allowed:true,until:101}
const fixtures=[
 ['témoin',{},'autorisé'],['droit',{allowed:false},'retiré'],
 ['expiration',{until:100},'expiré'],['panne',null,'invérifiable'],
 ['champ absent',{allowed:undefined},'invérifiable'],
 ...Object.keys(approved).map(k=>[k,{[k]:'modifié'},'périmètre modifié'])]
for(const adapter of [simple,openai,graph,vercel]){
 for(const [name,change,expected] of fixtures){
  let reads=0,effects=0,reason,live=valid
  const read=async()=>{reads++;if(!live)throw Error('offline');return live}
  const resume=await adapter(async arg=>{
   assert.deepEqual(arg,q)
   reason=await authorize(read,approved,100)
   if(reason==='autorisé')effects++
   return reason
  })
  assert.equal(effects,0)
  live=change?{...valid,...change}:null
  await resume(true)
  assert.equal(reason,expected)
  assert.equal(reads,1)
  assert.equal(effects,Number(name==='témoin'))
  console.log(JSON.stringify({adapter:adapter.name,name,reason,reads,effects}))
 }
}
