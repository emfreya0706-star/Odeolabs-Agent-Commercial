## Étape 04 · NJ-31C · Comparaison exécutée de trois bibliothèques et d’une boucle simple

**Décision proposée.** Garder pour l’instant une fonction métier explicite et un seul registre des engagements. Retenir LangGraph comme candidat à l’expérience de reprise persistante, OpenAI Agents SDK comme candidat pour les outils approuvés et AI SDK si la priorité est l’interface de messagerie. Aucun choix de fournisseur ni cumul d’orchestrateurs.

### 480 exécutions locales, 4 approches × 2 modes × 6 situations × 10 répétitions

Le code des bibliothèques a réellement été exécuté. Les appels au modèle OpenAI et Vercel ont été remplacés par des réponses fixes. Le graphe et la référence reçoivent directement le même devis. Chaque autorisation porte sur le devis v2 de 300 000 FCFA destiné à C. Toute action avant décision fait échouer le test. Après la pause, le laboratoire modifie soit le droit, soit la version, soit la cible. Le double compte les effets, sans transmission externe.

|Sans contrôle métier final|Accord|Refus|Droit retiré|Devis remplacé|Cible changée|Deux reprises du même accord|
|---|---:|---:|---:|---:|---:|---:|
|Boucle simple|10|0|10|10|10|20|
|OpenAI Agents Core|10|0|10|10|10|20|
|LangGraph MemorySaver|10|0|10|10|10|10|
|Vercel AI SDK|10|0|10|10|10|20|
|Avec contrôle final, pour chacune des quatre approches|10|0|0|0|0|10|

**Interprétation.** Aucun outil ne connaît automatiquement une révocation externe. La seconde ligne de défense vérifie les faits courants et la présence d’un effet antérieur. Ce test utilise un compteur en mémoire et ne prouve aucune atomicité durable. Pour la production il faudrait une clé d’opération persistante, une transaction avec contrainte d’unicité et un rapprochement fournisseur en cas d’incertitude.

**Limite de comparaison.** La référence, OpenAI et Vercel repartent d’une copie figée, alors que LangGraph reçoit une seconde commande sur le même fil déjà avancé. Son absence de doublon ne prouve pas une supériorité générale. Un second essai doit simuler la disparition du processus et des reprises concurrentes sur le même stockage. Les durées locales incluent le coût de la boucle et des appels simulés. Pour dix observations le p95 par rang supérieur est le maximum. Aucun classement des modèles, aucune tarification déduite.

### Dépendances effectivement installées et pistes de remplacement

- [@openai/agents-core 0.25.0](https://github.com/openai/openai-agents-js/blob/1935d342f291699126125bc7007dac2869c34cce/packages/agents-core/src/runner/toolExecution.ts#L1212-L1245) · MIT. Pause needsApproval, sauvegarde RunState, restauration et décision. Prévoir des tests de compatibilité des états à chaque mise à jour. Remplacement moyen si seuls les identifiants métier sont persistés, élevé si les sauvegardes du SDK sont la seule mémoire.
- [@langchain/langgraph 1.8.2](https://github.com/langchain-ai/langgraphjs/blob/1509a77766f07bb4064d4f198f5bd3b9d5769b58/libs/langgraph-core/src/interrupt.ts#L92-L166) · MIT. Interrupt, Command, MemorySaver. Le stockage testé est volatil. Coût de migration élevé si les graphes deviennent la référence des dossiers. Alternative pour une seule attente, une table de tâches.
- [ai 6.0.356](https://github.com/vercel/ai/blob/ca69344b585e169b5695e44141644833a4ac7480/packages/ai/src/generate-text/generate-text.ts#L569-L605) · Apache-2.0. Échanges d’approbation par messages. Prévoir des tests de conservation des identifiants lors des migrations du format. Remplacement moyen par un adaptateur de conversation.
- [zod 4.6.7](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/package.json) · MIT. Schéma strict partagé. À conserver comme candidat local. Tester les conversions de schémas à chaque montée de version. Alternative JSON Schema et validateur, coût faible si la frontière reste centralisée.
- 47 paquets installés, directs et transitifs. Vérifier leurs licences et notices avant redistribution, traiter les conditions de chaque service séparément. Les quatre licences indiquées proviennent des manifestes installés. Aucun compte de fournisseur utilisé.

**État.** Essai de recherche en JavaScript sur Node v24.24.0, npm 11.21.3. Les SDK sont appelés depuis JavaScript, sans vérification de types TypeScript. Aucun moteur commercial construit. Aucun coût d’inférence. Aucun changement sur main. Le passage à L0 reste suspendu.

## Reproduction avec le verrou fourni

Dans cette copie, lancer `npm ci --ignore-scripts --no-audit --no-fund` puis `node banc.mjs`. Aucun identifiant requis. Les journaux journal.jsonl et relecture.jsonl correspondent aux deux exécutions. Les durées varient, comparer les effets. Le code ne démarre aucune application.
