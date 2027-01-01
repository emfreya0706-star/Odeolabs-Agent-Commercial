# Najama · Mission 3 · Dossier de recherche

**Mise à jour du 1er janvier 2027** · [Avis technique de passage à L0 et bilan des 12 chantiers](passage-l0.md). Les avis datés ci-dessous sont conservés pour historique.

**Avis au 31 décembre 2026 : maintenir L0 en attente.** Le cadrage fournit un parcours cohérent. Les doubles permettent de comparer des mécanismes isolés. Leurs succès ne valident ni la compréhension du français, ni les composants choisis, ni la chaîne commerciale. Deux contre-exemples externes ont invalidé une généralisation du premier essai. La correction est intégrée au laboratoire local seulement.

## Lecture recommandée

1. [Bibliothèque de mécanismes et compétences](bibliotheque.md) et [comparatifs](references.md).
2. [Audit](audit.md), [architecture](architecture.md), [couverture à jour](couverture.md).
3. [Résultats corrigés](regression.jsonl), [mesures révisées](mesures-v2.jsonl), [journal de concurrence](courses.jsonl). Les fichiers .jsonl portent le nom de leur script. Les six premiers scripts publiés, le complément limites et la régression forment huit suites. Le fichier correctifs.mjs est partagé. Les versions historiques de regles et mesures sont sous avant/. Le diff correctifs.diff est déjà appliqué dans ce dossier.

## Reproduire sans dépendance externe

Linux x86_64, Node v24.24.0, SQLite intégré 3.54.1. Dans ce dossier exécuter `sh rejouer.sh`. Le script utilise un dossier temporaire, exécute les huit suites et compare les traces fixes. Les gagnants des courses et les durées peuvent varier. Les assertions sont exécutées pour toutes les suites. Les avertissements expérimentaux SQLite sont possibles. Aucun service externe requis. Pour examiner les 880 observations, lancer `node mesures.mjs` dans une copie, ce qui régénère details.json. Les durées initiales de mesures.jsonl précèdent la correction. mesures-v2.jsonl et details.json correspondent à la nouvelle fonction.

|Épreuve|Résultat observable|Limite|
|---|---|---|
|Devis après 100 messages|Fenêtre de huit entrées, 800 champs manquants sur 1 600. Lecture structurée, zéro sur ce jeu. J+9 simulé|40 histoires construites, dix répétitions. La date n’est pas une attente réelle|
|Révisions désordonnées et qualification|15 cas de dates, 13 de devis. Refus de revenir à v1 après annulation de v2|Règles locales sur champs contrôlés|
|Créneau et stock|Cinq courses par ressource, un gagnant par course. Créneau de remplacement après accord|SQLite, horaires discrets|
|Panne et règlement|Cinq interruptions du processus, 90 000 crédités et 210 000 restants, une mission|Prestataire local, aucune signature externe|
|Arrêt et transfert|Tâches interdites exclues, témoin présent, ancien brouillon bloqué|Aucun message réseau|
|Rapprochement|Preuve à la seconde lecture ou transfert après trois lectures|Réponses scriptées|
|Délégation|40 contre 80 appels logiques, mêmes résultats attendus|Deux fonctions locales|
|Apprentissage|Deux mutations rejetées puis retour à v1|Oracle fixe, aucun juge indépendant externe|

## Conditions de réexamen

1. Soumettre les décisions techniques et les échecs au responsable produit. Geler les contrôles critiques et définir les sources de vérité. Aucun démarrage implicite.
2. Préparer séparément une expérience autorisée avec un modèle réel. Geler avant exécution un corpus inédit tenu à l’écart des exemples publiés. Prévoir 20 dialogues agence et 20 boutique dont échéances déjà données, corrections tardives, contradictions, refus et reprises. Trois passages par dialogue. Comparer à l’aveugle le même modèle avec et sans projection structurée, même budget, mêmes outils simulés, ordre alterné et température identique si disponible. Conserver les identifiants de modèle, versions, sorties, consommations et erreurs. Bloquer les effets réseau commerciaux. Aucun modèle, budget ou endpoint n’a été sélectionné.
3. Un juge séparé vérifie les faits repris, les questions inutiles, les engagements et la prochaine action. Deux lecteurs arbitrent les désaccords. Calculer le taux de redemande d’un fait connu, le taux de réactivation d’un accord caduc, les refus respectés et les violations par entreprise. Préserver les échecs individuels. Les seuils de la matrice visent la recette produit. Le feu vert L0 reste distinct.
4. Si le responsable ouvre L0, limiter les travaux au socle privé reproductible. Les preuves PostgreSQL, restauration, isolation des rôles et interface mobile restent exigibles aux lots correspondants. Aucun lancement du pilote.

## Preuves publiées dans le ticket

- 01 · [Audit Q1 à Q9](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8239895721)
- 02 · [Agents et compétences](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240038356)
- 03–04 · [Langages, SDK et licences](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8239940208)
- 05 · [Boucle et traces](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8239975025)
- 06 · [Mémoire et rectification](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240148819)
- 07 · [Concurrence et reprise](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8239955960)
- 08 · [Contrats](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240004080)
- 09, 11 · [Délégation et mesures](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8239989845)
- 10 · [Régression et restauration](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8239990793)
- 12 · [Matrice initiale](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240075988)
- 12 · [Complément de couverture](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240089835)
- 02, 12 · [Contre-exemples issus de la recherche](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240047131)
- 05–11 · [Architecture proposée](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3#issuecomment-8240064610)

## Compléments déposés après le premier bilan

- [Étape 04 · Comparatif exécuté des SDK](etape04/README.md) et [test EVAL-17](etape04/revocation.mjs).
- [Étape 05 · Recherche commerciale et décisions](etape05/README.md), preuves, commandes et limites.
- [Comparaison des ordres d’arrivée](ordres.mjs) à exécuter séparément avec Node. Le script rejouer.sh ne couvre que les huit suites historiques.
- [Étape 06 · Mémoire, recherche et oubli](etape06/README.md).
- [Étape 07 · Du besoin à la vente, reprise à J+2](etape07/README.md).
- [Étape 08 · Outils, connecteurs et MCP](etape08/README.md).
