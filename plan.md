# Plan de construction et de pilote

**Proposition de correction avant L0 · [mission 3](docs/recherche-commerciale/README.md).** Maintenir le lancement en attente de revue produit. Préparer un essai séparé avec modèle autorisé et données fictives. L0, si autorisé, doit installer les fixtures de révocation, révisions hors ordre et concurrence. L1 doit prouver l’isolation PostgreSQL et les refus par rôle. L3 doit vérifier les signatures exactes et les avenants. L5 doit couvrir OPS-07 sur mobile. L6 conserve les dialogues inédits et la revue indépendante. Aucun assouplissement de la recette.

**Document de préparation uniquement.** Le responsable produit déclenche la construction séparément. La conception est terminée. Aucun agent n’a de mission d’exécution active au titre de ce plan.

[Spécification](docs/cahier-des-charges-v1.md) · [Analyse](analyse-technique.md) · [Recette](tests/matrice.md)

## Avant la première ligne de code

À réception du feu vert, relire la branche principale, les tickets et les PR, vérifier la destination du code et les travaux existants. La démonstration utilise exclusivement des données et fournisseurs simulés. Le dépôt actuel est public. Y conserver les spécifications publiables et la coordination. Pour l’implémentation propriétaire, prévoir un dépôt privé dédié avant le premier envoi de code propriétaire. Un prototype local sur données fictives peut avancer sans compte client.

## Lots et responsabilités

Chaque ligne peut devenir un ticket GitHub. Les chemins indiquent des emplacements cibles. Aucun de ces modules n’est déclaré existant.

| Lot | Dépendance et périmètre | Travail | Preuve de fin |
|---|---|---|---|
| L0 · Socle | Après lancement, responsable d’intégration | Base TypeScript, conventions des outils, migrations locales, horloge contrôlée, fixtures et tests de démarrage | Installation reproductible, deux entreprises distinctes, aucun appel réseau commercial |
| L1 · Règles | L0, domaine et données | Permissions, version des sources, refus, journal, états et verrouillage concurrent | EVAL-09, EVAL-17, OPS-04 et contrôles de calcul réussis |
| L2 · Accueil et configuration | L1, moteur | Questionnaire, imports fictifs, accès simulés, observation, synthèse et modes, premier dialogue | INT-01 à INT-04, aucun effet sortant en observation |
| L3 · Studio Horizon | L1 et L2, moteur et adaptateurs simulés | Qualification, agenda, devis, validation, signature, échéances, transmission et suivi | Parcours complet à 300 000 FCFA et SRV-01 à SRV-06 vérifiés |
| L4 · Atelier Sable | L3, adaptateurs et domaine | Réutilisation du moteur, panier, stock, commande et livraison | BOU-01 à BOU-03, cas P et aucun branchement sur le nom de l’entreprise |
| L5 · Supervision et tâches | Contrats de L1, intégration finale après L4 | Messagerie, validations, reprise, calendrier, travailleurs, suspension et audit | Arrêt, reprise et relances vérifiés sur les deux parcours, mobile et ordinateur |
| L6 · Qualification de la version | L2 à L5, revue indépendante | Régressions, dialogues inédits, comparaison de modèles si autorisée, mesures, correction et nouvelle recette | Dossier de preuve et avis de passage motivé, limites explicites |
| L7 · Pilote contrôlé | L6 et autorisation distincte | Un seul client volontaire, canal et connecteurs nécessaires, observation puis droits limités | Revue des résultats avec l’entreprise avant extension |

### Répartition proposée après lancement

| Mission | Propriété des fichiers | Interfaces avec les autres |
|---|---|---|
| Intégration et règles métier | `packages/domain/`, `supabase/`, configuration racine | Publier les contrats avant les travaux dépendants, arbitrer les changements partagés |
| Agent et compétences | `packages/agent/`, `packages/skills/` | Consommer uniquement les outils typés. Fournir les exemples métier |
| Connexions et exécution | `packages/connectors/`, `workers/` | Fournir les doubles et scénarios de panne dès L1 |
| Interface et recette | `apps/web/`, `tests/` | Prototyper sur les contrats stabilisés. Faire relire les tests par un agent qui n’a pas produit le comportement évalué |

Les quatre missions sont des rôles possibles. La répartition n’impose aucun recrutement. Chaque agent peut travailler localement sur une branche distincte. Un seul responsable par fichier partagé, un ticket par objectif, une PR limitée et une revue avant intégration. Tout changement d’un choix validé doit être signalé, justifié et soumis à une nouvelle décision. En cas de divergence, repartir du dernier travail validé et préserver les deux contributions dans l’historique.

**Suivi.** Annoncé signifie que le périmètre est réservé. Déposé exige un commit. Testé exige une preuve. Intégré exige la présence sur la branche cible. Validé produit exige une décision du responsable. Ces états sont indépendants. Une fusion documentaire ne lance aucun développement.

## Démonstration attendue à la fin de L6

1. Dans l’espace du responsable, ouvrir Studio Horizon en simulation, examiner un conflit de tarifs et valider une fiche corrigée. Montrer qu’aucun message n’est envoyé durant l’observation.
2. Côté prospect, demander un site, choisir un créneau qui vient d’être pris, accepter le suivant, demander le retrait de la maintenance et recevoir la nouvelle offre après validation humaine.
3. Simuler une signature manquante puis la compléter. Injecter deux fois le même événement d’acompte et montrer les écritures, l’unique mission et le solde. Simuler livraison et règlement final.
4. Basculer sur Atelier Sable. Montrer l’absence de données de Studio Horizon, la rupture de B et le parcours de A à 27 000 FCFA. Couper la connexion au prestataire puis rétablir son état sans créer une seconde commande.
5. Présenter l’opposition à une relance, le transfert humain et l’arrêt général. Ouvrir le journal pour vérifier les actions bloquées et les identifiants des opérations autorisées.

## Pilote et exploitation

Sélectionner de préférence une agence de services volontaire avec des demandes régulières, un responsable disponible et une méthode de comparaison existante. Ne pas inventer son identité. Retenir une période de référence comparable et documenter les changements de volume ou de clientèle. Identifier les dossiers éligibles avant de regarder les résultats.

| Mesure | Définition |
|---|---|
| Indicateur principal | Dossiers éligibles ayant abouti à un premier encaissement vérifié, divisés par les dossiers éligibles ouverts dans la même cohorte et observés sur la même durée |
| Avancement | Nombre de besoins qualifiés, rendez-vous confirmés, offres acceptées et contrats signés, par dossier distinct |
| Encaissement net | Montants confirmés moins remboursements confirmés, par devise. Un acompte est compté une seule fois |
| Qualité | Erreurs de prix, doubles effets, relances indues, taux de transfert et délai de reprise humaine |
| Rapidité | Médiane et 95e centile du temps de première réponse utile et du temps de traitement. Afficher l’effectif |
| Coût | Coût des appels de modèles, de la messagerie, des intégrations, de l’infrastructure et du support pour la période, ramené au dossier traité |

Si le dénominateur est nul, afficher « non disponible ». Séparer ventes assistées et effet attribuable à l’agent. Une hausse observée seule ne démontre pas de causalité.

**Budget.** Configurer un plafond par entreprise, une limite par tâche, un budget de simulation distinct et un seuil d’alerte. Estimer avant appel, réserver le montant, rapprocher la dépense réelle et libérer le reliquat. Aucun plafond configuré implique zéro dépense réelle. Comparer les modèles sur le même lot avant de choisir celui qui satisfait les critères au meilleur coût total. Facturation envisagée par installation puis abonnement, avec volume inclus et éventuel dépassement préalablement accepté. Fixer les prix après mesure des volumes, coûts, support et marge cible.

**Incident.** Suspendre les effets concernés, conserver les identifiants de preuve, prévenir le responsable, rapprocher les opérations incertaines, restaurer la dernière version validée et rejouer les cas de régression. Réactiver progressivement après revue. Aucun retour arrière logiciel ne doit renvoyer un message ou réexécuter un encaissement.
