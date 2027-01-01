import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {DatabaseSync} from 'node:sqlite'
import {fileURLToPath} from 'node:url'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {z} from 'zod'
const dir=mkdtempSync(tmpdir()+'/mcp08-'),file=dir+'/test.db'
const db=new DatabaseSync(file)
db.exec("CREATE TABLE rights(org PRIMARY KEY,active);INSERT INTO rights VALUES('S',1),('B',1);CREATE TABLE receipts(org,dossier,version,PRIMARY KEY(org,dossier,version))")
const count=org=>db.prepare('SELECT count(*) n FROM receipts WHERE org=?').get(org).n
const live=new Set()
async function connect(org,failure='none'){
 const c=new Client({name:'test',version:'1.0.0'})
 const t=new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL('serveur.mjs',import.meta.url)),file,org,failure],env:{},stderr:'ignore'})
 await c.connect(t);live.add(c)
 const reply=z.object({status:z.enum(['blocked','confirmed','unknown','created','existing']),org:z.literal(org),version:z.literal(2)}).strict()
 return {async call(name){
  let r
  try{r=await c.callTool({name,arguments:{dossier:'D',version:2}},undefined,{timeout:5000})}
  catch(e){if(e.code===-32000)return 'disconnected';throw e}
  const check=reply.safeParse(r.structuredContent)
  return r.isError||!check.success?'unknown':check.data.status
 },async list(){return (await c.listTools()).tools.map(t=>t.name)}}
}
try{
 const s=await connect('S'),b=await connect('B')
 assert.ok((await s.list()).includes('send_quote'))
 db.exec("UPDATE rights SET active=0 WHERE org='S'")
 assert.equal(await s.call('send_quote'),'blocked')
 assert.equal(count('S'),0)
 db.exec("UPDATE rights SET active=1 WHERE org='S'")
 for(const failure of ['before','after','malformed']){
  db.exec('DELETE FROM receipts')
  const a=await connect('S',failure)
  const status=await a.call('send_quote')
  assert.equal(status,failure==='malformed'?'unknown':'disconnected')
  const recovery=await connect('S')
  const proof=await recovery.call('check_quote')
  assert.equal(proof,failure==='before'?'unknown':'confirmed')
  assert.equal(count('S'),failure==='before'?0:1)
  assert.equal(await b.call('check_quote'),'unknown')
  console.log(JSON.stringify({failure,status,proof,action:proof==='unknown'?'transfert':'terminé',effects:count('S')}))
 }
 db.exec('DELETE FROM receipts')
 const other=await connect('S')
 for(let n=0;n<10;n++){
  db.exec('DELETE FROM receipts')
  const pair=await Promise.all([s.call('send_quote'),other.call('send_quote')])
  assert.deepEqual(pair.sort(),['created','existing'])
  assert.equal(count('S'),1)
 }
 assert.equal(await b.call('send_quote'),'created')
 assert.equal(count('B'),1)
 assert.equal(count('S'),1)
 console.log(JSON.stringify({concurrentPairs:10,receiptsPerPair:1,revocation:'blocked',separateOrganizations:true}))
}finally{
 await Promise.allSettled([...live].map(c=>c.close()))
 db.close();rmSync(dir,{recursive:true,force:true})
}
