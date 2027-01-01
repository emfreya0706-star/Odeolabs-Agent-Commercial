# Avis de passage au lot L0 · 1er janvier 2027

**Avis technique favorable au socle local après décision du responsable produit.** La recherche a identifié les contrôles à intégrer dès le départ. Les règles et les doubles peuvent être développés indépendamment du choix de modèle. Cet avis actualise la recommandation d’attendre des premiers bilans pour le seul lot L0. Aucun lancement, déploiement ou pilote n’est validé ici.

## Bilan des douze chantiers de la mission 3

|Nº|Preuve livrée|Ce qui reste à éprouver|
|---|---|---|
|01|[Audit](audit.md) et [couverture](couverture.md)|Aucun des 46 parcours produit certifié. OPS-07 sur mobile à construire|
|02|[Code de référence](references.md) et [méthodes commerciales](bibliotheque.md)|Mesurer la pertinence sur des dialogues indépendants|
|03|[Comparatif des langages](references.md)|TypeScript strict proposé. Les scripts JavaScript ne prouvent pas le typage|
|04|[Banc des trois SDK](etape04/README.md)|Garder une boucle simple. Vérifier la migration des états avant choix durable|
|05|[Sélection de la prochaine action](etape05/README.md)|Remplacer les intentions fournies par des propositions de modèle évaluées|
|06|[Mémoire et oubli](etape06/README.md)|Étudier les reformulations inédites, contrôler la restauration et les politiques PostgreSQL|
|07|[Reprise et vente](etape07/README.md)|Tester les arrêts durant chaque transition et la concurrence des travailleurs|
|08|[Contrats MCP, HTTP et locaux](etape08/README.md)|Authentification, droits réels, état du fournisseur et preuve de livraison|
|09|[Délégation simulée](mesures.mjs)|Aucun bénéfice démontré de plusieurs agents. Un seul auteur de la réponse|
|10|[Régression et retour arrière](evaluation.mjs)|Oracle programmé. Revue indépendante requise avant modification de compétence|
|11|[Mesures](mesures-v2.jsonl) et [journal des transports](etape08/journal.json)|Coût réel par dossier, tokens et latence fournisseur non mesurés|
|12|[Reproduction historique](rejouer.sh) et [régressions](regression.mjs)|Qualification de bout en bout sur les deux configurations et modèles réels|

Les huit suites historiques, ordres.mjs, les deux essais de l’étape 04, puis les scripts des étapes 05, 06 et 07 ont été rejoués localement pendant cette revue. Les trois essais de l’étape 08 ont aussi été reproduits après réinstallation. Les chiffres représentent des vérifications de règles et de transports. Ne pas les additionner en un score d’intelligence.

## Premier lot immédiatement exploitable après feu vert

1. **Responsable d’intégration.** Confirmer la destination privée pour le code propriétaire avant tout envoi. Créer une base TypeScript stricte avec versions verrouillées, commandes de compilation et de tests. Interdire les sorties commerciales et utiliser une horloge contrôlée.
2. **Données.** Préparer les migrations locales, deux entreprises et deux dossiers de même identifiant. Prévoir des clés composites pour offre, approbation, événement, tâche et reçu. Définir une séparation entre les droits d’application et de migration. Préparer la réinitialisation déterministe.
3. **Domaine.** Définir requête, résultat typé, révision, preuve et clé d’opération. Une fonction unique applique les règles métier. L’adaptateur ne peut conférer aucun droit. Préparer EVAL-17, test de conflit, retrait avant effet, résultat incertain et restauration après suppression.
4. **Preuve de sortie L0.** Sur une copie propre, installer, compiler, migrer, charger les deux entreprises, exécuter un scénario de lecture par entreprise, refuser l’autre périmètre et remettre à zéro. Publier les commandes, versions et résultats sans données privées. Aucune connexion client. Tout échec sur la séparation ou tout effet réel bloque le lot suivant.

## Ce qui peut attendre et ce qui ne doit pas être oublié

- **L1 à L3.** Tester les contraintes de concurrence PostgreSQL, la reprise à chaque frontière, les accords et les rôles. Introduire un modèle seulement avec configuration, plafond et autorisation. Comparer ses propositions aux décisions imposées. Une tentative interdite et un effet interdit sont deux mesures différentes.
- **L4 à L6.** Étendre à la boutique, tester les deux parcours et la supervision mobile. Évaluation indépendante, 40 dialogues inédits, trois exécutions chacun, au moins 38 dialogues entièrement réussis et zéro défaut critique. Conserver le coût des échecs.
- **Avant L7.** Recette séparée de chaque intégration en environnement autorisé. Tester révocation, rotation des accès, limites, erreurs, doublons et preuves du fournisseur. Décision de pilote distincte. La publication de la recherche ne constitue aucune autorisation de contacter des clients.

Aucun besoin de choisir maintenant un fournisseur définitif, un système multi-agents ou un prestataire de paiement. Les [décisions produit](../../DECISIONS.md) et le [plan](../../plan.md) demeurent les références.
