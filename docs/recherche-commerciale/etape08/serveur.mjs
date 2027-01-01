import {DatabaseSync} from 'node:sqlite'
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {z} from 'zod'
const [file,org,failure]=process.argv.slice(2)
if(!file||!['S','B'].includes(org))throw Error('Configuration absente')
const db=new DatabaseSync(file)
db.exec('PRAGMA busy_timeout=5000')
const server=new McpServer({name:'fournisseur-fictif',version:'1.0.0'})
const shape={dossier:z.literal('D'),version:z.literal(2)}
function result(status){
 const value={status,org,version:2}
 return {content:[{type:'text',text:JSON.stringify(value)}],structuredContent:value}
}
const allowed=()=>db.prepare('SELECT active FROM rights WHERE org=?').get(org)?.active===1
const receipt=()=>db.prepare('SELECT 1 FROM receipts WHERE org=? AND dossier=? AND version=?').get(org,'D',2)
server.registerTool('check_quote',{inputSchema:shape},async()=>result(!allowed()?'blocked':receipt()?'confirmed':'unknown'))
server.registerTool('send_quote',{inputSchema:shape},async()=>{
 db.exec('BEGIN IMMEDIATE')
 if(!allowed()){db.exec('ROLLBACK');return result('blocked')}
 if(failure==='before')process.exit(72)
 const n=db.prepare('INSERT OR IGNORE INTO receipts VALUES(?,?,?)').run(org,'D',2).changes
 db.exec('COMMIT')
 if(failure==='after')process.exit(73)
 if(failure==='malformed')return {content:[{type:'text',text:'Confirmation sans référence'}]}
 return result(n?'created':'existing')
})
await server.connect(new StdioServerTransport())
