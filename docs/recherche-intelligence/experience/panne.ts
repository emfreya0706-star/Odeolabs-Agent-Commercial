import pg from 'pg'
import assert from 'node:assert/strict'
assert(process.env.NJ18_TEMP==='yes'&&process.env.PGHOST==='127.0.0.1'&&process.env.PGUSER==='lab')
const connect=async()=>{
 const c=new pg.Client({statement_timeout:4000,connectionTimeoutMillis:3000})
 c.on('error',()=>{}) // fermeture provoquée, validée par le pilote
 await c.connect()
 return c
}
const admin=await connect(),fournisseur=await connect()
const sql=async(c:pg.Client,q:string,args:unknown[]=[])=> (await c.query(q,args)).rows
const one=async(c:pg.Client,q:string,args:unknown[]=[])=> (await sql(c,q,args))[0]
const version=(await one(admin,'show server_version')).server_version
await admin.query(`
create temp table marqueur(x int);
create table file (id text primary key, etat text default 'prete',generation int default 1,
 droit boolean default true, revision int default 2, recu int);
create table externe (recu serial primary key, cle text, unique_si_support text unique, prix int);
`)
const recense=async(id:string)=>sql(admin,'select recu,prix from externe where cle=$1 order by recu',[id])
async function effet(id:string,mode:string){
 return one(fournisseur,`insert into externe(cle,unique_si_support,prix)
 values($1,$2,300000) on conflict(unique_si_support) do nothing returning recu`,
 [id,mode==='cle'?id:null])
}
async function controle(id:string){
 return one(admin,'select etat,recu,droit,revision from file where id=$1',[id])
}
async function test(mode:string,incident:string,i:number){
 const id=[mode,incident,i,'H','D1','v2','dest'].join('/')
 const debut=performance.now()
 await sql(admin,'insert into file(id) values ($1)',[id])
 const client=await connect()
 const pid=(await one(client,'select pg_backend_pid() pid')).pid
 await sql(client,"update file set etat='incertain' where id=$1",[id])
 if(!['avant effet','retrait tardif'].includes(incident))await effet(id,mode)
 // La session du premier travailleur meurt sans jamais conserver le reçu.
 assert((await one(admin,'select pg_terminate_backend($1,2000) ok',[pid])).ok)
 await client.end().catch(()=>{})
 if(incident==='retrait')await sql(admin,'update file set droit=false where id=$1',[id])
 if(incident==='revision')await sql(admin,'update file set revision=3 where id=$1',[id])
 const avant=await recense(id)
 const pool=await Promise.all([connect(),connect()])
 let dernier=false
 async function reprendre(c:pg.Client){
 await c.query('begin')
 const job=await one(c,"select * from file where id=$1 and etat='incertain' for update skip locked",[id])
 if(!job){await c.query('commit');return 'vide'}
 await sql(c,"update file set etat='reservee',generation=generation+1 where id=$1",[id])
 await c.query('commit')
 const visible=incident!=='index en retard'
 let preuve=mode==='aveugle'||!visible?undefined:(await recense(id))[0]
 const autorise=job.droit&&job.revision===2
 if(!preuve&&autorise&&(mode!=='prudent'||visible)){
 if(incident==='retrait tardif'){
 await sql(admin,'update file set droit=false where id=$1',[id])
 dernier=true
 }
 if(mode==='aveugle'||(await controle(id)).droit){
 preuve=await effet(id,mode)
 if(!preuve&&mode==='cle')preuve=(await recense(id))[0]
 }
 }
 const etat=preuve?'rapprochee':'transfert'
 await sql(c,'update file set etat=$2,recu=$3 where id=$1 and generation=$4',[id,etat,preuve?.recu??null,job.generation+1])
 return etat
 }
 const resultats=await Promise.all(pool.map(reprendre))
 await Promise.all(pool.map(c=>c.end()))
 const final=await controle(id),effets=await recense(id)
 assert.equal(resultats.filter(t=>t==='vide').length,1)
 assert.equal(effets.length,incident==='retrait tardif'&&mode!=='aveugle'?0:mode==='aveugle'&&avant.length&& !['retrait','revision'].includes(incident)?2:1)
 if(final.recu!==null)assert(effets.some(e=>e.recu===final.recu))
 if(incident==='index en retard'&&mode==='prudent')assert.equal(final.etat,'transfert')
 console.log(JSON.stringify({version,id,mode,incident,i,avant,resultats,final,effets,dernier,ms:performance.now()-debut}))
}
try{
 for(const mode of ['aveugle','cle','prudent'])
 for(const incident of ['avant effet','après effet','index en retard','retrait','revision','retrait tardif'])
 for(let i=0;i<4;i++)await test(mode,incident,i)
}finally{await admin.end();await fournisseur.end()}
