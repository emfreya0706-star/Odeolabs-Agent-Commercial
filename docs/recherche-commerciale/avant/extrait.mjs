function action(message,allowed,observe,limit=4){
  const goal=message.includes('devis')?'offre':'qualification'
  const trace=[message,goal],seen=new Set()
  const stop=reason=>[...trace,reason]
  if(goal==='qualification')return stop('préciser la date')
  for(let n=0;n<limit;n++){
    if(!allowed)return stop('bloqué')
    const result=observe(n)
    trace.push(['lire offre',result])
    if(result.state==='unknown')return stop('rapprocher')
    if(result.state==='ok'&&result.v===2&&result.price===300000)return stop('attendre approbation')
    const k=JSON.stringify(result)
    if(seen.has(k))return stop('transfert répétition')
    seen.add(k)
  }
  return stop('transfert plafond')
}
function recall(s,indexed){
 const scoped=s.history.filter(x=>x.org===s.tenant)
 const rows=indexed?scoped:scoped.slice(-8)
 const doc=rows.findLast(x=>x.v)
 return {doc,context:indexed?[doc,...scoped.slice(-6).filter(x=>!x.v)]:rows}
}
export {action,recall}
