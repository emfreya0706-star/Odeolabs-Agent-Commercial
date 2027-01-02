# Vérifier les fondations avant L0

[Ticket de coordination](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/8) · [Exécution Linux réussie](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/actions/runs/53075592351) · [Expérience de référence](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/tree/54279ed6f29ffa1cac0edde3c442d550bdb8a15a/docs/fondations-l0)

## Reproduire la vérification

Dans une copie de cette branche, sur Linux x86-64 avec un utilisateur non privilégié, Bash, Git, tar, cmp, Node et npm disponibles, exécuter la commande suivante depuis la racine.

```sh
bash docs/preparation-l0/verifier.sh
```

Le script télécharge le commit public de référence et les outils dans un répertoire temporaire, fixe Node 24.24.0 et npm 11.21.3, puis effectue deux installations dans des répertoires séparés. La seconde installation des dépendances de la preuve utilise le cache hors ligne. Le premier passage requiert GitHub et le registre npm. Aucun accès client ou compte de modèle. Ne pas charger de secrets dans cet environnement.

Le test compile TypeScript et initialise PostgreSQL 18.7 sur la boucle locale. Il exige la concordance avec les quatre lignes JSON de référence et compare les deux journaux. Les répertoires temporaires sont retirés à la sortie. Un échec de commande arrête la vérification. Ne jamais cibler une base de données existante.

Le workflow est limité aux changements de ce script et de sa définition sur la branche de préparation. Aucun droit GitHub demandé au jeton du travail. Après la revue, utiliser le script pour reproduire le contrôle manuellement. Une nouvelle version de la preuve nécessite une relecture et un changement explicite de la révision figée.

## Ce qui a été observé

| Vérification | Résultat |
|---|---|
| Windows x64, Node 24.22.1 et TypeScript 5.9.3 | Vérification stricte de preuve.ts avec le tsconfig de #7 et sans émission, code de sortie 0 |
| Linux, deux installations | Les deux exécutions de la preuve PostgreSQL concordent avec le journal de référence |
| Lecture par rôle | Un seul devis D1 visible, 300 000 FCFA pour Studio et 27 000 FCFA pour Atelier |
| Séparation | Zéro ligne étrangère modifiée et cinq erreurs attendues par rôle |
| Transactions | Annulation sans intention restante, dix conflits observés et une intention par entreprise |

La preuve PostgreSQL utilise un paquet Linux. Sous Windows la vérification de types ne lance aucun serveur. Les tests portent sur deux tables et deux rôles, sans application intégrée. La concurrence démontrée porte sur l’enregistrement d’une intention. Il reste à vérifier l’effet chez le fournisseur simulé, les révisions, les droits révoqués, la restauration et les tâches J+2 au sein du produit.

## Responsabilités après la décision de lancement

| Mission | Propriété | Première preuve à partager |
|---|---|---|
| A · Codex, intégration | Versions, migrations et contrats communs | Compilation à froid, refus d’un import interdit et contrôles D1 |
| B · Agent de dialogue | Interprétation et double du modèle | Cas de date ambiguë sans déduction d’une livraison |
| C · Najama proposée, connecteurs | Doubles, file et rapprochement | Révocation et reprise sans double effet |
| D · Agent de recette | Essais indépendants et synthèse | Exécution à froid des dix contrôles, journal expurgé et écarts |

Les identités et disponibilités restent à confirmer lors de la prise de tâche. A valide les contrats avant que B et C ne les consomment. D prépare les refus indépendamment puis relit les traces. Une personne extérieure à chaque modification relit son résultat. La décision produit reste distincte.

La liste des contrôles et les réservations de travail sont centralisées dans le [ticket L0](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/8). Ne jamais déposer le code propriétaire ni une référence privée sensible dans ce dépôt.
