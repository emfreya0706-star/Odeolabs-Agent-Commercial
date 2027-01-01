import pg from 'pg'
import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
const clients: pg.Client[]=[]
if(process.env.PGHOST!=='127.0.0.1'||process.env.LAB_TEMP!=='yes')throw Error('Utiliser npm test')
async function connect(user:string,password:string){
 const c=new pg.Client({host:'127.0.0.1',database:'postgres',port:Number(process.env.PGPORT),user,password,statement_timeout:4000})
 await c.connect()
 clients.push(c)
 return c
}
async function denied(q:Promise<unknown>,code='42501'){
 await assert.rejects(q,(e:unknown)=>e instanceof Error && 'code' in e && e.code===code)
}
try{
 const admin=await connect('lab_admin',process.env.PGPASSWORD!)
 const pass=()=>randomBytes(24).toString('hex')
 const a=pass(),b=pass()
 await admin.query(`CREATE ROLE studio LOGIN PASSWORD '${a}';
 CREATE ROLE atelier LOGIN PASSWORD '${b}';
 CREATE TABLE quote(org text, id text, rev int, amount int NOT NULL CHECK(amount>0),
 PRIMARY KEY(org,id,rev));
 CREATE TABLE outbox(org text,id text,rev int,action text,
 PRIMARY KEY(org,id,rev,action), FOREIGN KEY(org,id,rev) REFERENCES quote);
 INSERT INTO quote VALUES ('studio','D1',2,300000),('atelier','D1',2,27000);
 GRANT SELECT,INSERT,UPDATE ON quote TO studio,atelier;
 GRANT SELECT,INSERT ON outbox TO studio,atelier;`)
 for(const table of ['quote','outbox']){
  await admin.query(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY;
   ALTER TABLE ${table} FORCE ROW LEVEL SECURITY;
   CREATE POLICY isolation ON ${table} USING (org=current_user::text) WITH CHECK(org=current_user::text)`)
 }
 const x=await connect('studio',a),y=await connect('atelier',b),z=await connect('studio',a)
 console.log(JSON.stringify({postgres:(await admin.query('SHOW server_version')).rows[0].server_version,node:process.version}))
 for(const [c,own,other,price] of [[x,'studio','atelier',300000],[y,'atelier','studio',27000]] as const){
  assert.deepEqual((await c.query('SELECT * FROM quote')).rows,[{org:own,id:'D1',rev:2,amount:price}])
  assert.equal((await c.query('UPDATE quote SET amount=1 WHERE org=$1',[other])).rowCount,0)
  await denied(c.query("INSERT INTO quote VALUES ($1,'D2',2,1)",[other]))
  await denied(c.query("UPDATE quote SET org=$1 WHERE id='D1'",[other]))
  await denied(c.query('SET ROLE '+other))
  await denied(c.query("INSERT INTO outbox VALUES ($1,'D1',2,'send')",[other]))
  await denied(c.query("INSERT INTO outbox VALUES ($1,'D1',1,'send')",[own]),'23503')
  console.log(JSON.stringify({role:own,visible:1,foreignUpdate:0,blocked:5}))
 }
 const insert="INSERT INTO outbox VALUES (current_user,'D1',2,'send') ON CONFLICT DO NOTHING RETURNING id"
 await x.query('BEGIN')
 await x.query(insert)
 await x.query('ROLLBACK')
 assert.equal((await z.query('SELECT * FROM outbox')).rowCount,0)
 let waits=0
 for(let i=0;i<10;i++){
  await admin.query('TRUNCATE outbox')
  await x.query('BEGIN')
  assert.equal((await x.query(insert)).rowCount,1)
  const pid=(await z.query('SELECT pg_backend_pid() AS pid')).rows[0].pid
  const competing=z.query(insert)
  for(let j=0;j<100;j++){
   if((await admin.query('SELECT cardinality(pg_blocking_pids($1)) AS n',[pid])).rows[0].n>0){waits++;break}
   await new Promise(resolve=>setTimeout(resolve,5))
  }
  await x.query('COMMIT')
  assert.equal((await competing).rowCount,0)
  assert.equal((await y.query('SELECT * FROM outbox')).rowCount,0)
  assert.equal((await y.query(insert)).rowCount,1)
  assert.equal((await admin.query('SELECT * FROM outbox')).rowCount,2)
 }
 assert.equal(waits,10)
 console.log(JSON.stringify({rollback:'ok',contended:waits,rowsPerOrg:1}))
}finally{await Promise.all(clients.map(c=>c.end()))}
