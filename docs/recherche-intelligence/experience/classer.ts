import {readFileSync} from 'node:fs'
const train:Record<string,string[]>=JSON.parse(readFileSync('apprentissage.json','utf8'))
export const labels=Object.keys(train)
const docs=Object.entries(train).flatMap(([k,rows])=>rows.map(x=>({x,k})))
function features(s:string){
 const raw=' '+s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()+' '
 const set=new Set(raw.trim().split(' ').map(x=>'w'+x))
 for(let n=3;n<=5;n++)for(let i=0;i<=raw.length-n;i++)set.add('#'+raw.slice(i,i+n))
 return [...set]
}
const df=new Map<string,number>()
for(const d of docs)for(const f of features(d.x))df.set(f,(df.get(f)??0)+1)
function vector(s:string){
 const v=features(s).filter(f=>df.has(f)).map(f=>[f,1+Math.log((1+docs.length)/(1+df.get(f)!))] as const)
 const norm=Math.hypot(...v.map(x=>x[1]))
 return v.map(([f,n])=>[f,n/norm] as const)
}
const weights=labels.map(()=>new Map<string,number>())
function infer(x:ReturnType<typeof vector>){
 const p=weights.map(w=>Math.exp(x.reduce((a,[f,t])=>a+(w.get(f)??0)*t,0)))
 const z=p.reduce((a,b)=>a+b)
 return p.map(v=>v/z)
}
const data=docs.map(({x,k})=>({x:vector(x),k}))
for(let epoch=0;epoch<80;epoch++){
 for(const {x,k} of data){
 const prob=infer(x)
 weights.forEach((w,i)=>{
 const delta=.25*(Number(labels[i]===k)-prob[i])
 for(const [f,t] of x)w.set(f,(w.get(f)??0)+delta*t)
 })
 }
}
export function predict(s:string){
 const p=infer(vector(s)),score=Math.max(...p)
 const choix=labels[p.indexOf(score)]
 return {choix,score}
}
export function baseline(s:string){
 for(const [re,k] of [[/ne me relancez|stop|plus de messages/i,'refus'],[/conseiller|responsable/i,'humain'],[/remise|réduction|%/i,'remise'],[/cher/i,'prix'],[/devis/i,'devis'],[/rappel|relanc/i,'rappel']] as const)if(re.test(s))return k
 return 'clarifier'
}
export const phrases=docs.map(d=>d.x)
