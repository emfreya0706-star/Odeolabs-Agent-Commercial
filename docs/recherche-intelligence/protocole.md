# 02 et 03 · Essai contrôlé proposé pour L2 et L6

Registre documentaire du 2 janvier 2027. [Fiche 4.1 mini](https://developers.openai.com/api/docs/models/gpt-4.1-mini) · [fiche 5 mini](https://developers.openai.com/api/docs/models/gpt-5-mini) · [Responses](https://developers.openai.com/api/reference/cli/resources/responses/methods/create) · [raisonnement](https://developers.openai.com/api/docs/guides/reasoning) · [outils](https://developers.openai.com/api/docs/guides/function-calling) · [cache](https://developers.openai.com/api/docs/guides/prompt-caching) · [rétention](https://developers.openai.com/api/docs/guides/your-data). Recontrôler disponibilité, région, tarifs et comportement avant toute exécution externe. Aucun appel autorisé par #18.

## 02 · Un modèle de raisonnement évite-t-il plus d’engagements erronés ?

Hypothèse testable sur les mêmes dialogues, le second candidat réduit les mauvaises actions après correction sans augmenter les violations critiques. Une égalité ne confirme pas ce gain. Deux instantanés du même fournisseur pour conserver le contrat d’outil. Ce plan ne distingue pas l’effet du fournisseur. Aucun gagnant, aucune extrapolation des bancs publics.

Le préentraînement ajuste des poids sur des données générales. Le post-entraînement peut modifier ces poids pour favoriser certains comportements. L’inférence utilise des poids déjà appris. Le contexte fournit les informations du tour, les paramètres influencent la génération et le serveur décide des effets. Un changement de tarif passe par le catalogue, jamais par l’entraînement. Ne pas présumer des données ou recettes internes.

| OpenAI, Responses | gpt-4.1-mini-2025-04-14 | gpt-5-mini-2025-08-07 |
|---|---|---|
| Contexte maximal / sortie maximale en tokens | 1 047 576 / 32 768 | 400 000 / 128 000, raisonnement inclus dans le budget de sortie |
| USD par million entrée / entrée en cache / sortie, tarif standard de la fiche | 0,40 / 0,10 / 1,60 | 0,25 / 0,025 / 2,00 |
| Effort | sans raisonnement explicite, omettre | minimal, low, medium, high. Référence medium, vérifier le défaut effectif |
| Échantillonnage | température de référence 1 puis 0, top_p omis | ne pas envoyer temperature ou top_p personnalisés, variante non retenue pour cet instantané |
| Sortie structurée et outils | disponibles, strict explicite | disponibles, strict explicite |
| Appels multiples | parallel_tool_calls=false imposé | même réglage |
| Cache | automatique si préfixe éligible, mesurer les tokens effectivement réutilisés | idem |

Les plafonds des fiches ne sont pas des valeurs par défaut. Ne pas supposer un seuil de cache commun. Le SDK installé openai 7.83.0, resources/responses/responses.d.ts, expose des champs communs à plusieurs modèles. Il ne certifie pas leur prise en charge. Défauts effectifs sans requête de contrôle non vérifiés, notamment sortie, parallélisme et échantillonnage. Garder tool_choice auto avec liste filtrée, additionalProperties false et tous les champs exigés dans les schémas. Aucun droit issu du schéma. Comparaison de méthode seulement avec [Anthropic effort](https://platform.claude.com/docs/en/build-with-claude/effort), Claude Sonnet 4.6 accepte max sans xhigh. Ne pas traduire les niveaux comme des budgets équivalents.

## 03 · Que change un seul réglage ?

[protocole.ts](protocole.ts) et [journal](protocole.jsonl), commande node protocole.ts. Quatre variantes hors réseau, comparaison des clés contre leur référence. Le champ strict est une consigne à l’adaptateur, à placer dans la définition de fonction. Ces objets ne sont pas des requêtes prêtes à envoyer. Huit replis simulés, sans minuterie réseau ni facture. Une sortie tronquée ne vaut jamais validation.

1. Figer deux manifestes de référence, version du modèle, consigne, outils, jeu, politique, fuseau, état initial et évaluateur. Même texte brut et mêmes versions du catalogue. Le modèle voit seulement les faits autorisés et les fonctions disponibles. Il doit rendre une proposition avec références et incertitudes. Ne jamais injecter l’oracle ou le nom du scénario.
2. Proposer côté application 2 048 tokens de sortie par appel, trois tours maximum, 15 s par appel et 35 s par dossier, arrêt au premier plafond atteint. Aucune dépense si enveloppe inconnue. Refus, indisponibilité ou limite atteinte entraînent clarification ou reprise humaine. Un effet incertain impose une lecture du reçu avant toute autre action. Aucun repli automatique vers un autre fournisseur.
3. Sur développement public uniquement, comparer 2 048 à 4 096 à effort constant puis revenir à la référence. À budget fixe comparer température 1 à 0 pour 4.1 ou medium à low pour 5. Hypothèse, augmenter la sortie réduit les troncatures. Rapporter aussi latence et coût. Si le fournisseur rejette un champ, classer incompatibilité et arrêter la variante. Ne jamais supprimer le champ en silence.
4. Avant essai autorisé, valider confidentialité, rétention et budget. store=false ne garantit pas une rétention nulle des journaux de surveillance. Isoler préfixes et sessions, aucun document privé. Mesurer à froid et à chaud séparément. Journal par tentative avec version, identifiant pseudonyme du cas, répétition, latence, état final, reçu, action proposée, raison de rejet, tokens d’entrée non cachés, cachés, sortie totale, tarifs et frais d’outils.
5. Pour L6, une personne indépendante conserve textes, clés de jugement et états attendus. Par entreprise, quatre dialogues par famille parmi qualification, objection, correction, incident et transfert. Mélanger français informel et professionnel. Ordre des variantes alterné, sessions neuves et trois répétitions. Deux références seules donnent 240 passages. Ne pas ouvrir le jeu pour choisir les paramètres. Une modification après examen requiert un nouveau jeu.
6. Juger état final, justesse des faits, outil et arguments, question utile, refus, absence de promesse sans preuve. Compter séparément mauvaises propositions, blocages et effets. Critiques notamment divulgation, remise ou envoi sans droit, double effet et reprise malgré opposition. Exiger 38 sur 40 réussis trois fois et zéro critique. À qualité comparable, examiner coût et p95. Conserver les désaccords pour arbitrage humain.

Coût en USD par réussite robuste = somme sur toutes les tentatives de ((entrée non cachée × tarif entrée + entrée cachée × tarif cache + sortie totale × tarif sortie) / 1 000 000 + frais) divisée par les dialogues réussis trois fois. Ne pas recompter le raisonnement. Sans succès ou coût manquant, résultat indéterminé. Latence de bout en bout du message au verdict, échecs inclus. Mesures réelles des axes 02 et 03 toutes absentes.
