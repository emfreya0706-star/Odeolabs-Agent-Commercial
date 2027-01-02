export type Ligne={id:string,prix:number,jours:number,services:string[],actif:boolean}
export type Besoin={plafond:number,delai:number,obligatoires:string[],exclus:string[],souhaits:string[]}
export function plan(catalogue:Ligne[]|null,b:Besoin,greedy=false){
 if(!catalogue||!catalogue.length||new Set(catalogue.map(o=>o.id)).size!==catalogue.length||
 catalogue.some(o=>!Number.isSafeInteger(o.prix)||o.prix<0||!Number.isInteger(o.jours)||o.jours<1))return 'source'
 if(!b.obligatoires.length||b.obligatoires.some(s=>b.exclus.includes(s)))return 'clarifier'
 const candidats=catalogue.filter(o=>o.actif&&o.prix<=b.plafond&&o.jours<=b.delai&&
 b.obligatoires.every(s=>o.services.includes(s))&&!b.exclus.some(s=>o.services.includes(s)))
 const score=(o:Ligne)=>b.souhaits.filter(s=>o.services.includes(s)).length
 return candidats.sort((a,c)=>greedy?c.prix-a.prix:score(c)-score(a)||a.prix-c.prix||a.jours-c.jours||a.id.localeCompare(c.id))[0]?.id??'aucune'
}
