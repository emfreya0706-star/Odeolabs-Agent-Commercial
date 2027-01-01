import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js'
import {tools,fixture,execute} from './domaine.mjs'
let s
const http=createServer(async(req,res)=>{
 let raw=''
 for await(const chunk of req)raw+=chunk
 const {name,args}=JSON.parse(raw)
 res.setHeader('Content-Type','application/json')
 res.end(JSON.stringify(execute(s,name,args)))
})
http.listen(0,'127.0.0.1')
await once(http,'listening')
const server=new McpServer({name:'studio-fictif',version:'1.0.0'})
const handles={}
for(const [name,inputSchema] of Object.entries(tools)){
 handles[name]=server.registerTool(name,{inputSchema},async args=>{
  const result=execute(s,name,args)
  return {content:[{type:'text',text:JSON.stringify(result)}],structuredContent:result}
 })
}
const client=new Client({name:'laboratoire',version:'1.0.0'})
const [left,right]=InMemoryTransport.createLinkedPair()
await server.connect(left);await client.connect(right)
const adapters={
 local:async(name,args)=>execute(s,name,args),
 http:async(name,args)=>{
  const res=await fetch('http://127.0.0.1:'+http.address().port,{method:'POST',body:JSON.stringify({name,args}),signal:AbortSignal.timeout(2500)})
  assert.equal(res.status,200)
  return res.json()
 },
 mcp:async(name,args)=>{
  const r=await client.callTool({name,arguments:args})
  if(r.isError)return {status:'invalid'}
  assert.deepEqual(r.structuredContent,JSON.parse(r.content[0].text))
  return r.structuredContent
 }
}
const names=async()=>(await client.listTools()).tools.map(t=>t.name).sort()
const run=async(call)=>{
 s=fixture()
 const result=[]
 async function step(name,fields,status){
  const r=await call(name,{dossier:'D',...fields})
  assert.equal(r.status,status,name+' '+JSON.stringify(fields))
  result.push(r)
  return r
 }
 const quote={version:2,target:'C'}
 const send=status=>step('send_quote',quote,status)
 assert.equal((await step('calculate_quote',{version:2},'ok')).amount,300000)
 await step('calculate_quote',{version:1},'conflict')
 await step('calculate_quote',{version:2,dossier:'étranger'},'blocked')
 await step('calculate_quote',{version:'2'},'invalid')
 await step('calculate_quote',{version:2,org:'B'},'invalid')
 s.rights.delete('send_quote');await send('blocked')
 s.rights.add('send_quote');s.approved=1;await send('blocked')
 s.approved=2;s.consent=false;await send('blocked')
 s.consent=true;s.owner='humain';await send('blocked')
 s.owner='agent';await step('send_quote',{...quote,target:'X'},'blocked')
 assert.equal(s.attempts,0)
 s.failure='lost-ack';await send('unknown');await send('confirmed')
 assert.equal(s.written,1);assert.equal(s.attempts,1)
 s=fixture();s.failure='no-proof';await send('unknown');await send('handoff')
 assert.equal(s.attempts,1);assert.equal(s.written,0)
 const book=(slot,agreed,status)=>step('book_appointment',{slot,agreed},status)
 s.choice='10h';await book('10h',true,'conflict');await book('11h',false,'blocked')
 assert.equal(s.slot,'11h')
 s.choice='11h';await book('11h',true,'ok');await book('11h',true,'confirmed')
 assert.equal(s.provider.size,1)
 const sign=(document,status)=>step('check_signature',{document},status)
 await sign('doc1','conflict')
 s.signature='cancelled';await sign('doc2','closed_unsigned')
 s.signature='completed';s.signed=['client','client'];await sign('doc2','pending')
 s.signed.push('agence');await sign('doc2','signed')
 const pay=status=>step('check_payment',{reference:'P1'},status)
 const good=s.payment
 for(const change of [{verified:false},{org:'B'},{amount:1},{currency:'EUR'},{reference:'P2'}]){
  s.payment={...good,...change};await pay('unknown')
 }
 s.payment=null;await pay('unknown');assert.equal(s.credits.size,0)
 s.payment=good;await pay('verified');await pay('verified')
 assert.deepEqual([...s.credits],[['P1',90000]])
 await step('upsert_lead',{contact:'prénom seul'},'blocked')
 for(let i=0;i<2;i++)await step('upsert_lead',{contact:'verified-C'},'ok')
 assert.equal(s.contacts.size,1)
 return result
}
try{
 s=fixture()
 assert.deepEqual(await names(),Object.keys(tools).sort())
 handles.send_quote.disable()
 assert.ok(!(await names()).includes('send_quote'))
 handles.send_quote.enable()
 assert.equal((await names()).length,6)
 const rows=[]
 for(let rep=0;rep<5;rep++){
  const order=Object.keys(adapters)
  let ref
  for(let j=0;j<3;j++){
   const mode=order[(rep+j)%3]
   const t=performance.now()
   const result=await run(adapters[mode])
   const ms=performance.now()-t
   const normalized=result.map(x=>x.status==='invalid'?{status:'invalid'}:x)
   const states=normalized.map(x=>x.status)
   if(ref)assert.deepEqual(normalized,ref)
   ref=normalized
   rows.push({rep,mode,n:states.length,ms:+ms.toFixed(3),states})
  }
 }
 console.log(JSON.stringify({node:process.version,discovery:[6,5,6],calls:rows.reduce((n,x)=>n+x.n,0),rows},null,2))
}finally{
 await client.close();await server.close();http.close();http.closeAllConnections()
}
