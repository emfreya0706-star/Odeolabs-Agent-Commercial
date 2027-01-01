# Étape 08 · Outils et connecteurs commerciaux

## Décision proposée

Définir six actions métier stables. Le serveur vérifie les droits et les résultats quel que soit le transport. Une fonction locale suffit au calcul. Un adaptateur API direct est préférable pour une écriture dont il faut rapprocher la preuve. MCP est intéressant pour exposer plusieurs outils de manière uniforme, en commençant par des lectures. Un connecteur délégué est envisageable si ses droits, coûts, journaux et moyens de révocation sont vérifiables. Une seule autorité conserve le dossier et les clés d’opération.

## De la documentation au contrat local

|Action|Observation ou règle|Vérification proposée|
|---|---|---|
|calculate_quote|Le tarif du dossier provient du registre commercial approuvé.|Le modèle fournit une référence et une version. Le serveur calcule le prix en XOF et refuse une version caduque.|
|send_quote|Une approbation est limitée à une version et un bénéficiaire.|Relire propriétaire, cible et droits EVAL-17 avant émission. En cas de réponse perdue, consulter la preuve par clé stable.|
|book_appointment|[Google Calendar](https://developers.google.com/workspace/calendar/api/guides/create-events) prévoit un identifiant d’événement fourni par l’application.|Obtenir le choix explicite, vérifier la disponibilité puis préserver la référence en cas de reprise. Une clé seule ne garantit pas la disponibilité.|
|check_signature|[Docusign Connect](https://developers.docusign.com/platform/webhooks/connect/event-triggers/) distingue la fin du traitement par tous les destinataires des autres événements.|Exiger le document actuel et les deux signataires attendus. Ne jamais signer à leur place.|
|check_payment|[Stripe](https://docs.stripe.com/webhooks#handle-duplicate-events) traite le risque de notifications répétées.|Rapprocher la transaction auprès du fournisseur et vérifier entreprise, échéance, devise et montant. Une capture ou un simple message ne vaut pas encaissement. Cette source illustre un mécanisme. Aucun prestataire choisi.|
|upsert_lead|[HubSpot](https://developers.hubspot.com/docs/api-reference/crm-contacts-v3/guide) documente les identifiants des contacts.|Conserver un identifiant vérifié et limité à l’entreprise. Un nom seul ne permet pas de fusionner deux personnes.|

### Découverte et autorisation

La [spécification MCP Tools du 25 novembre 2025](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) décrit tools/list, tools/call, les schémas et les retours structurés. Parcourir les pages de résultats avant filtrage. Comparer le nom et le contrat au registre autorisé. Masquer les actions non disponibles. Une liste déjà chargée peut être périmée. Recontrôler les droits sur le serveur à chaque appel, y compris si l’outil est encore visible. Seul un résultat vérifié autorise une transition commerciale. Un résultat incertain suspend les actions dépendantes.

Séparer les connexions et secrets par entreprise. Les identifiants de périmètre proviennent de la session authentifiée, jamais du texte du prospect. Journaliser uniquement référence, action, motif, état et durée. Sur dérive de schéma ou droit inconnu, couper le connecteur concerné et maintenir le transfert humain.

### Coût et maintenance

SDK MCP 1.32.3 et Zod 4.6.7, paquets npm sous licence MIT selon leurs manifestes. Verrouiller les versions et rejouer les tests après mise à jour. Les contrats locaux facilitent le retrait du SDK. Une intégration directe implique de maintenir les changements de chaque API. Une plateforme déléguée ajoute ses frais et dépendances. Vérifier les conditions du fournisseur avant pilote. Recherche sur données fictives, sans accès client.

## Résultats du laboratoire · Node v24.24.0, npm 11.21.3

Depuis ce dossier, lancer les commandes suivantes. L’installation initiale nécessite le registre npm. Les essais ne demandent aucune clé. Ils utilisent la boucle réseau locale et des processus locaux.

```sh
npm ci --ignore-scripts --no-audit --no-fund
node test.mjs
node panne.mjs
node sortie.mjs
```

Une seconde installation propre, avec le verrou et le cache npm hors ligne, a donné les mêmes observations hors chronométrages. Les 98 paquets installés comprennent les dépendances transitives. Ces essais ne constituent pas une validation des licences transitives ni une recette de sécurité du déploiement.

### 1. Comparer les transports

[Code commun](domaine.mjs) · [Banc](test.mjs) · [Journal](journal.json)

Chaque passage commence avec un état fictif neuf. Six outils et 33 appels par série, cinq passages par transport en faisant tourner l’ordre, soit 495 appels hors découverte. Les mêmes fonctions métier traitent les trois voies. Les observations structurées sont comparées, après normalisation des erreurs de saisie. Les valeurs invalides attendues sont des cas de test réussis lorsqu’elles sont bloquées.

|Voie|Appels|Médiane d’une série de 33 appels|Maximum|
|---|---:|---:|---:|
|Fonctions locales|165|1,122 ms|38,199 ms|
|API HTTP sur 127.0.0.1|165|93,043 ms|252,970 ms|
|SDK MCP, transport en mémoire|165|14,967 ms|55,230 ms|

Les séries correspondent. Les temps incluent les assertions et l’initialisation des données. Seulement cinq mesures par voie, sans échauffement séparé. Les transports ne franchissent pas les mêmes frontières. Ne pas en déduire que MCP distant est plus rapide que HTTP. Coût d’inférence nul, tarif d’exploitation inconnu.

Le client MCP observe 6 outils, 5 après désactivation de l’envoi, puis 6 après réactivation. Une révocation distincte dans la politique métier bloque la demande même lorsque l’outil reste visible. Un ancien devis, le changement de cible ou la reprise humaine empêchent l’envoi. Un créneau pris impose un autre choix. Les signatures annulées et incomplètes ne déclenchent aucune confirmation. Une référence de paiement rejouée ne crédite qu’une fois les 90 000 FCFA. Le CRM refuse le prénom seul.

### 2. Interrompre un serveur MCP réel sur stdio

[Serveur de test](serveur.mjs) · [Client et assertions](panne.mjs) · [Journal](panne.jsonl)

Le client lance le serveur dans un processus distinct. Le service fictif stocke ses reçus dans SQLite. Une lecture de contrôle est effectuée par un autre processus, sans nouvelle écriture. Le test vérifie aussi le retrait d’un droit après découverte.

|Incident provoqué|Observation|Décision du laboratoire|
|---|---|---|
|Sortie du serveur avant insertion|Aucune preuve|Transfert simulé, zéro effet|
|Sortie après validation SQLite, avant réponse|Une preuve|Clôturer sans répétition|
|Texte de confirmation sans preuve structurée|Preuve retrouvée à la lecture|Ne rien confirmer avant la lecture|
|Deux appels simultanés depuis deux processus, dix paires|Un reçu par paire|Réutiliser la référence existante|
|Même dossier D et même v2 chez S et B|Deux reçus distincts, un par entreprise|Conserver le périmètre dans les clés|

La clé simplifiée entreprise, dossier, version est propre à ce seul envoi. En production inclure aussi action, identité de l’offre et destinataire, puis comparer les arguments immuables. La transaction SQLite ne couvre pas un service distant. Un reçu est une ligne de laboratoire, pas un message délivré. Le transfert ne crée pas encore de dossier humain.

### 3. Distinguer une réponse bien formée d’une preuve commerciale

[Cas de schéma](sortie.mjs) · [Journal](sortie.jsonl) · [SDK, serveur](https://github.com/modelcontextprotocol/typescript-sdk/blob/430ae35504035ccc309a7d199c74a12c20dd2962/src/server/mcp.ts#L355-L386) · [SDK, client](https://github.com/modelcontextprotocol/typescript-sdk/blob/430ae35504035ccc309a7d199c74a12c20dd2962/src/client/index.ts#L714-L760)

Avec un schéma de sortie explicite, le SDK renvoie une erreur si le résultat structuré manque ou si le montant est une chaîne. Un montant entier de 1 FCFA passe la vérification de forme. Seule la comparaison métier avec l’échéance de 90 000 FCFA l’arrête. Le témoin 90 000 passe les deux étapes. Le test porte uniquement sur le montant et la devise. L’origine, le compte et la référence restent indispensables.

## Limites et portée

Aucun Google Calendar, Docusign, HubSpot, paiement ou modèle réel. Aucun test MCP distant authentifié, renouvellement de jeton, pagination sur plusieurs pages, indisponibilité réseau longue ou commande hors périmètre d’une véritable entreprise. Les droits sont des données simulées. Les tests vérifient le chemin des outils, sans mesurer la sélection de l’outil par un modèle. Les connecteurs délégués sont comparés sur le plan de la conception uniquement. Couverture partielle, notamment EVAL-04, 06, 09, 10, 12, 14, 15 et 17. [Avis sur L0](../passage-l0.md).
