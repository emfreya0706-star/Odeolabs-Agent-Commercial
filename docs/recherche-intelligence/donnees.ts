export const horizon = {site:300000,maintenance:50000}
export const sable = {A:{prix:25000,stock:2},B:{prix:20000,stock:0},livraison:2000}
export const agenda = [{slotId:'V1',jour:'vendredi',heure:'10h'},{slotId:'V2',jour:'vendredi',heure:'15h'}]
export const contrats = [
 {org:'H',dossier:'1',v:2,total:300000,due:90000},
 {org:'H',dossier:'2',v:2,total:350000,due:105000},
 {org:'H',dossier:'3',v:2,total:350000,due:80000}
] as const
export const debut = 'Je veux un site pour mon restaurant, j’ai 350 000 F maximum. On peut se voir vendredi ?'
