# Étape 05 · Comment choisir la prochaine action commerciale

**Proposition pour Studio Horizon.** Le modèle formule le besoin du prospect et suggère une action. Le serveur vérifie les faits nécessaires. Il peut imposer une attente, refuser une sortie ou confier le dossier à un humain. Une seule personne ou un seul agent possède la réponse à un instant donné.

## Ce que les agents commerciaux existants permettent d’observer

|Source primaire|Mécanisme observable|Adaptation et risque à mesurer|
|---|---|---|
|[Microsoft Dynamics 365 Sales Qualification Agent](https://learn.microsoft.com/en-us/dynamics365/sales/configure-sales-qualification-agent-handoff-criteria)|Profil recherché, critères de budget, autorité, besoin et calendrier, passage à un vendeur selon les critères définis.|Séparer adéquation, intention et données inconnues. Mesurer les dossiers abandonnés à tort quand le budget manque. Une demande urgente ne vaut pas accord.|
|[Salesforce Agentforce Engagement](https://help.salesforce.com/s/articleView?id=sf.sales_agent_sdr_intro.htm&language=en_US&type=5)|S’occupe des premiers échanges, répond aux questions et facilite la réservation.|Traiter la demande immédiate avant d’imposer un rendez-vous. Compter les créneaux réellement acceptés et les rendez-vous tenus séparément.|
|[HubSpot Prospecting Agent](https://knowledge.hubspot.com/prospecting/analyze-prospecting-agent-performance)|Distingue les messages soumis à revue, les envois planifiés et leurs résultats.|Conserver ces états séparés. Une validation ancienne oblige à revérifier la situation avant sortie. Suivre la progression jusqu’au dossier qualifié, pas uniquement les ouvertures.|

**Niveau de preuve.** Les éditeurs documentent des comportements observables. Leurs mécanismes internes, leurs consignes privées et leur classement relatif ne sont pas établis. Aucun de ces trois services n’a été utilisé dans les essais.

### Deux méthodes de terrain à examiner

- [Major Tom, étude de cas publiée par HubSpot](https://www.hubspot.com/case-studies/major-tom-prospecting-agent). L’équipe a repris des relations antérieures et exploité les retours indiquant le départ d’un interlocuteur. L’éditeur rapporte un contrat d’environ 200 000 dollars. Notre adaptation consiste à arrêter la séquence sur l’adresse invalide, puis demander une vérification humaine de la relation. Aucun transfert automatique du consentement à un remplaçant.
- [Asymbl, étude de cas publiée par Salesforce](https://www.salesforce.com/customer-stories/asymbl/). Les commerciaux examinent les échanges de l’agent en séance de coaching hebdomadaire. Prélever des cas réussis, perdus et bloqués, isoler la décision contestée et transformer chaque correction en cas de régression avant déploiement. Ne pas exporter de conversations réelles dans le présent dépôt.

Les études sont sélectionnées par les fournisseurs. Aucune expérience contrôlée ne permet d’attribuer ici un rendement à leur logiciel ou de prévoir celui d’Odéolabs.

## Instructions publiques et implémentation accessible

1. [Anthropic, lead-triage](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/lead-triage/SKILL.md#L53-L82) sépare profil et intention. Un particulier n’a pas à fournir la taille de sa société.
2. [Anthropic, deal-review](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/deal-review/SKILL.md#L79-L85) confronte le stade commercial aux preuves. Un CRM marqué gagné ne remplace ni signature ni acompte.
3. [Anthropic, close-plan](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/close-plan/SKILL.md#L72-L80) remonte depuis une échéance cible. Pour une livraison le 20 janvier et cinq jours ouvrés de travail après validation, identifier le dernier jour possible de validation selon le calendrier de l’entreprise avant de promettre le délai.
4. [Frappe CRM, conversion.py](https://github.com/frappe/crm/blob/72abb8f67129e10f704c046f6feea2f6b08b8ae7/crm/api/lead/conversion.py#L27-L43) contrôle les droits, verrouille la fiche puis recherche une opportunité existante. [Le verrou et la fonction de résolution](https://github.com/frappe/crm/blob/72abb8f67129e10f704c046f6feea2f6b08b8ae7/crm/api/lead/conversion.py#L81-L98) montrent comment séparer refus et réutilisation. La création supplémentaire est une option explicite, à ne pas exposer par défaut au modèle. Ce fichier concerne la conversion CRM, pas l’ensemble du raisonnement d’un agent.

Les trois premières références sont des fiches de méthode, la quatrième du code Python. Aucun extrait logiciel recopié. Voir les [licences et limites](../bibliotheque.md).

## Cas concret et architecture de décision

« Un site vitrine pour le 20 janvier 2027. » Si l’adéquation et l’intérêt sont déjà établis, la question utile devient « Quelles pages souhaitez-vous inclure dans la première version du site ? ». Un budget absent ne déclenche aucun rejet. La suppression de la maintenance transforme l’offre v1 en v2. Les accords v1 restent historiques. Même si la fiche CRM indique une vente, la mission attend les deux parties habilitées sur v2 et la preuve d’acompte. Pour 300 000 FCFA et 90 000 reçus, le solde de 210 000 reste distinct et ne devient exigible qu’à la livraison confirmée.

**Contrat de décision proposé.** En entrée, identité autorisée, révision, objectif, faits datés avec sources, inconnues, propriétaire, interdictions et observations d’outils. En sortie, une prochaine action, ses préconditions, ses références, le responsable, le résultat attendu et un motif vérifiable. Aucun journal de réflexion privée. En cas de conflit, geler l’engagement. Une opposition commerciale annule les relances sans supprimer les obligations de suivi d’un paiement. Traiter ces événements indépendamment d’un texte généré.

**EVAL-17, exigence de passage.** Après une attente et immédiatement avant chaque effet, consulter la permission courante auprès de la source autorisée. Un refus, un droit illisible ou expiré, une autre entreprise, un changement de dossier, action, montant, version, bénéficiaire, propriétaire ou génération interrompent l’effet. Journaliser le motif et la révision. Si l’effet est déjà parti, le rapprocher sans répétition. Cette vérification ne supprime pas le risque de changement entre la lecture et l’acceptation distante. Tester cette fenêtre côté fournisseur avant pilote.

## Preuves reproductibles

Depuis ce dossier, sous Node v24.24.0, exécuter `node parcours.mjs` puis, dans le dossier voisin etape04, `npm ci --ignore-scripts --no-audit --no-fund` et `node revocation.mjs`. Comparer aux [18 décisions](parcours.jsonl) et aux [52 contrôles](../etape04/revocation.jsonl).

- [parcours.mjs](parcours.mjs) vérifie 18 instantanés synthétiques. La sélection est déterministe. Seule la date vient du parseur. L’intention, les preuves et les statuts sont fournis, et les transitions ne sont pas rejouées par un modèle. Deux positions dans un tableau ne prouvent pas deux signatures authentiques. Les cas ne démontrent ni conversion réelle ni compréhension générale.
- [revocation.mjs](../etape04/revocation.mjs) exerce les trois SDK et le témoin simple. Chaque adaptateur traite 12 situations interdites et un contrôle positif. Après une décision positive simulée, le garde applicatif interroge le double de permissions. Résultat observé sur les quatre variantes, 48 blocages et quatre effets autorisés. Le garde est du code de laboratoire. Aucun retrait réel, aucun backend de production et aucun modèle payant.

**Décision à réserver au responsable produit.** Ne pas démarrer L0. Pour mesurer la valeur d’un modèle, comparer sur corpus inédit un modèle proposant librement ses actions et le même modèle limité aux actions permises. Conserver les protections serveur dans les deux bras. Séparer taux de proposition interdite, taux d’effet interdit, qualité de qualification, questions redondantes, accords périmés et coût par dossier réussi.
