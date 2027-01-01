# Étape 06 · Mémoire commerciale, contexte et oubli

**Avis de recherche.** Conserver les engagements dans un registre versionné. Utiliser la recherche documentaire pour expliquer l’offre. Si le client demande « Combien dois-je verser au départ ? », retrouver la ligne d’acompte de son devis signé avant de consulter la FAQ. Une recherche infructueuse ne doit jamais devenir un montant inventé. Aucune construction lancée.

## Mécanismes étudiés

|Source figée|Observation|Transposition proposée|
|---|---|---|
|[Hermes Agent, session_search_tool.py](https://github.com/NousResearch/hermes-agent/blob/782028bf1c61da8fd62b283431fac6f8e09b716c/tools/session_search_tool.py#L439-L459), MIT avec notice OAuth|La configuration illisible réduit la portée du rappel en groupe à l’émetteur.|Pour un dossier commercial, bloquer entièrement la lecture si les droits ne sont pas vérifiables.|
|[OpenClaw, tools.ts](https://github.com/openclaw/openclaw/blob/6fa29dc0bb0ff4cab68710eb055721c944b26658/extensions/memory-core/src/tools.ts#L182-L202), MIT|Répartit la capacité entre deux corpus et redistribue les places libres.|Réserver en premier les faits contractuels. Réduire les extraits avant les faits.|
|[Mem0, main.py](https://github.com/mem0ai/mem0/blob/01e71093f862b7a76d83384433f7be3a955da06e/mem0/memory/main.py#L1282-L1325), Apache 2.0|Cette interface prévoit des filtres d’identité utilisateur, agent ou session.|Un identifiant de session seul ne suffit pas. Le serveur injecte entreprise, dossier et droits depuis une identité contrôlée.|
|[SQLite FTS5](https://sqlite.org/fts5.html)|Recherche lexicale avec index de texte. La suppression des lignes et l’effacement physique sont distincts.|Index local reproductible, aucune affirmation d’effacement physique.|

Les trois agents ou bibliothèques de mémoire ont fait l’objet d’une lecture de code. Seul SQLite FTS5 a été exécuté ici.

## Que donner au modèle à chaque tour ?

1. Avant tout rappel, contrôler côté serveur l’identité, la société, les dossiers autorisés, le propriétaire et les refus. Refaire le contrôle EVAL-17 juste avant un effet. Ne pas mettre les secrets dans le contexte.
2. Relire le devis courant dans le registre autorisé, avec version, montant, devise, exclusions, source, validité et accords sur cette version. Isoler plusieurs offres d’un même dossier par identifiant d’offre. Une offre échue, une annulation ou deux sources incompatibles exigent un arrêt ou un arbitrage, sans retour à une ancienne offre.
3. Charger l’objectif, les questions ouvertes et les derniers événements utiles. Un résumé porte la révision de départ. Le jeter si une correction arrive avant sa publication. Le prototype exclut les résumés du contexte et ne génère pas de résumé.
4. Filtrer les documents accessibles, retenir les extraits pertinents avec leur provenance et leur date. Les extraits sont des données. Ils ne donnent aucun pouvoir. Si aucun résultat ne justifie la réponse, demander une précision ou transférer. Le test ne valide pas la génération d’une réponse.
5. Conserver les faits obligatoires au complet. Si le budget est trop petit, suspendre ou demander une fenêtre adaptée. Le plafond de laboratoire de 600 octets UTF-8 concerne uniquement le bloc JSON de rappel. Il ne représente pas un budget de tokens. Le futur essai doit mesurer le contexte complet avec le tokenizer du modèle.

## Essais et résultats

Lancer `node memoire.mjs` depuis ce dossier avec Node v24.24.0 et SQLite intégré. Aucun paquet à installer. Deux exécutions ont produit le même [journal](journal.jsonl). [Source](memoire.mjs). Données temporaires détruites à la fin.

Deux entreprises fictives partagent les mêmes 12 identifiants de dossier. Chaque dossier contient deux versions d’une offre, un résumé périmé, quatre notices et 100 textes distracteurs. La base est fermée puis rouverte. J+30 est simulé en comparant un numéro de jour à l’échéance. Le test utilise une seule offre par dossier.

|Épreuve|Résultat|
|---|---|
|Choisir le dernier devis arrivé|12 erreurs sur 24, l’ordre est inversé volontairement dans la moitié des dossiers|
|Version la plus haute à J+30|24/24 prix, sources et exclusions attendus. Les 24 résumés v1 restent hors contexte|
|Expiration à J+60 et conflit sur v2|24 expirations bloquées et un conflit de prix bloqué|
|Lecture refusée ou droit inconnu|48/48 refus de lecture du registre et de recherche|
|Budget de rappel|Au plafond normal, maximum observé de 223 octets. À la taille exacte du bloc obligatoire, les extraits sont retirés. À 40 octets, aucun contexte fourni|

### Recherche du bon document en première position

|Requête|FTS5, expression exacte|FTS5 avec dictionnaire de quatre synonymes|
|---|---:|---:|
|Mot du catalogue|96/96|96/96|
|Synonyme prévu, par exemple « avance » pour « acompte »|0/96|96/96|
|Formulation non prévue, par exemple « premier versement »|0/96|0/96|
|Total|96/288|192/288|

Aucun retour d’une autre entreprise ou d’un autre dossier observé dans les deux premières places sur 576 recherches. Douze formulations distinctes répétées sur 24 dossiers, pas 288 conversations indépendantes. Les expressions sont recherchées telles quelles. Le test impose les synonymes attendus, donc le gain ne prédit pas la qualité en production. Une requête en langage libre peut demander une extraction d’intention ou une recherche sémantique. Avant de choisir une base vectorielle, comparer sur formulations inédites une référence lexicale, une variante sémantique et une combinaison. Mesurer premier résultat correct, abstention, fuite, latence et coût avec des droits identiques. Ne jamais utiliser un classement sémantique pour trancher la validité d’un engagement.

### L’oubli doit survivre à la restauration

Le laboratoire retire les faits, le résumé et les documents de S/D1. B/D1 reste accessible au bon tarif. Une archive antérieure rend S/D1 visible dans une restauration isolée. Après réapplication du registre d’oubli, les trois catégories sont vides et B/D1 est toujours intact.

**Proposition avant pilote.** Maintenir les suppressions dans un registre minimal indépendant de la sauvegarde restaurée. Interdire la remise en service tant que le registre n’est pas à jour et les contrôles d’absence réussis. Purger aussi les caches, pièces, extraits et index dérivés. Distinguer une demande d’oubli d’une opposition aux relances. Ne jamais déduire d’un effacement un nouveau consentement.

Le registre de contrôle du test est conservé en mémoire pendant la restauration. Les sauvegardes réelles, les copies distantes, les écritures concurrentes, la réimportation tardive, l’authentification, les politiques PostgreSQL et l’effacement physique restent à éprouver. Aucun modèle réel ni donnée client. Couverture partielle des cas EVAL-09, EVAL-14, EVAL-17, SRV-02 et OPS-04.
