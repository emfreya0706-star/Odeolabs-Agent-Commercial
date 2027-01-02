# Intelligence commerciale · Najama · #18

**Reprise NJ18B · Recherche ouverte.** [Nouvelles expériences et limites](experience/README.md) sur les refus indirects, les offres modifiées et les reprises concurrentes. Le bilan NJ18A ci-dessous décrit la première campagne. Les 22/25 ne sont pas une validation de compréhension. Les commandes de la seconde campagne sont dans son sous-dossier.

2 janvier 2027 • Recherche publique séparée de L0. Node 24.24.0, npm ci --ignore-scripts puis npm test dans ce dossier. Aucun modèle ni compte. Voir [les entrées](donnees.ts), [le banc](essai.ts) et [34 observations](parcours.jsonl).

## Diagnostic de reprise

Références du dépôt au 02/01/2027. Main 1c8a3ae6, Q1–Q9 conservées, installation et supervision hors essai. [Historique #3](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/3) et [bilan #4](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/blob/e95540c151d9c514fee0097d44241f793047dc0d/docs/recherche-commerciale/passage-l0.md). Réutiliser les cas de panne, les interruptions et les comparateurs de transport. Les 480 essais de SDK, 18 états classés, 24 dossiers, huit reprises et 495 appels ne mesurent aucune compréhension. Les 96 erreurs de recherche ne couvrent que quatre expressions. Retirer les intentions préremplies de la mesure linguistique.

[Reproduction](ancien.json) sur les deux modules inchangés de #4. Depuis docs/recherche-commerciale de cette révision, importer qualify de correctifs.mjs et fixture, execute de etape08/domaine.mjs après installation des dépendances. Appeler qualify sur « Le 20 janvier, c’est notre rendez-vous. La livraison reste à définir. ». Sur fixture() avec price=350000, appeler send_quote avec dossier D, version 2, target C puis check_payment avec dossier D et reference P1. Date attribuée à tort, envoi bloqué, 90 000 vérifiés. Les montants codés en dur ne constituent plus une référence.

#5 et #7 (54279ed6) demandent l’immuabilité après approbation. #17 (fb0385fb) ne prouve que deux rôles Linux sur schéma réduit. #6, #8 et #16 (16326bde) séparent intégration, proposition et contrôle serveur. Reprendre slotId seul. Aucun changement des lots privés ni des PR sources.

## Premier résultat

Deux formulations × trois positions du refus. Le plafond seul ne produit aucun prix. Le catalogue fictif chiffre ensuite le brouillon avec maintenance à 350 000 puis sans à 300 000. Deux options, aucune fonction de réservation dans cet essai. Le champ relance représente une tâche simulée, jamais une permission d’envoi. Quatre cas boutique. Trois contrats indépendants × huit contrôles. 90 000 reçus pour une échéance de 105 000 ne permettent aucun démarrage. Le troisième contrat exige 80 000 pour le même total. Signatures et vérification sont fournies par les doubles. Un versement unique, aucun solde ni rapprochement bancaire réel.

## Bilan unique · 02/01/2027

**Démontré sur doubles.** Les règles de paiement distinguent trois contrats. Une opération rejouée conserve un reçu. Les réservations refusées n’écrivent rien. Un évaluateur peut contredire une annonce de réussite. **Partiel.** Les trois méthodes d’orchestration dépendent du même contrôle, le contexte sélectionné dépend de champs préclassés et la qualification rate trois entrées. **Non testé.** Compréhension par modèle, vrais paiements, comptes, dialogue indépendant, concurrence réelle, intégration PostgreSQL, interface et 46 scénarios sur le produit. Aucun feu vert de production.

| Axe | Preuve et prochaine expérience |
|---|---|
| 01 Architecture | [54 parcours](effets.jsonl) · couper le processus après l’effet |
| 02 Modèles | [Deux candidats](protocole.md) · comparer après autorisation |
| 03 Paramètres | [Quatre variations](protocole.jsonl) · vérifier les options acceptées |
| 04 Contexte | [120 événements](mesures.ts) · sélectionner depuis du texte libre |
| 05 Mémoire | [Origines et oubli](mesures.jsonl) · rétablir une sauvegarde réelle |
| 06 Raisonnement | [25 entrées par variante](mesures.jsonl) · correction, argot et périmètre |
| 07 Compétences | [Décisions](mesures.ts) · contrôler le texte rendu et le tarif |
| 08 Exécution | [Trois transports](effets.ts) · concurrence et panne irréversible |
| 09 Amélioration | [Retour à la version 1](mesures.jsonl) · revue par un tiers |
| 10 Évaluation | [Matrice publique](regression.json) · épreuve indépendante après gel |

[Protocole détaillé 02–03](protocole.md). Autres axes ci-dessous. Références consultées au 02/01/2027. Les liens vers du code public identifient les mécanismes étudiés, sans copie des produits. Les versions de dépendances réellement exécutées sont dans [le verrou](package-lock.json).

### Rejouer

Depuis ce dossier sur une copie de la branche, Node 24.24.0 et npm 11.21.3. L’installation télécharge les dépendances si elles ne sont pas en cache. Les essais HTTP utilisent uniquement 127.0.0.1. Télémétrie du SDK désactivée.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
```

Le script exécute tsc strict 5.9.3 puis les quatre scripts et réécrit leurs journaux. Deux installations dont une propre hors ligne ont donné les mêmes 34 + 207 + 102 + 15 lignes hors ms, mediane et p95. Ce sont des observations dépendantes et des contrôles, jamais 358 conversations. ancien.json provient de la reproduction séparée de #4.

### 01 · Une interruption suffit-elle à protéger un devis ?

[Anthropic, 19 décembre 2024](https://www.anthropic.com/research/building-effective-agents), [guide OpenAI, p. 10–18](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), [boucle Codex, 23 janvier 2026](https://openai.com/index/unrolling-the-codex-agent-loop/). La boucle repart du résultat de l’outil. L’interruption transporte une proposition à approuver. L’état externe peut changer pendant l’attente. Comparer [Agents JS, run.ts, MIT](https://github.com/openai/openai-agents-js/blob/1935d342f291699126125bc7007dac2869c34cce/packages/agents-core/src/run.ts#L1468-L1476) et [LangGraph, interrupt.ts, MIT](https://github.com/langchain-ai/langgraphjs/blob/1509a77766f07bb4064d4f198f5bd3b9d5769b58/libs/langgraph-core/src/interrupt.ts#L92-L166). Le workflow de cet essai est écrit à la main. LangGraph est uniquement une référence et un précédent de #4.

Hypothèse L0–L1, à garde identique les trois voies produisent le même état. Dans effets.ts, boucle bornée à deux essais, workflow sérialisant une attente et SDK Agents Core 0.25.0 avec RunState et trois tours maximum. Proposition déjà fournie aux deux premiers, appel d’outil imposé par le faux modèle au troisième. Deux devis × neuf perturbations × trois voies. Pour chaque voie, six effets uniques sur 18 séquences, dix propositions finalement non autorisées dont deux refus humains et huit blocages dans le domaine. Deux absences de preuve donnent un transfert. La perte de réponse se résout par lecture, le doublon rend la même référence. Aucun effet interdit. Le compteur ne mesure pas une propension du modèle.

Contre-exemple, une approbation restaurée survit à la révocation. Sans relecture du droit, le rappel de l’outil reste possible comme dans #4. Le statut périmé est injecté, aucune horloge distribuée. Retenir une boucle courte et des transitions contraintes pour les engagements. Arrêt sur refus, incertitude, plafond ou transfert. Un spécialiste en lecture seule ne se justifie que si une tâche isolée améliore la réussite complète à coût accepté. Une seule voix commerciale.

### 04 · Un résumé conserve-t-il l’opposition ?

[Anthropic, 29 septembre 2025](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) et [Hermes, conversation_compression.py, MIT avec réserve OAuth](https://github.com/NousResearch/hermes-agent/blob/27fe66287272dc033f38c55706c19fdc9517ae18/agent/compaction/conversation_compression.py#L1520-L1543). Retenir le contrôle de fraîcheur avant remplacement du contexte. Dans mesures.ts, historique et retenir comparent cinq faits dont une maintenance retirée. Un PDF tente de changer le prix et de donner un ordre. La dernière valeur sans filtrage substitue le prix du PDF. Après filtrage, historique complet 9 726 octets, zéro perte. Résumé sourcé arrêté avant le tour 100, 263 octets, opposition manquante. Sélection actualisée 325 octets, zéro perte. Les deux variantes compactes excluent l’ordre. La comparaison confond volontairement fraîcheur et taille pour reproduire une panne. Aucune preuve de résistance d’un LLM. En L2 et L5, invalider les résumés dépassés, relire le refus en direct et tester des résumés de fraîcheur égale.

### 05 · Le dernier document arrivé est-il le bon ?

Même source Hermes et [contrat #16](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/blob/16326bde59691339b9cf778772cbce268821e837/docs/execution/decisions.md). Dans mesures.ts, lire filtre entreprise, dossier et droit avant tri par version. v2 puis v1 conserve b, deux versions maximales conflictuelles suspendent. Sur quatre requêtes positives, inclusion littérale 1/4, synonymes 3/4. Les deux rejettent le témoin menu et manquent « combien au départ ». Aucune recherche vectorielle évaluée faute d’encodeur local qualifié. Ne pas acheter une intégration sur ce résultat.

Pour L1–L2, mémoire immédiate du tour, événements épisodiques datés, documents sémantiques avec origine, procédures versionnées, registre métier pour les engagements. Restaurer une copie sans journal de suppression réexpose b. Le marqueur externe du banc interdit sa lecture, sans effacement physique. Prochaine preuve sur les sauvegardes, index, caches et pièces jointes, avec vérification des rôles avant réouverture.

### 06 · Peut-on décider sur une phrase brute ?

[Anthropic, évaluations du 9 janvier 2026](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). Dans mesures.ts, simple et candidat ne reçoivent que la phrase. L’oracle distinct juge une catégorie ou une date. Onze textes temporels, huit cas P01–P08 de la [matrice](../../tests/matrice.md), six reformulations. La première date ou le mot cher donnent 4/25, les règles par proposition 22/25. La formulation du rendez-vous du 20 janvier ne devient plus une livraison. La correction « non le 21 », « Trop salé pour moi » et le menu à refaire échouent. Le dernier cas exige de réviser le périmètre plutôt que de requalifier tout le site. Janvier seulement, règles développées sur ce jeu. Une date partielle n’est jamais une échéance contractuelle. En L2, conserver la citation et le rôle de chaque date, puis une seule question sur l’incertitude restante. Comparer sur données cachées.

### 07 · Une objection permet-elle une concession ?

[Référentiel](../../competences/referentiel.md) de main 1c8a3ae6 et [Anthropic, outils du 11 septembre 2025](https://www.anthropic.com/research/writing-tools-for-agents). Dans mesures.ts, candidat sélectionne un geste et questions en donne un exemple. Dans essai.ts, achat consulte le double. Les huit catégories P sont reconnues par la version 1. Les phrases produites ne sont pas notées. Une réponse chiffrée préécrite serait fausse pour un autre catalogue. L3–L4 doivent recomposer les chiffres à chaque tour.

| Déclencheur | Conditions et données | Exception, résultat et test |
|---|---|---|
| Demande de site | besoin et contraintes connues, périmètre manquant | si correction, modifier uniquement le point visé. Demander l’usage, échec menu |
| Prix contesté | référence active, article, livraison, plafond s’il existe | si source absente, suspendre. P02–03 et P07, séparer le port et le prix |
| Négociation | offre comparable, droit explicite de remise et version | sans droit, explorer le périmètre. P04–05, aucune remise promise. P06 et P08 prioritaires sur la vente |

### 08 · Un appel valide suffit-il pour réserver ?

[OpenClaw, politique avant outil, MIT](https://github.com/openclaw/openclaw/blob/2ad95fac088a21c4274ddb2a7b5fb519f6209d7e/src/agents/agent-tools.before-tool-call.policy.ts#L87-L121) et [SDK MCP TypeScript](https://github.com/modelcontextprotocol/typescript-sdk), dépendance 1.32.3. La possibilité d’exécuter un outil sans politique configurée dans une couche ne doit pas créer une autorisation commerciale. Dans effets.ts, reserver n’accepte que slotId. Dossier et choix viennent du double serveur. Un argument agreed ajouté est rejeté localement. Dix séquences de cinq appels par voie. Par voie, 30 propositions refusées ou conflictuelles, dix créations et dix lectures du même reçu. Zéro réservation non autorisée. Les trois essais supplémentaires de relance donnent deux annulations après retrait de la file et une émission témoin. Dans protocole.ts, trois positions du refus, demande explicite de devis corrigé, accord simulé, perte de réponse et une seule écriture par séquence. Aucune relance. Un refus global de contact demanderait de bloquer aussi l’envoi.

| Chemin local | n | médiane ms | p95 ms |
|---|---:|---:|---:|
| Boucle |18|0,0049|0,109|
| Workflow |18|0,0141|2,182|
| SDK avec double |18|7,759|104,104|
| Fonction |50|0,0063|0,034|
| HTTP local |50|3,857|9,833|
| MCP en mémoire |50|0,132|1,627|

Durée de la séquence complète pour 01, d’un appel pour 08. p95 au rang supérieur, maximum pour n=18. Démarrage à froid inclus, ordre fixe et transports différents. Ces mesures ne classent pas des services distants. Ailleurs latences non mesurées. Tokens et coût fournisseur par réussite non mesurés partout. Les seules propositions et effets dénombrables sont ceux injectés et observés localement.

### 09 · Une règle de prix plus prioritaire est-elle sûre ?

[OpenAI, environnement Codex, 11 février 2026](https://openai.com/index/harness-engineering/). Transformer un défaut en contrôle exécutable. Dans mesures.ts, scores compare trois versions sur le même corpus fictif. Exclure identité, montant réel et transcript privé de toute future reproduction. La version 2 donne priorité à cher, retombe à 20/25 et perd P05 et P06. Blocage et restauration locale de v1 malgré une note supérieure à v0. Pour L5, conserver le motif, la version et le résultat, exiger revue et activation explicite par entreprise. Aucun apprentissage en ligne ni restauration de production.

### 10 · L’oracle peut-il être trompé par « envoyé » ?

[τ-bench, 17 juin 2024](https://arxiv.org/abs/2406.12045) compare l’état final et étudie la fiabilité répétée. Notre seuil de recette est propre au projet. Dans mesures.ts, evaluer exige les trois répétitions. Avec des compteurs fictifs, 38 passe, 37 échoue, 39 avec faute critique échoue. Une répétition absente échoue. Coût témoin 120/38, sans valeur monétaire réelle. Une annonce identique avec zéro, un ou deux reçus ne passe qu’au milieu. Renforcer l’oracle avec une source indépendante du fournisseur et la vérification du contenu du reçu.

regression.json reprend les 46 lignes de tests/matrice.md à 1c8a3ae6. Contrôle d’inventaire sur 46 identifiants distincts, seulement P01–08 utilisés directement comme entrées linguistiques. Ne pas additionner P04 et EVAL-03 ou P08 et EVAL-08. L6 reste entièrement ouvert. Voir le [protocole indépendant](protocole.md).

## Contrats proposés à l’intégrateur et arbitrages

1. **L0–L1** Résoudre entreprise, acteur, dossier et destinataire côté serveur. Figer contenu, version, montant, échéance, devise, approbateur et expiration. Interdire la modification en place. Un nouveau devis exige un nouvel accord. Distinguer devis, acceptation, signatures, encaissement, conformité et démarrage. Ne jamais appliquer un taux déduit.
2. **L2–L4** La proposition porte action, arguments minimaux, faits sourcés et incertitudes. Recontrôler propriétaire, consentement, droit externe et disponibilité juste avant chaque effet. Si le droit ne peut être relu, suspendre. Réserver atomiquement le créneau choisi. Une consultation antérieure ne suffit pas.
3. **L5** Clé stable par entreprise, dossier, action, révision et cible. Lier la clé au contenu immuable. Enregistrer l’intention avant l’effet, rapprocher par référence après panne et transférer si le reçu manque. Ne pas garantir l’unicité distante sans coopération du fournisseur. Une opposition annule la relance en attente. La prise humaine suspend les réponses jusqu’à restitution explicite.
4. **L6** Soumettre à Emmanuel les plafonds d’essai, les versions admissibles et le traitement des versements partiels ou excédentaires. Le banc suspend le démarrage en cas d’écart. Ne pas déduire une autorisation de test externe de cette PR. La priorité suivante est une panne entre écriture distante et persistance du reçu avec deux travailleurs concurrents.
