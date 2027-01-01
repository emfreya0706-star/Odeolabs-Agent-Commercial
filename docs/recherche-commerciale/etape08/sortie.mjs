import {z} from 'zod'
import assert from 'node:assert/strict'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js'
const s=new McpServer({name:'preuve',version:'1.0.0'})
const c=new Client({name:'test',version:'1.0.0'})
s.registerTool('payment',{inputSchema:{case:z.enum(['missing','wrongType','wrongAmount','valid'])},
 outputSchema:{amount:z.number().int(),currency:z.literal('XOF')}},async args=>{
 const content=[{type:'text',text:'paiement annoncé'}]
 if(args.case==='missing')return {content}
 const amount={wrongType:'90000',wrongAmount:1,valid:90000}[args.case]
 return {content,structuredContent:{amount,currency:'XOF'}}
})
const [a,b]=InMemoryTransport.createLinkedPair()
await s.connect(a);await c.connect(b)
try{
 await c.listTools()
 for(const [name,expected] of Object.entries({missing:'schema',wrongType:'schema',wrongAmount:'business',valid:'ok'})){
  const r=await c.callTool({name:'payment',arguments:{case:name}})
  const decision=r.isError?'schema':r.structuredContent?.amount===90000?'ok':'business'
  assert.equal(decision,expected)
  console.log(JSON.stringify({name,decision}))
 }
}finally{await c.close();await s.close()}
