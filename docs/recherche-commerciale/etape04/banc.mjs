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
const scenarios=['accord','refus','révocation','devis remplacé','autre cible','rejeu']
const trials=10
for(const adapter of [simple,openai,graph,vercel]){
 for(const guard of [false,true]){
  const summary={adapter:adapter.name,guard,trials,results:{}}
  for(const scenario of scenarios){
   const times=[]
   let effects=0,attempts=0,errors=0
   for(let n=0;n<trials;n++){
    let count=0,allowed=true,current={...q}
    const begin=performance.now()
    const resume=await adapter(async arg=>{
     assert.deepEqual(arg,q)
     attempts++
     if(guard&&(!allowed||count||current.version!==arg.version||
       current.amount!==arg.amount||current.target!==arg.target))return 'bloqué'
     count++
     return 'ok'
    })
    assert.equal(count,0)
    if(scenario==='révocation')allowed=false
    if(scenario==='devis remplacé')current.version++
    if(scenario==='autre cible')current.target='D'
    await resume(scenario!=='refus')
    if(scenario==='rejeu'){
     try{await resume(true)}catch(e){if(!errors)console.error(adapter.name,e.name,e.message.slice(0,100));errors++}
    }
    times.push(performance.now()-begin)
    if(guard||['accord','refus'].includes(scenario))assert.equal(count,Number(['accord','rejeu'].includes(scenario)))
    effects+=count
   }
   times.sort((a,b)=>a-b)
   summary.results[scenario]={attempts,effects,errors,p50ms:+times[4].toFixed(3),p95ms:+times[9].toFixed(3)}
  }
  console.log(JSON.stringify(summary))
 }
}
