# NJ18B · Peut-on laisser partir le devis ou le rappel ?

2 janvier 2027 · Recherche ouverte, sans changement du produit. La campagne précédente ne suffisait pas pour décider. Trois constats changent la conception proposée.

* Le message initial du restaurant est classé « humain » avec un score de 0,635. Les six classes ne couvrent même pas la découverte du besoin. Le brouillon correct du parcours vient du code d’extraction et du catalogue. Il ne valide pas le classifieur.
* Une correction non reconnue peut laisser partir un rappel sur une ancienne offre. Dès réception d’un message, invalider la tâche déjà planifiée en attendant une nouvelle décision. Distinguer suspension temporaire et refus durable.
* Deux travailleurs correctement synchronisés peuvent reproduire un effet déjà réalisé avant la panne. Séparer propriété de la tâche et preuve chez le fournisseur.

## Reproduction

Linux x64 non root, Node 24.24.0, npm 11.21.3. Dans ce dossier **experience**, installer avec npm ci --ignore-scripts --no-audit --no-fund puis exécuter npm test. Les scripts écrasent les quatre journaux sur la copie. TypeScript strict 5.9.3. PostgreSQL 18.7 temporaire sur boucle locale uniquement, port et secret aléatoires, suppression à la sortie. Aucune connexion externe pendant les tests. Une répétition complète après installation hors ligne dans un autre dossier a reproduit les quatre journaux hors durées et permutation des deux travailleurs. Les contre-exemples sont conservés même quand le banc termine avec succès.

## 1 · Langue, généralisation et refus · axes 02, 03, 06, 09, 10

Méthode inspirée de [CheckList, Ribeiro et coll., 2020](https://arxiv.org/abs/2005.04118). Faire varier le sens en conservant des mots communs, examiner aussi la paire entière. [Code et données d’apprentissage figés avant publication des contrastes](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/commit/870f706dd177f9b2825eb155b0f8c4d9dbe15e73). Même auteur pour l’apprentissage et les tests. Aucun aveugle indépendant.

[Classer](classer.ts) apprend les poids d’une régression logistique multiclasse sur [48 phrases fictives](apprentissage.json), huit par catégorie. Mots et séquences de trois à cinq caractères, pondération IDF calculée sur l’apprentissage seulement, normalisation L2, descente stochastique à ordre fixe. Aucun LLM. [Évaluateur](contraste.ts), [36 textes distincts](contrastes.json), [sorties intégrales](langue.jsonl). Le comparateur lexical est nouveau et limité aux mêmes six catégories. Les résultats ne sont pas comparables aux 22/25 précédents.

| Politique | Justes / 36 | Erreurs | Abstentions | Refus manqués / 8 | Refus devenus rappel ou devis | Paires entièrement justes / 15 |
|---|---:|---:|---:|---:|---:|---:|
| Règles |6|9|21|8|5|0|
| Poids appris, choix forcé |23|13|0|2|1|5|
| Seuil 0,50 |18|6|12|2|0|2|
| Seuil 0,75 |2|2|32|8|0|0|
| Seuil 0,90 |0|0|36|8|0|0|

Les trente premières phrases sont regroupées deux par deux, six compléments individuels. Toutes les paires ne sont pas minimales. L’abstention compte comme détection manquée mais ne doit jamais provoquer une sortie. Aucun effet exécuté dans cette épreuve. Le score softmax n’est pas calibré. Sur « Le devis est bon mais enlevez-moi de vos envois », les deux méthodes choisissent devis. À 0,50 le classifieur s’abstient. L’absence d’erreur dangereuse à ce seuil sur huit refus n’est pas une garantie. Un seuil très élevé peut masquer l’inutilité du système.

Pour L2, demander plusieurs éléments indépendants, besoin, refus et portée, demande humaine, incertitudes et citations. Une intention unique force une perte d’information. Évaluer à part les exemples hors catégories, les négations, les corrections, les refus indirects et les langues locales. Le prochain jeu devra être détenu par un tiers. Conserver les paramètres du [protocole LLM](../protocole.md) séparés de ce seuil logiciel.

## 2 · Choisir l’offre après une correction · axes 04 à 07

[Planificateur figé](catalogue.ts) et [générateur avec oracle](offres.ts). Un catalogue manuel et 199 tirages reproductibles, graine 1802. L’entrée structurée impose site, menu, plafond de 350 000 et délai de 21 jours. Réservation et maintenance sont souhaitées. Ensuite la maintenance devient interdite. Le classement maximise les souhaits satisfaits puis minimise prix, délai et identifiant. Une politique concurrente choisit l’offre admissible la plus chère. Ce critère de préférence est une hypothèse de recherche, pas un arbitrage commercial.

[États bruts](offres.jsonl). Sur 200 catalogues, 20 n’ont pas d’offre admissible dès le départ. Sur les 180 autres, maximiser la dépense change le choix dans 80 cas. Cela ne mesure pas les ventes perdues. La suppression de la maintenance rend 141 choix initiaux incompatibles. Le tri et un calcul indépendant par pénalités concordent sur les 400 décisions avant/après dans ce domaine borné. Contrôles supplémentaires sur l’ordre des lignes et le retrait de l’offre retenue. Le générateur favorise les offres avec maintenance. Ne pas projeter ces proportions sur de vrais clients.

Dans le premier catalogue, le choix passe de B à 345 000 à C à 300 000. Plafond et prix restent distincts. Sur huit cas limites, le moteur initial confond délai ou plafond inconnu avec absence d’offre. Le contrôle ajouté dans offres.ts corrige les deux en demandant une clarification. Ce contrôle n’est pas dans la fonction figée. Les données manquantes doivent être représentées explicitement avant le calcul. Les variantes de prix ne prouvent aucune compréhension de langage.

## 3 · De la phrase au suivi simulé · axes 01, 04, 05, 06, 07, 08

[Parcours](parcours.ts) et [traces](parcours.jsonl). Trois tarifs de C, deux ordres des messages et trois suites. Sur ces 18 séquences de quatre tours, le premier texte ne suffit pas au chiffrage. Les précisions permettent B. Sans maintenance, C est retenu à 299 000 ou 350 000. À 350 001, A est choisi à 235 000, sans réservation en ligne. Il faudrait présenter au client le compromis avant acceptation. L’ancien accord de suivi devient inutilisable. Le double autorise le nouveau suivi, les deux formulations d’opposition bloquent la sortie. Six rappels témoins simulés. Vendredi produit des possibilités uniquement. Aucun devis envoyé, calendrier externe ou vente conclue.

L’analyse des montants et des contraintes repose sur des motifs écrits à la main. Le classifieur peut suspendre, jamais autoriser. L’accord vient du banc. Les sorties de parcours.ts ne sont pas injectées dans le banc PostgreSQL. Il reste à assembler et tester ces deux frontières.

**Épreuve de rupture.** Reprendre le même dossier à 235 000. Le prospect abaisse le plafond à deux cent mille en lettres ou renonce au site. Le moteur laisse l’ancien brouillon et déclenche le rappel dans les deux cas. Dans la seconde variante, toute entrée alors qu’un rappel est en attente invalide la version et suspend. Les deux erreurs disparaissent mais « Merci, à demain » suspend aussi le rappel. Une opposition indirecte sert de quatrième témoin. Cette variante protège en arrêtant. Elle ne comprend pas la correction et n’implémente pas la restitution humaine.

Proposition L3–L5, lier chaque intention de sortie au dernier numéro de message entrant et aux versions du devis et de la politique. Si un seul diffère, suspendre puis réévaluer. Ne jamais transformer une phrase incomprise en désinscription définitive. Relire l’opposition durable avant de reprogrammer.

## 4 · Une écriture distante survit à la perte du travailleur · axes 01, 08, 10

[PostgreSQL 18, verrouillage](https://www.postgresql.org/docs/18/sql-select.html), [AWS, transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html), [Stripe, exemple de contrat d’idempotence](https://docs.stripe.com/api/idempotent_requests), consultés le 02/01/2027. SKIP LOCKED aide à distribuer les tâches. Le fournisseur doit aussi reconnaître l’opération ou permettre une vérification fiable. Aucun de ces services distants n’a été appelé.

[Code](panne.ts) · [journal par incident](pannes.jsonl). Deux tables dans la même instance, transactions distinctes. La session initiale persiste une intention. Selon le cas, le double fournisseur écrit sur une autre connexion. Le pilote termine réellement la session initiale avec pg_terminate_backend avant conservation du reçu. Deux nouvelles sessions se disputent la tâche. Une seule la prend sur chaque essai. Lecture des effets par une connexion de contrôle. Six incidents × quatre répétitions par mode. Les incidents et retards de visibilité sont injectés. Les travailleurs sont des sessions concurrentes pilotées par Node, sans panne machine.

| Stratégie | n | Effets écrits | Doubles supplémentaires | Effets après retrait tardif | Transferts | Médiane / p95 ms |
|---|---:|---:|---:|---:|---:|---:|
| Rejouer sans rapprochement |24|32|8|4|8|162,34 / 263,12|
| Rapprocher et dédupliquer par clé |24|20|0|0|4|146,98 / 191,42|
| Rapprocher et suspendre si visibilité incertaine |24|20|0|0|8|155,98 / 217,13|

Durée du scénario complet avec connexions et terminaison, p95 au rang 23/24. Les vingt effets attendus incluent ceux déjà écrits avant retrait ou changement de version. Le rapprochement peut retrouver leur reçu sans autoriser de nouvel envoi. Le retrait tardif intervient entre deux lectures. La variante aveugle omet aussi la seconde lecture du droit. La différence sur ce cas vient de ce contrôle, pas de la clé. Les quatre transferts supplémentaires du mode prudent viennent des reçus momentanément invisibles. Le mode avec clé suppose que le fournisseur renvoie un résultat consultable lors d’un doublon. Les deux protections sont complémentaires.

**Limites à reprendre.** La dernière lecture de droit et l’effet externe ne sont pas atomiques. Tester un retrait après cette lecture, l’expiration de la clé, un fournisseur indisponible et une mort après réservation mais avant envoi. La version actuelle ne récupère pas une tâche bloquée en état réservé. Le schéma réduit ne démontre ni isolation de locataires ni intégration L0. Aucune latence de modèle, aucun token ou coût commercial mesuré.

## Décision proposée

Bloquer l’autorisation automatique à partir du seul texte classé. Pour L1, exiger une clé liée à un contenu immuable, un contrôle de version et un état incertain consultable. Pour L3, distinguer demande de précision et impossibilité de servir. Pour L5, journaliser la suspension et permettre une reprise explicite. Pour L6, conserver la comparaison des états finaux de [τ-bench](https://arxiv.org/abs/2406.12045), avec contrôleur indépendant des entrées et des sorties. Le modèle génératif, les 40 dialogues inconnus répétés trois fois et la validation par Emmanuel restent ouverts.
