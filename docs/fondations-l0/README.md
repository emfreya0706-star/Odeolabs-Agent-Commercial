# Odéolabs · Fondations techniques du commercial IA

**Plan L0 proposé le 1er janvier 2027 · [Ticket 5](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/5) · Revue produit requise**

**Décision recommandée.** Construire une application TypeScript modulaire, une base PostgreSQL et un travailleur qui reprend les tâches enregistrées. Un seul commercial s’adresse au prospect. Le modèle propose une action. Le serveur vérifie les preuves, les droits et les effets. Cette séparation permet de tester les engagements commerciaux avant de choisir le modèle.

**Résultat attendu à la sortie de L0.** Sur une machine propre, un développeur installe le projet, charge deux entreprises fictives, retrouve leurs deux offres du même numéro sans confusion, simule une action, interrompt puis relance le travailleur et retrouve une trace vérifiable. Aucune communication externe. L’équipe peut reproduire le test et remettre les données à zéro.

[Plan de réalisation et critères de recette](execution.md) · [Preuve PostgreSQL et limites](preuve.md) · [Plan général L0–L7](../../plan.md) · [Choix produit](../../DECISIONS.md) · [Recherche préalable, PR 4](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/pull/4)

## 1. Ce que nous reprenons des équipes de référence

|Pratique documentée|Adaptation proposée pour Odéolabs|Preuve attendue|
|---|---|---|
|[OpenAI, expérience Codex](https://openai.com/index/harness-engineering/) utilise un guide court qui oriente vers la documentation du dépôt et des tests de structure qui imposent les frontières entre couches.|Un AGENTS.md court renvoie au glossaire, aux décisions, aux contrats et aux commandes. Le module métier ne peut importer ni SDK IA ni client HTTP.|Introduire temporairement un import interdit dans un test négatif. Le contrôle d’intégration doit le rejeter.|
|[OpenAI Agents SDK, validation humaine](https://openai.github.io/openai-agents-js/guides/human-in-the-loop/) décrit les interruptions et décisions d’approbation.|Suspendre le dossier et enregistrer l’action exacte. Après reprise, recontrôler les droits actuels, y compris si le SDK conserve un accord.|Un devis approuvé avant révocation produit zéro envoi après redémarrage.|
|[OpenAI, pratiques d’évaluation](https://developers.openai.com/api/docs/guides/evaluation-best-practices) privilégie les évaluations propres à la tâche et leur répétition au fil des changements.|Conserver les erreurs déjà observées, puis réserver des dialogues inédits à une revue séparée. Mesurer refus, précision et coût par dossier.|Les cas date déjà communiquée et ancienne version reçue en retard bloquent une régression.|
|[Anthropic, conception des agents](https://www.anthropic.com/engineering/building-effective-agents) propose d’augmenter la complexité par besoin démontré.|Réserver le jugement du modèle à la qualification et à la formulation. Calculs, signatures, paiements et limites sont vérifiés par le serveur.|Comparer toute délégation à un agent unique sur les mêmes entrées et exigences.|
|[PostgreSQL, sécurité par ligne](https://www.postgresql.org/docs/18/ddl-rowsecurity.html) précise les exceptions liées aux rôles privilégiés.|Exécuter les tests métier avec des comptes de portée limitée. Le compte qui crée les tables ne sert jamais les requêtes client.|Deux rôles distincts travaillent sur D1. Les tentatives de lecture et d’écriture croisées échouent.|

Ces publications décrivent des pratiques publiques. Les choix de langage, schéma, seuils, coûts et organisation ci-dessous appartiennent à Odéolabs. Aucun accès à l’architecture interne d’OpenAI n’est supposé.

## 2. Architecture cible et limites

|Composant proposé|Responsabilité|Interdiction ou règle de dépendance|
|---|---|---|
|apps/api|Recevoir un événement, authentifier la provenance, résoudre l’entreprise et borner la requête.|Ne jamais déduire les droits du texte reçu.|
|apps/worker|Réveiller une tâche, relire les règles et rapprocher les résultats incertains.|Ne jamais faire confiance au consentement sauvegardé à la planification.|
|packages/domain|Prix entiers en XOF, états, conditions d’engagement et motifs de blocage.|Fonctions pures. Ni base, ni réseau, ni accès à l’heure système.|
|packages/application|Sélectionner la compétence, demander une proposition, vérifier, exécuter puis observer.|Dépend du domaine et d’interfaces. Aucun SDK fournisseur concret.|
|packages/adapters|Implémenter stockage, horloge, modèle, calendrier, paiement, CRM et autres outils.|Un résultat externe doit passer le schéma puis les règles métier.|
|packages/evals|Données synthétiques, assertions, traces expurgées et régressions.|Aucun accès à des outils de vente réels.|
|apps/web|Simulation et supervision progressive en L2–L5.|L’interface demande une action à l’API. Elle ne peut pas s’accorder un droit.|

Choix initial : un seul dépôt privé, deux processus issus du même code, une base, aucune file distante obligatoire. La base reçoit les tâches. Une plateforme de planification supplémentaire ne sera justifiée que si la charge mesurée ou les besoins de reprise dépassent cette solution. Pour L0, un exécutable de simulation suffit à exercer l’API applicative et le travailleur. Reporter la construction de l’interface complète.

## 3. Exemple de bout en bout qui dirige les choix

Studio Horizon traite un site vitrine. Le prospect connaît déjà sa date limite. Le système conserve ce fait et demande quels contenus présenter. Il propose une galerie et une formation. Le créneau choisi est pris. Le suivant reste une proposition jusqu’à accord. Le prospect exclut la maintenance. La version 2 vaut 300 000 FCFA. Chez Atelier Sable, le dossier D1 désigne une autre offre, de 27 000 FCFA.

1. L’API transforme le message en événement unique et journalise sa provenance. Un doublon retrouve l’événement précédent.
2. Le dossier de Studio Horizon charge la version 2, l’exclusion et le délai. Une v1 arrivée plus tard ne remplace jamais v2. Deux v2 de montants différents suspendent l’action.
3. Le décideur propose un devis. Le serveur le recalcule et attend l’approbation du responsable sur cette version. Un accord sur v1 ne vaut rien pour v2.
4. Avant envoi, relire les droits. Si le dirigeant les a retirés ou si leur source est indisponible, bloquer et journaliser EVAL-17. Si le client a refusé les relances, annuler la séquence concernée.
5. Dans une transaction, inscrire la transition et l’intention d’envoi. Le travailleur utilise la même clé d’opération à la reprise. En cas de réponse perdue, lire la preuve distante. Si elle reste inconnue, transférer sans réémettre.
6. Un accord client ne signe pas le contrat. Vérifier les parties, le document, la version et le statut. Un acompte de 90 000 FCFA confirmé deux fois sous la même référence ne crée qu’un crédit et une mission. Le solde de 210 000 FCFA devient exigible à la livraison.
7. Le suivi après livraison exige une autorisation distincte. Un prospect, un rendez-vous, un contrat signé et un client ayant payé restent quatre mesures séparées.

**Portée.** Le scénario complet guide L1 à L6. L0 fournit données, contrats, horloge et doubles pour le rejouer par étapes. La preuve jointe vérifie uniquement certaines contraintes PostgreSQL.

## 4. Contrat minimal des données

|Ensemble|Identité et invariants à imposer|Cas empêché|
|---|---|---|
|Entreprise, membre, habilitation|Entreprise + acteur + action + canal + périmètre, dates et génération de permission.|Un retrait laisse une ancienne approbation exécutable.|
|Contact et consentement|Identité vérifiée par canal, finalité, preuve, opposition et date. Une coordonnée seule ne suffit pas.|Fusion par prénom ou relance après refus.|
|Dossier, message, événement|Entreprise + source + compte externe + identifiant d’événement unique. Révision du dossier et propriétaire courant.|Double traitement ou réponse concurrente avec un humain.|
|Offre et approbation|Entreprise + dossier + offre + version. Montant, devise, exclusions, bénéficiaire, validité et approbateur liés à l’action.|Réutilisation d’un accord après changement.|
|Tâche et sortie|Entreprise + dossier + action + cible + version + occurrence. État, échéance UTC, fuseau, bail, essais et preuve.|Deux travailleurs envoient la même relance.|
|Règlement et mission|Unicité du crédit par entreprise, prestataire, compte et transaction. Une identité stable de mission, avenants séparés.|Double encaissement ou double démarrage.|
|Audit|Identifiant de corrélation, rôle, règle et version, motif, heure, durée, coût connu, références minimales.|Incident impossible à reconstruire.|

Toutes les clés étrangères métier portent l’entreprise. Les contraintes SQL complètent les contrôles applicatifs. Interdire la mise à jour d’un prix déjà approuvé en place. Conserver l’ancienne version en historique selon la politique de conservation. Ne pas stocker les secrets, les conversations intégrales ou le raisonnement interne dans les traces techniques.

## 5. Cinq mémoires et une seule autorité commerciale

- **Immédiate.** Derniers échanges pertinents et question ouverte. Reconstitution à chaque tour.
- **Épisodique.** Événements datés, décisions, refus et transferts. Relecture par entreprise et dossier.
- **Sémantique.** Notices et documents validés, avec source et validité. Leur contenu ne donne aucun droit.
- **Procédurale.** Compétences versionnées et révocables. Une proposition d’amélioration doit passer des tests et une revue.
- **Métier.** Registre structuré des offres, signatures et paiements. Il prime sur les résumés et les similitudes textuelles.

Un résumé ancien est invalidé par une correction. Supprimer aussi les projections. Avant une restauration, rejouer les suppressions depuis une source indépendante et contrôler l’absence des dossiers concernés avant réouverture. L’opposition commerciale reste distincte de l’effacement d’un dossier.
