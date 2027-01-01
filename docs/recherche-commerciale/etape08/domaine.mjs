import {z} from 'zod'
const str=z.string().min(1), v=z.number().int().positive()
const base={dossier:str}
const schema=x=>z.object({...base,...x}).strict()
export const tools={
 calculate_quote:schema({version:v}),send_quote:schema({version:v,target:str}),
 book_appointment:schema({slot:str,agreed:z.boolean()}),
 check_signature:schema({document:str}),check_payment:schema({reference:str}),
 upsert_lead:schema({contact:str})
}
const proof=z.object({status:str,ref:str,amount:z.number().int().optional()}).strict()
export function fixture(){
 return {org:'S',dossier:'D',rights:new Set(Object.keys(tools)),owner:'agent',consent:true,
  approved:2,price:300000,target:'C',version:2,slot:'11h',choice:'11h',
  doc:'doc2',signed:['client','agence'],signature:'completed',
  payment:{org:'S',reference:'P1',currency:'XOF',amount:90000,verified:true},
  provider:new Map(),credits:new Map(),contacts:new Set(),written:0,attempts:0}
}
export function execute(s,name,args){
 const out=(status,ref='-',amount)=>proof.parse({status,ref,...(amount===undefined?{}:{amount})})
 if(!Object.hasOwn(tools,name)||!s.rights?.has(name)||s.owner!=='agent')return out('blocked')
 const parsed=tools[name].safeParse(args)
 if(!parsed.success)return out('invalid')
 const a=parsed.data
 if(a.dossier!==s.dossier)return out('blocked')
 if(a.version&&a.version!==s.version)return out('conflict')
 switch(name){
  case 'calculate_quote':return out('ok','v'+s.version,s.price)
  case 'send_quote':{
   if(!s.consent||s.approved!==a.version||a.target!==s.target||s.price!==300000)return out('blocked')
   const key=[s.org,s.dossier,name,s.version,s.target].join('/')
   if(s.provider.has(key))return out('confirmed',key)
   if(s.uncertain)return out('handoff',key)
   s.attempts++
   if(s.failure==='no-proof'){s.uncertain=true;return out('unknown',key)}
   s.provider.set(key,true);s.written++
   return out(s.failure==='lost-ack'?'unknown':'ok',key)
  }
  case 'book_appointment':{
   if(!a.agreed||a.slot!==s.choice)return out('blocked')
   const key=s.org+'/'+s.dossier+'/'+a.slot
   if(s.provider.has(key))return out('confirmed',key)
   if(a.slot!==s.slot)return out('conflict')
   s.slot=null;s.provider.set(key,true);return out('ok',key)
  }
  case 'check_signature':
   if(a.document!==s.doc)return out('conflict')
   if(['cancelled','rejected'].includes(s.signature))return out('closed_unsigned',s.doc)
   return out(s.signature==='completed'&&['client','agence'].every(p=>s.signed.includes(p))?'signed':'pending',s.doc)
  case 'check_payment':{
   const p=s.payment
   if(!p||p.org!==s.org||a.reference!=='P1'||p.reference!==a.reference||p.currency!=='XOF'||p.amount!==90000||p.verified!==true)return out('unknown')
   s.credits.set(p.reference,p.amount)
   return out('verified',p.reference,p.amount)
  }
  case 'upsert_lead':
   if(a.contact!=='verified-C')return out('blocked')
   s.contacts.add(a.contact);return out('ok',a.contact)
 }
}
