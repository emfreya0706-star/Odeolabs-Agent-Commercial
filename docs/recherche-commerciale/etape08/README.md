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
