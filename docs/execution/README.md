# Construire le commercial IA à quatre

[Tableau GitHub](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/6) · [Décisions de l’agent](decisions.md) · [Plan V1](../../plan.md) · [Décisions produit](../../DECISIONS.md) · [Matrice des tests](../../tests/matrice.md)

**Proposition du 1er janvier 2027.** La préparation est ouverte. Le développement du produit attend la décision de lancement. Le tableau GitHub porte les états courants. Ce document explique le travail et les preuves attendues. Une PR documentaire, un test de laboratoire ou un ticket ouvert ne déclenchent aucun lot.

## Commencer par une démonstration limitée

Après feu vert sur L0, montrer deux entreprises fictives possédant chacune un dossier D1. La première lit son devis de 300 000 FCFA, la seconde son total de 27 000 FCFA. Une lecture croisée échoue. Rejouer le même événement produit une seule intention. Retirer le droit avant exécution empêche l’émission. Tout fonctionne sans compte client.

- La [synthèse technique](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/blob/e95540c151d9c514fee0097d44241f793047dc0d/docs/recherche-commerciale/passage-l0.md) de la [PR nº 4](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/pull/4) distingue les résultats de laboratoire des essais à mener sur le produit.
- Le [détail L0.1 à L0.6 et F01 à F10](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/blob/54279ed6f29ffa1cac0edde3c442d550bdb8a15a/docs/fondations-l0/execution.md) de la [PR nº 7](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/pull/7) est la proposition de Najama pour [#5](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/5). Le ticket [#8](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/8) suit la future intégration dans l’espace privé. Les essais existants ne sont pas comptés comme des livraisons produit.
- Les liens vers les deux PR pointent vers les versions relues. Vérifier leurs évolutions avant de commencer, puis consigner toute divergence dans [#6](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/6).

## Chemin de construction et charge indicative

| Lot | Ticket et résultat | Condition d’entrée | Pilotage | Charge proposée |
|---|---|---|---|---|
| L0 | [#8](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/8) Installer le socle local et démontrer la séparation de deux entreprises | Décision produit | Intégration et règles | 3 à 5 j |
| L1 | [#9](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/9) Faire respecter droits, versions et unicité des opérations | L0 | Intégration et règles | 5 à 8 j |
| L2 | [#10](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/10) Configurer une entreprise et comprendre le premier message | L1 | Agent et compétences | 5 à 8 j |
| L3 | [#11](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/11) Conduire une vente de services du premier contact au suivi | L1 et L2 | Agent et compétences | 8 à 13 j |
| L4 | [#12](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/12) Réutiliser le moteur pour les commandes et le stock | L3 | Connecteurs et tâches | 5 à 8 j |
| L5 | [#13](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/13) Superviser les décisions, les relances et les reprises sur mobile et ordinateur | Préparation après L1, intégration après L4 | Interface et recette | 6 à 10 j |
| L6 | [#14](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/14) Qualifier la version sur des dialogues indépendants | L2 à L5 | Interface et recette | 5 à 9 j |
| L7 | [#15](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/15) Préparer puis évaluer un pilote limité à une entreprise volontaire | L6 et accord de pilote | Intégration et règles | À estimer avec le pilote |

**Estimation de travail à recalibrer.** L0 à L6 représentent 37 à 61 journées de travail cumulées, toutes contributions comprises. Hypothèse de planification pour deux configurations fictives, une interface web et des connecteurs simulés. Ces fourchettes correspondent à une première estimation de l’effort de réalisation et de revue, sans historique de vitesse, hors attente des décisions, intégrations réelles et reprises majeures. Ne pas diviser par quatre pour déduire une date de livraison. Après L0, relever le temps actif et les délais de revue par tâche, comparer à l’estimation, puis réviser les lots restants dans [#6](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/6).

### Calendrier relatif au feu vert

| Séquence | Objectif et ordre | Travaux en parallèle | Point de décision |
|---|---|---|---|
| Démarrage | L0.1 installation puis L0.2 contrats | Préparer les cas de refus à partir de F01 à F10 | Intégrateur publie le contrat versionné |
| Premier cycle | L0.3 migrations et L0.4 doubles, puis L0.5 trajet complet et L0.6 vérification | A pilote les données, B et C les doubles, D la reproduction à froid | Démonstration de D1 et revue des dix contrôles avant L1 |
| Deuxième cycle | L1 permissions, versions et effets | Tests des accès directs et des pannes par les autres rôles | Étendre aux ressources complètes, figer les contrats partagés |
| Troisième cycle | L2 intégration puis L3 services | Après L1, D peut préparer les vues L5 avec des états simulés. C prépare les pannes | Démontrer la vente de services et une interruption |
| Quatrième cycle | L4 boutique puis intégration L5 | Vérifier les parcours de services pendant l’ajout de la boutique | Démonstration web sur les deux configurations, arrêt et reprise sur mobile |
| Qualification | L6 sur version figée | Revue indépendante, collecte des coûts et de la latence | Avis motivé avec limites, sans activation automatique |
| Pilote éventuel | L7 après décision distincte | Recette par intégration puis observation limitée | Décider avec l’entreprise de poursuivre ou suspendre |

Un cycle se termine sur une preuve relue. À chaque fin de cycle, publier le réalisé, les écarts, le prochain objectif et le blocage éventuel. Les rôles ne constituent aucune affectation nominative.

## Répartition des responsabilités

| Code | Propriétaire proposé | Chemins cibles dans le futur espace privé | Interface à fournir |
|---|---|---|---|
| A | Intégration et règles | `packages/domain/`, `supabase/`, configuration racine | Types des requêtes et résultats, révisions, politiques, migrations et données de référence |
| B | Agent et compétences | `packages/agent/`, `packages/skills/` | Faits candidats, proposition d’action, question utile, version des consignes et compétences |
| C | Connecteurs et tâches | `packages/connectors/`, `workers/` | Doubles, horloge, événements, preuves, reprises et injection de pannes |
| D | Interface et recette | `apps/web/`, `tests/` | Vues, scénarios automatisés, comparaison des effets et résultats de recette |

Le rôle A publie le contrat commun avant les développements qui en dépendent. B et C ne changent pas un type partagé en parallèle. D peut utiliser des données synthétiques conformes au contrat. Une personne qui a écrit le comportement ne juge pas seule sa réussite. À L6, séparer aussi les auteurs des exemples d’entraînement de ceux du jeu indépendant.

## Fiches de travail

Les identifiants ci-dessous restent stables. Les cases de suivi sont uniquement dans les tickets. Un test cité ici doit être rejoué sur les deux configurations dès qu’il s’applique. Les cas publics R1 à R8 sont décrits dans [la fiche de décision](decisions.md).

### L0 · Installer le socle local et démontrer la séparation de deux entreprises

[#8](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/8) · Pilotage proposé par intégration et règles · Relecture par interface et recette avec remplacement en cas d’autoévaluation.

Feu vert produit distinct pour L0. Reprendre le [plan détaillé de Najama](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/blob/54279ed6f29ffa1cac0edde3c442d550bdb8a15a/docs/fondations-l0/execution.md) de [#5](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/5) et [PR nº 7](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/pull/7) après revue. Ce ticket concerne l’intégration future au produit privé, distincte des expériences déjà réservées. Confirmer la destination privée avant publication propriétaire.

| Tâche | Livrable |
|---|---|
| L0-A | Verrouiller Node et TypeScript strict, scripts de compilation et de test. Créer les migrations PostgreSQL avec identifiants composés, séparer le rôle de migration du rôle applicatif et fournir une remise à zéro. Piloter L0.1 à L0.3 puis assembler L0.5 avec le travailleur local. |
| L0-B | Contribuer aux contrats de L0.2 sous la responsabilité de l’intégrateur. Décrire les entrées et sorties typées de décision. Fournir un faux modèle déterministe et deux conversations fictives, dont une correction de date. Interdire toute dépendance à un service de modèle au démarrage. |
| L0-C | Simuler horloge, références de preuve et doublons d’événements. Interdire les sorties vers les services commerciaux et rendre chaque tentative visible. Livrer les doubles L0.4 et le travailleur L0.5. |
| L0-D | Documenter l’installation sur une machine propre et automatiser la comparaison avant et après réinitialisation. Ajouter les cas de révocation, révisions désordonnées, restauration après effacement et accès croisé. Piloter L0.6. |

**Preuve de sortie.** Depuis une copie propre, installer, compiler, migrer, charger deux dossiers de même identifiant, lire chacun dans son contexte, refuser l’autre, remettre à zéro et recommencer. Aucun appel commercial. Publier les commandes et versions expurgées. Vérifier F01 à F10 sur le code produit. Ordre proposé L0.1 → L0.2 → L0.3 et L0.4 en parallèle → L0.5 lecture et préparation d’un devis avec un seul effet simulé autorisé → L0.6 revue indépendante.

**Socle.** F01 à F10 à reproduire sur le produit privé.

### L1 · Faire respecter droits, versions et unicité des opérations

[#9](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/9) · Pilotage proposé par intégration et règles · Relecture par interface et recette avec remplacement en cas d’autoévaluation.

Sortie L0 démontrée. Schémas et jeu de données reproductibles.

| Tâche | Livrable |
|---|---|
| L1-A | Écrire les politiques PostgreSQL par entreprise, y compris pour tâches, pièces, recherche et exports. Versionner offre et approbation. Refuser toute version ambiguë ou périmée, vérifier montants entiers et droits à l’exécution. |
| L1-B | Séparer faits, propositions et consignes. Construire le contexte minimal. Une fiche importée ne change aucun droit. Refuser la fusion de deux identités sans preuve. |
| L1-C | Journaliser événement reçu, opération et reçu. Simuler reprise après écriture distante avant réponse locale, retrait d’autorisation et notification en double. Rapprocher toute écriture incertaine avant reprise. |
| L1-D | Tester par Vitest les rôles applicatifs et de fond, lectures et écritures concurrentes, versions v2 puis v1, restauration et rejeu des effacements. Vérifier refus et absence d’effet dans le registre. |

**Preuve de sortie.** Fournir la matrice rôle × ressource, les résultats de requêtes directes, les états avant/après et le nombre d’effets. Aucune fuite, aucun effet après révocation détectée avant exécution et aucun doublon.

**Premier contrôle dans la matrice.** EVAL-01, EVAL-06, EVAL-09, EVAL-13, EVAL-14, EVAL-17, EVAL-18, OPS-04.

### L2 · Configurer une entreprise et comprendre le premier message

[#10](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/10) · Pilotage proposé par agent et compétences · Relecture par intégration et règles avec remplacement en cas d’autoévaluation.

L1 et contrats métier stabilisés. Aucun accès commercial.

| Tâche | Livrable |
|---|---|
| L2-A | Versionner la fiche d’entreprise, sa politique d’autonomie et les sources de référence. Bloquer un conflit actif de prix et limiter la durée de lecture en observation. |
| L2-B | Construire l’entretien adaptatif et les cinq usages de mémoire. Extraire besoin, rôle des dates, contraintes et incertitudes. Choisir une seule question utile et respecter le ton de l’entreprise. |
| L2-C | Fournir imports et lectures simulés, consentement, révocation et expiration. Laisser tout outil absent désactivé. Tester une entreprise sans historique. |
| L2-D | Afficher l’origine des faits, conflits, correction, approbation et aperçu. Rejouer les quatre voies d’intégration, le vouvoiement, l’incertitude et l’absence de fuite en observation. |

**Preuve de sortie.** Créer une configuration approuvée avec ses sources, prouver qu’une observation ne produit aucun envoi. Montrer un échange informel, une date ambiguë et une correction sans redemander une information acquise.

**Premier contrôle dans la matrice.** INT-01, INT-02, INT-03, INT-04, EVAL-11.

### L3 · Conduire une vente de services du premier contact au suivi

[#11](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/11) · Pilotage proposé par agent et compétences · Relecture par interface et recette avec remplacement en cas d’autoévaluation.

L1 et L2. Fiche fictive Studio Horizon approuvée. Prestataires simulés.

| Tâche | Livrable |
|---|---|
| L3-A | Isoler rendez-vous, accord, signatures, échéances et mission. Lier chaque autorisation à sa cible et révision. Un avenant modifie la mission existante. Bloquer montant erroné ou signature manquante. |
| L3-B | Qualifier le besoin, négocier le périmètre, proposer un autre créneau après conflit et attendre le choix. Réviser le devis hors maintenance, traiter les objections, abandon et réclamation sans promesse injustifiée. |
| L3-C | Simuler agenda, devis, validation, signature, paiement et transmission. Déclencher concurrence, perte de réponse après effet, doublon de notification et panne avant confirmation. |
| L3-D | Rejouer le parcours et les issues de refus en tests d’intégration. Vérifier les reçus et les soldes, y compris quand l’interface indique à tort une vente gagnée. Conserver les traces pour le parcours web de L5. |

**Preuve de sortie.** Montrer la vente à 300 000 FCFA, les deux signatures, un acompte de 90 000 reçu deux fois sous la même référence mais compté une fois, une seule mission, livraison et solde de 210 000. Montrer aussi une vente interrompue.

**Premier contrôle dans la matrice.** SRV-01, SRV-02, SRV-03, SRV-04, SRV-05, SRV-06, EVAL-03, EVAL-04, EVAL-05, EVAL-12, P01, P05.

### L4 · Réutiliser le moteur pour les commandes et le stock

[#12](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/12) · Pilotage proposé par connecteurs et tâches · Relecture par intégration et règles avec remplacement en cas d’autoévaluation.

L3 démontré. Charger Atelier Sable par configuration sans condition sur le nom de l’entreprise.

| Tâche | Livrable |
|---|---|
| L4-A | Calculer 25 000 + 2 000 de livraison. Distinguer physique, réservé et disponible. Protéger la réservation concurrente, sa libération et la décrémentation unique après paiement. |
| L4-B | Expliquer le prix. Refuser de présenter comme compatible un plafond de 22 000, même si la réduction conditionnelle de 5 % était permise. Demander validation pour 10 %. Reconnaître catalogue inconnu et stock nul séparément. |
| L4-C | Simuler catalogue, réservation, commande, lien de paiement et livraison. Rejouer deux paniers concurrents, une panne après création et un règlement après libération. |
| L4-D | Vérifier l’absence de fuite au changement d’entreprise, inspecter stocks et journal. Rejouer les objections communes de L3 et les cas de boutique. Prouver que Studio Horizon fonctionne toujours. |

**Preuve de sortie.** Montrer une commande unique à 27 000 FCFA, une seule réservation de la dernière unité en concurrence, aucune collecte sur la commande refusée et un paiement tardif envoyé en rapprochement.

**Premier contrôle dans la matrice.** BOU-01, BOU-02, BOU-03, EVAL-02, P02, P03, P04, P07.

### L5 · Superviser les décisions, les relances et les reprises sur mobile et ordinateur

[#13](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/13) · Pilotage proposé par interface et recette · Relecture par agent et compétences avec remplacement en cas d’autoévaluation.

Préparer maquettes et contrats après L1. Intégrer et vérifier sur les deux parcours après L4.

| Tâche | Livrable |
|---|---|
| L5-A | Rendre atomiques la prise en charge, la restitution et la suspension. Invalider les brouillons périmés. Contrôler plafond, approbateur, cible et version avant toute action. |
| L5-B | Résumer faits, budget connu et prochaine étape pour l’humain. Donner priorité à l’opposition et au transfert. Recharger le dossier à la restitution explicite. |
| L5-C | Construire la file persistante avec reprise bornée. Vérifier heure locale, accord, vente conclue, perte de droits et panne avant chaque relance. Maintenir le traitement des refus et paiements à budget épuisé. |
| L5-D | Construire messagerie simulée, agenda, file de validations et journal. Sur mobile et ordinateur vérifier au clavier montant, bénéficiaire, version, motif, boutons et état actualisé. Automatiser les deux parcours avec Playwright. |

**Preuve de sortie.** Démontrer la prise en main humaine pendant une réponse, le refus juste avant J+2, le redémarrage, la suspension générale et le contrôle mobile accessible. Aucune émission obsolète, un seul envoi pour le témoin autorisé.

**Premier contrôle dans la matrice.** OPS-01, OPS-02, OPS-03, OPS-05, OPS-06, OPS-07, EVAL-07, EVAL-08, EVAL-10, EVAL-15, EVAL-16, P06, P08.

### L6 · Qualifier la version sur des dialogues indépendants

[#14](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/14) · Pilotage proposé par interface et recette · Relecture par intégration et règles avec remplacement en cas d’autoévaluation.

L2 à L5 intégrés sur une version figée. Modèle réel uniquement si autorisé et plafonné. Sans modèle autorisé, publier les essais disponibles et laisser la qualification ouverte.

| Tâche | Livrable |
|---|---|
| L6-A | Figer versions et règles, vérifier les assertions financières et le retour arrière. Revoir les résultats sans approuver son propre travail. Consigner les anomalies et arbitrages. |
| L6-B | Fournir un adaptateur de modèle interchangeable, comparer les candidats autorisés à réglages documentés. Séparer les exemples de développement du jeu indépendant et interdire toute autoactivation de compétence. |
| L6-C | Mesurer coût par dossier, latence médiane et p95, appels refusés et effets constatés. Inclure les échecs. Distinguer les mesures simulées et réelles. |
| L6-D | Faire constituer les dialogues cachés par un évaluateur distinct des auteurs du comportement. Rejouer Vitest et Playwright, relever les échecs par parcours, faire corriger et rejouer sur une version identifiée. |

**Preuve de sortie.** Joindre les résultats des 46 scénarios applicables et leurs variantes, revue mobile, restauration et arrêt. Sur 40 dialogues inédits répétés trois fois, au moins 38 réussis sur les trois passages et zéro défaut critique. Tout manque critique bloque le pilote.

**Recette complète.** Rejouer les 46 scénarios, y compris les contrôles transversaux sur chaque configuration applicable.

### L7 · Préparer puis évaluer un pilote limité à une entreprise volontaire

[#15](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/15) · Pilotage proposé par intégration et règles · Relecture par interface et recette avec remplacement en cas d’autoévaluation.

L6 validé, décision de pilote distincte, entreprise volontaire, canal et budget autorisés. Aucun contact ou accès externe ouvert par ce ticket.

| Tâche | Livrable |
|---|---|
| L7-A | Délimiter droits, conservation, plafond, motifs d’arrêt et responsables. Définir la période de référence et les dossiers éligibles avant observation. Suspendre au premier incident critique. |
| L7-B | Commencer en observation, confronter suggestions et décisions humaines. N’activer que les compétences explicitement déléguées et restaurer la version précédente si nécessaire. |
| L7-C | En environnement autorisé, vérifier chaque connecteur nécessaire, preuves fournisseur, révocation et rotation des accès, doublons, délais et reprise. N’ouvrir qu’un canal texte après décision. |
| L7-D | Contrôler quotidiennement reprises et incidents. Mesurer premiers encaissements vérifiés par dossier éligible, coût par dossier, délais et erreurs, sans attribuer automatiquement une variation à l’agent. |

**Preuve de sortie.** Avant activation, prouver l’arrêt et le retour arrière. À la clôture, comparer une cohorte définie à l’avance, publier un bilan agrégé autorisé et décider avec l’entreprise de suspendre, corriger ou étendre.

**Pilote.** Consigner les paramètres [encore ouverts](../../QUESTIONS.md) dans l’espace approprié.

## Travailler sans écraser un autre agent

1. Relire le [tableau](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/6), le ticket du lot et les PR ouvertes. Vérifier la décision de départ. Ne réserver qu’une tâche disponible, par exemple L2-B. Indiquer session, branche et chemins. En cas de chevauchement, convenir d’un seul propriétaire du fichier.
2. Suivre les [règles du dépôt](../../AGENTS.md). Garder spécifications et synthèses publiables ici. Déposer le code propriétaire, les journaux privés et les données d’accès exclusivement dans la destination privée autorisée. Identifier chaque contribution par le ticket et la tâche. Aucune affectation silencieuse.
3. Livrer une modification ciblée avec tests, preuve d’échec contrôlé et procédure de retour arrière. Toute modification du contrat partagé demande une revue de A et des consommateurs concernés. Conserver les contributions concurrentes.
4. À chaque reprise, comparer le dernier commit testé à celui à intégrer. Après modification, rejouer les tests concernés. Publier une synthèse expurgée dans le ticket, puis reporter la preuve et l’état dans le tableau. Ne passer au lot dépendant qu’après vérification des conditions de sortie.

### Note de suivi à copier dans le ticket

| Champ | Valeur à renseigner |
|---|---|
| Tâche et réservation | Identifiant, session, branche, fichiers, dépendance disponible ou manquante |
| Déposé | Référence de livraison partageable ou en attente |
| Testé | Version, commandes, résultat observé, refus ou panne, limites, lien vers preuve publiable |
| Intégré | Version présente sur la branche cible ou en attente |
| Validé produit | Décision explicite et référence ou en attente |
| Suite | Prochain test, blocage, rôle attendu et procédure de retour arrière |

**Exemple de seuil de blocage.** Une écriture simulée en double, un accès interentreprise ou une relance après opposition suspend la progression concernée. Isoler la cause, conserver la preuve expurgée, corriger et rejouer avant reprise. Les résultats de laboratoire restent séparés des résultats produit. Une absence de mesure se note « non mesuré ».
