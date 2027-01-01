// NJ-31A, révision 2. Les documents proviennent du registre autorisé, jamais du message.
const months='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')
const patterns=/\b(?:\d{4}-\d{2}-\d{2}|\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?|\d{1,2}(?:er)?\s+(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?:\s+\d{4})?|demain|après-demain|(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(?:\s+prochain)?|(?:d'ici|sous|dans)\s+\d+\s+(?:jours?|semaines?)|fin (?:du mois|de semaine))\b/giu
export function qualify(message,known={}){
 const text=message.toLowerCase().replaceAll('’',"'")
 const found=[...text.matchAll(patterns)]
 const clear=/pas de (?:date|délai)|sans (?:date|échéance)|plus de date limite/.test(text)
 if(clear&&!found.length)return {deadline:null,next:'préciser le périmètre'}
 if(!found.length)return known.deadline?{deadline:known.deadline,next:'préciser le périmètre'}:{next:'préciser la date'}
 const last=found.at(-1),value=last[0],prefix=text.slice(0,last.index)
 const correction=/(?:plutôt|rectification|reporté|remplace|finalement)/.test(prefix)
 if((found.length>1&&!correction)||/(?:rendez-vous|réunion|appel|pas le|peut-être)\s*(?:prévu\s*)?(?:pour\s*)?(?:le\s*)?$/.test(prefix))
  return {candidate:value,next:'clarifier la portée de la date'}
 const n=value.match(/\d+/g)?.map(Number)??[]
 const mi=months.findIndex(m=>value.split(/\s+/).includes(m))
 if(mi!==-1||/^\d+[/-]/.test(value)){
   const [day,month,year]=mi!==-1?[n[0],mi+1,n[1]]:n[0]>999?[n[2],n[1],n[0]]:n
   const dt=new Date(Date.UTC(year??2000,month-1,day))
   if(dt.getUTCMonth()+1!==month||dt.getUTCDate()!==day)return {candidate:value,next:'corriger la date invalide'}
 }
 if(known.deadline&&known.deadline!==value&&!correction)return {candidate:value,next:'clarifier la portée de la date'}
 return {deadline:value,next:'préciser le périmètre'}
}
export function recall(s,indexed=true){
 const scoped=s.history.filter(x=>x.org===s.tenant&&
  (s.dossier!=null?x.dossier===s.dossier:x.dossier==null))
 if(!indexed){
  const context=scoped.slice(-8)
  return {doc:context.findLast(x=>x.v),context}
 }
 const docs=scoped.filter(x=>Object.hasOwn(x,'v')&&(s.src!=null?x.src===s.src:true))
 const stop=reason=>({reason,context:[]})
 if(new Set(docs.map(x=>x.src)).size>1)return stop('offre ambiguë')
 if(!docs.length)return stop('absent')
 if(docs.some(x=>!Number.isSafeInteger(x.v)||x.v<1))return stop('version invalide')
 const max=docs.reduce((v,x)=>Math.max(v,x.v),0)
 const current=docs.filter(x=>x.v===max),doc=current[0]
 if(!Number.isSafeInteger(doc.price)||doc.price<=0)return stop('montant invalide')
 const key=x=>JSON.stringify([x.price,x.excluded,x.approved,x.state,x.expires,x.approvalVersion])
 if(current.some(x=>key(x)!==key(doc)))return stop('conflit de version')
 if(doc.state&&doc.state!=='active')return stop('version inactive')
 if(doc.expires!=null&&(!Number.isFinite(s.day)||!Number.isFinite(doc.expires)||s.day>=doc.expires))return stop('expiration')
 const safe={...doc,approved:doc.approved===true&&doc.approvalVersion===doc.v}
 if(!safe.approved)delete safe.approvalVersion
 const notes=scoped.filter(x=>!Object.hasOwn(x,'v')&&typeof x.note==='string').slice(-6).map(x=>({org:x.org,note:x.note}))
 return {doc:safe,context:[safe,...notes]}
}
