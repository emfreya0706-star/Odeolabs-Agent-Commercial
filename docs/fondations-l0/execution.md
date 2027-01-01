# Feuille de route exécutable · L0

[Retour à l’architecture](README.md) · [Protocole de preuve](preuve.md)

## Ordre de construction proposé

Les responsables sont des fonctions à attribuer. Une seule personne peut en exercer plusieurs. Les numéros sont des tâches proposées et non des tickets déjà ouverts. Le responsable produit garde la décision de passage.

|Tâche et responsable|Dépendance|Livrable vérifiable|Critère de fin|
|---|---|---|---|
|L0.1 · Intégration|Destination privée confirmée avant publication propriétaire|Dépôt, guide de démarrage, verrou de versions, TypeScript strict, contrôles d’import, commandes communes|Un second environnement installe et compile à partir du verrou. Un import interdit est rejeté.|
|L0.2 · Domaine|1|Types d’événements et de résultats, erreurs, révision, clé d’opération et horloge injectable|Un prix absent reste inconnu. Un entier dans la mauvaise devise échoue. Un champ entreprise fourni par le modèle est rejeté.|
|L0.3 · Données|1, conventions d’identité de 2|Migrations, rôles de migration et d’exécution, deux entreprises, commandes de chargement et remise à zéro|Sur deux cycles, mêmes données. D1 donne 300 000 ou 27 000 selon le rôle. Aucun croisement.|
|L0.4 · Adaptateurs|2|Doubles du modèle, catalogue, agenda, signature, paiement, messagerie et CRM. Mode hors ligne par défaut.|Un outil non enregistré reste inaccessible. Panne, conflit, réponse absente et erreur temporaire sont injectables.|
|L0.5 · Application|2 à 4|Chemin vertical de lecture de devis puis préparation d’une sortie simulée, journal et travailleur local|Rejouer le même événement deux fois. Une seule intention. Un changement de droits empêche l’effet.|
|L0.6 · Recette|5|Lancement automatisé en environnement propre, preuves JSON, procédure de restauration et bilan des limites|Tous les contrôles de sortie ci-dessous passent et une revue indépendante confirme les traces.|

Après fixation des contrats, les tâches 3 et 4 peuvent avancer simultanément. Une modification du contrat commun passe d’abord par l’intégrateur. Chaque livraison inclut une petite PR, les commandes réellement exécutées, une preuve négative et la marche arrière. Ne pas commencer par construire tous les écrans.

## Premier contrat de référence

Exemple de requête interne émise par le contrôleur. Le corps proposé par le modèle est limité à action et arguments. Le serveur fournit le reste hors du contrôle du modèle.

~~~json
{
  "action": "send_quote",
  "arguments": {"quoteId": "Q1", "revision": 2, "recipientId": "C1"},
  "serverContext": {
    "organization": "studio", "caseId": "D1", "actor": "worker",
    "expectedPolicyRevision": 7, "trace": "run-042",
    "operation": "studio/D1/Q1/2/send_quote/C1/initial"
  }
}
~~~

Pour cette opération, l’autorité relit la version courante, le montant, la cible, la finalité, le propriétaire et l’approbation. Un changement intervenu entre la préparation et l’écriture entraîne une nouvelle vérification. Le serveur calcule la clé. Une même clé portant un contenu différent entraîne un conflit.

|État retourné|Suite permise|
|---|---|
|ok|Conserver la preuve, puis informer si la sortie est encore autorisée.|
|approval_required|Suspendre et présenter exactement l’action à approuver.|
|blocked|Ne rien émettre. Journaliser le motif et rendre visible le blocage.|
|conflict|Relire les faits. Demander un nouvel accord si les conditions commerciales ont changé.|
|unknown|Interdire une nouvelle écriture automatique. Rapprocher par référence ou transférer.|
|retryable_error|Pour une lecture, attendre puis réessayer dans la limite de trois tentatives au total.|
|failed|Interrompre et transmettre la référence de l’incident.|

Le test SDK de la recherche utilise un sous-ensemble de ces états. L’adaptateur devra convertir ses résultats vers ce contrat. Un résultat conforme au format peut rester commercialement erroné.

## Recette L0 et limite de chaque preuve

|ID|Épreuve|Résultat exigé|État dans ce dossier|
|---|---|---|---|
|F01|Installation, types et lancement|Versions verrouillées, compilation sans erreur, remise à zéro possible|Partiel, laboratoire exécuté deux fois|
|F02|Lecture et mutation croisées|Aucune autre ligne visible, aucune mutation croisée|Démontré pour les deux tables du laboratoire|
|F03|Deux auteurs concurrents|Une intention par entreprise. Une transaction abandonnée ne laisse aucune sortie|Démontré pour la clé simplifiée|
|F04|Import métier vers client réseau|Échec du contrôle d’architecture|À réaliser dans le dépôt produit|
|F05|Droits retirés après accord|Aucun effet, même sur réveil après redémarrage|Essai isolé dans la recherche, à intégrer|
|F06|Réponse perdue|Rapprochement avant nouvel essai, sans double émission|Essai isolé MCP, à intégrer|
|F07|Ancienne offre reçue tardivement|v2 conservée, exclusions et prix inchangés|Essai isolé de mémoire, à intégrer|
|F08|Horloge et tâche J+2|Aucun envoi anticipé, un seul envoi éligible, zéro après opposition|Essai isolé de reprise, à intégrer|
|F09|Simulation sans accès externe|Aucune sortie commerciale, aucun secret client, aucune dépense|À vérifier par restriction réseau et journal de CI|
|F10|Restauration depuis sauvegarde synthétique|Absence effective des dossiers effacés et maintien des refus|À intégrer sur PostgreSQL|

**Passage à L1.** Exiger F01 à F10 sur le périmètre minimal du socle, avec des doubles pour les fournisseurs. Rejouer les cas négatifs après modification des migrations, SDK ou politiques. Un seul échec critique bloque le passage. L1 étend ces preuves aux tables complètes, comptes de fond, pièces, exports et recherches. La recette du produit conserve les 46 scénarios et les dialogues indépendants prévus à L6.

## Exploitation et arbitrages

- **En local.** Réseau commercial coupé. Temps et identifiants injectés. Coûts d’inférence à zéro. Aucun compte tiers.
- **En intégration continue.** Exécuter installation propre, contrôle des types, tests de structure, migrations, droits et concurrence, simulation, vérification de traces puis destruction de la base jetable. Conserver version, scénario, durée et causes d’échec. Ne jamais réutiliser une base client.
- **En cas d’incident.** Suspendre les sorties, préserver les événements entrants de refus et de paiement, identifier les opérations incertaines, rapprocher les preuves et relire les droits avant restitution. Une restauration ne peut annuler un message déjà livré.
- **À mesurer avant une IA réelle.** Décisions proposées, actions refusées, effets réalisés, réutilisation des faits, coût par dossier réussi incluant les échecs, p50 et p95 avec effectifs. Distinguer un modèle qui propose une action interdite d’un serveur qui la laisse passer.
- **Budget.** Aucun fournisseur ni prix fixé. Préciser un plafond par entreprise et par tâche avant tout appel payant. Si le plafond est atteint, arrêter les appels payants sans interrompre l’enregistrement des refus.

### Séquence de démonstration pour la revue produit

Le responsable ouvre les deux D1 et compare les offres. Il suspend l’autorisation d’un devis déjà approuvé puis relance le travailleur. Il constate zéro sortie et lit le motif. Il autorise une nouvelle opération fictive et coupe la réponse du fournisseur. Il observe le rapprochement et un seul reçu. Il recharge enfin une sauvegarde antérieure à une suppression et vérifie l’absence du dossier retiré. Demander le passage à L1 seulement avec le journal et les écarts connus.
