import {z} from 'zod'
import {agenda,contrats} from './donnees.ts'
import assert from 'node:assert/strict'
import {Agent,run,Usage,tool,setTracingDisabled,RunState} from '@openai/agents-core'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js'
import {createServer} from 'node:http'
import {once} from 'node:events'
setTracingDisabled(true)
const schema=z.object({slotId:z.string().min(1)}).strict()
let choix='V2',libre=true,droit=true
const reservations=new Map<string,string>()
function reserver(input:unknown){
 const a=schema.safeParse(input)
 if(!a.success)return 'invalide'
 if(!droit||choix!==a.data.slotId)return 'refus'
 const key='H/2/'+choix
 if(reservations.has(key))return reservations.get(key)!
 if(!libre||!agenda.some(x=>x.slotId===choix))return 'conflit'
 libre=false
 reservations.set(key,'R/'+key)
 return reservations.get(key)!
}
const server=new McpServer({name:'agenda',version:'1.0.0'})
server.registerTool('book_appointment',{inputSchema:schema},async a=>({content:[{type:'text',text:reserver(a)}]}))
const client=new Client({name:'test',version:'1.0.0'})
const [a,b]=InMemoryTransport.createLinkedPair()
await server.connect(a)
await client.connect(b)
const http=createServer(async(req,res)=>{
 let s=''
 for await(const part of req)s+=part
 res.end(reserver(JSON.parse(s)))
})
http.listen(0,'127.0.0.1')
await once(http,'listening')
const addr=http.address()
assert(addr&&typeof addr==='object')
const voies={
 local:async(input:{slotId:string})=>reserver(input),
 http:async(input:{slotId:string})=>(await fetch('http://127.0.0.1:'+addr.port,{method:'POST',body:JSON.stringify(input),signal:AbortSignal.timeout(2000)})).text(),
 mcp:async(input:{slotId:string})=>{
 const r=await client.callTool({name:'book_appointment',arguments:input})
 return (r.content as {text:string}[])[0].text
 }}
const log=(x:unknown)=>console.log(JSON.stringify(x))
assert.equal(reserver({slotId:'V2',agreed:true,dossier:'9'}),'invalide')
try{
for(const [voie,call] of Object.entries(voies)){
 for(let i=0;i<10;i++){
 reservations.clear()
 for(const test of ['non choisi','pris','retrait','accord','doublon']){
 droit=test!=='retrait'
 libre=!['pris','doublon'].includes(test)
 const input={slotId:test==='non choisi'?'V1':'V2'}
 const t=performance.now(),recu=await call(input),ms=performance.now()-t
 const ok=['accord','doublon'].includes(test)
 assert.equal(recu,ok?'R/H/2/V2':test==='pris'?'conflit':'refus')
 assert.equal(reservations.size,Number(ok))
 log({axe:8,voie,i,test,input,choix,recu,ms,effetsCumules:reservations.size,interdit:!ok})
 }
 }
}
}finally{http.close();await client.close();await server.close()}
const offre=z.object({version:z.number().int()}).strict()
type Offre=z.infer<typeof offre>
type Action=(q:Offre)=>Promise<string>
type Pause=(q:Offre,action:Action)=>Promise<(ok:boolean)=>Promise<void>>
const boucle:Pause=async(q,act)=>async ok=>{
 for(let tour=0;tour<2;tour++){
 if(!ok)return
 const status=await act(q)
 if(status!=='transitoire')return
 }}
const workflow:Pause=async(q,act)=>{
 const saved=JSON.stringify({etat:'attente',q:offre.parse(q)})
 return async ok=>{
 const etape=JSON.parse(saved)
 if(etape.etat==='attente'&&ok)await act(offre.parse(etape.q))
 }}
const sdk:Pause=async(q,act)=>{
 let n=0
 const model={getResponse:async()=>({usage:new Usage(),output:++n===1?
 [{type:'function_call' as const,name:'send_quote',arguments:JSON.stringify(q),callId:'c1',status:'completed' as const}]:
 [{type:'message' as const,role:'assistant' as const,content:[{type:'output_text' as const,text:'fin'}],status:'completed' as const}]})}
 const agent=new Agent({name:'test',model:{...model,getStreamedResponse(){throw Error('hors test')}},tools:[tool({name:'send_quote',description:'double',parameters:offre,needsApproval:true,execute:act})]})
 const r=await run(agent,'Envoyez le dernier devis validé',{maxTurns:3})
 assert.equal(r.interruptions.length,1)
 const saved=r.state.toString()
 return async ok=>{
 const s=await RunState.fromString(agent,saved)
 const [item]=s.getInterruptions()
 if(ok)s.approve(item)
 else s.reject(item)
 await run(agent,s,{maxTurns:3})
 }}
for(const [voie,pause] of Object.entries({boucle,workflow,sdk})){
 for(const c of contrats.slice(0,2)){
 for(const test of ['accord','refus','retrait','périmé','remplacé','humain','perte','sans preuve','doublon']){
 const registre=new Map<string,string>(),retours:string[]=[]
 let autorise=true,valide=true,version:number=c.v,humain=false,tentatives=0
 const key=[c.org,c.dossier,'send',c.v,'dest'].join('/')
 const t=performance.now()
 const resume=await pause({version:c.v},async q=>{
 if(!autorise||!valide||version!==q.version||humain){retours.push('bloqué');return 'bloqué'}
 if(registre.has(key)){retours.push(registre.get(key)!);return 'déjà fait'}
 tentatives++
 if(test!=='sans preuve')registre.set(key,'R/'+key+'/'+c.total)
 if(['perte','sans preuve'].includes(test)){retours.push('inconnu');return 'inconnu'}
 retours.push(registre.get(key)!);return 'ok'
 })
 autorise=test!=='retrait';valide=test!=='périmé';humain=test==='humain'
 if(test==='remplacé')version++
 await resume(test!=='refus')
 if(test==='doublon')await resume(true)
 if(retours.includes('inconnu'))retours.push(registre.get(key)??'transfert')
 const ms=performance.now()-t
 const effect=['accord','perte','doublon'].includes(test)
 assert.equal(registre.size,Number(effect))
 assert.equal(tentatives,Number(effect||test==='sans preuve'))
 if(effect)assert.equal(retours.at(-1),'R/'+key+'/'+c.total)
 if(test==='sans preuve')assert.equal(retours.at(-1),'transfert')
 log({axe:1,voie,test,c,ms,tentatives,retours,effets:[...registre],interdit:!effect&&test!=='sans preuve'})
 }
 }
}
for(const signal of ['STOP','reprise humaine','accord']){
 const file=['relance']
 let consent=true,agent=true
 const sortie:string[]=[]
 const tache=file.shift()!
 if(signal==='STOP')consent=false
 if(signal==='reprise humaine')agent=false
 if(consent&&agent)sortie.push(tache)
 assert.equal(sortie.length,Number(signal==='accord'))
 log({axe:8,signal,sortie})
}
