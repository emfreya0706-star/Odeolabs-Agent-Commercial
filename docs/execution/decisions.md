# Comment l’agent choisit sa prochaine action

**Proposition V1 pour revue** · [Programme](README.md) · [Autonomie et parcours](../cahier-des-charges-v1.md) · [Contrats métier](../../analyse-technique.md) · [Recette](../../tests/matrice.md)

Le commercial aide le prospect à prendre une décision éclairée. Un résultat valable peut être une vente, un rendez-vous, un transfert ou une clôture sans vente. Sur un dossier, un seul interlocuteur à la fois peut répondre. Les quatre rôles de développement ne sont pas quatre agents qui discutent avec le client.

## 1. Une décision vérifiable par tour

```mermaid
flowchart TD
  A["Message, événement ou réveil"] --> B["Authentifier et dédupliquer"]
  B --> C{"Arrêt ou reprise humaine ?"}
  C -->|Oui| D["Appliquer le refus ou céder la main"]
  C -->|Non| E["Charger les faits autorisés"]
  E --> F["Proposer une action et ses arguments"]
  F --> G{"Contrôle du serveur"}
  G -->|Doute| H["Clarifier, attendre ou transférer"]
  G -->|Accord requis| I["Suspendre et présenter la version"]
  I -->|Décision enregistrée| A
  G -->|Autorisé| J["Relire les droits et exécuter"]
  J --> K{"Preuve disponible ?"}
  K -->|Non| L["Rapprocher ou transférer"]
  K -->|Oui| M["Mettre à jour et vérifier avant réponse"]
```

| Étape | Responsable | Règle de décision | Preuve observable |
|---|---|---|---|
| Réception | Serveur | Dédupliquer par entreprise, compte et événement. Enregistrer le refus même si le modèle est indisponible. Un humain propriétaire bloque les sorties automatiques. | Événement traité une fois et tâches invalidées |
| Compréhension | Agent | Distinguer demande, objection, correction, acceptation et opposition. Relier chaque fait à sa source, son objet et sa date. Conserver plusieurs intentions compatibles. | Faits candidats, éléments manquants, action proposée |
| Préparation | Agent | Examiner le besoin et les options permises. Si une information indispensable manque, poser une seule question utile. Décrire la prochaine étape et ce qui doit être confirmé. | Une proposition sans engagement non prouvé |
| Autorisation | Domaine | Vérifier les arguments, le rôle, le canal, le propriétaire, le consentement, le budget, les références et leurs versions. Toute condition inconnue bloque l’action concernée. | Motif court, révision et statut |
| Exécution | Travailleur | Enregistrer intention et réservation dans une transaction, puis appeler hors transaction. Relire les droits juste avant l’effet. Conserver la même clé à la reprise. | Reçu unique ou incertitude explicite |
| Réponse | Serveur et agent | Ne confirmer que les faits prouvés. Vérifier encore le propriétaire, le canal et les refus avant émission. Une réponse devenue caduque est abandonnée. | Message simulé autorisé ou raison du blocage |

Une opposition et une demande de transfert dans le même message produisent deux changements compatibles. Enregistrer le refus, annuler les relances, transmettre une seule fois et s’arrêter. Continuer à enregistrer les événements comptables indépendants. Toute nouvelle entrée invalide une proposition fondée sur un état dépassé.

## 2. Ce que le modèle peut proposer

Séparer la lecture du message de la commande d’outil. Exemple fictif de sortie d’interprétation pour « Le 20 janvier, c’est notre rendez-vous. La date de livraison reste à définir. »

```json
{
  "intention": "preciser_dates",
  "faits_candidats": [
    {"objet": "rendez_vous", "valeur": "20 janvier", "source": "message-17"},
    {"objet": "livraison", "valeur": null, "source": "message-17"}
  ],
  "inconnues": ["echeance_livraison"],
  "suite": "clarifier_si_necessaire"
}
```

La mention du rendez-vous ne prouve ni sa réservation ni l’année. Laisser la livraison sans date. Si le planning devient indispensable, demander « Avez-vous une échéance à respecter pour la mise en ligne ? ». Si le prospect vient de dire qu’il ne sait pas, poursuivre sur le périmètre sans insister.

Une commande d’outil accepte uniquement l’action et les arguments autorisés par son schéma. Exemple après choix explicite d’un créneau proposé.

```json
{"action":"book_appointment","arguments":{"slotId":"slot-02"}}
```

Le serveur déduit entreprise, dossier, acteur, politique, révision attendue, horloge et clé d’opération à partir de la session et du registre. Il vérifie le choix et la disponibilité. Un identifiant fourni par le modèle ne confère aucun droit. Rejeter les champs inconnus. Les prix, signatures et paiements sont relus auprès de leur source autorisée.

| Retour du contrat | Décision suivante |
|---|---|
| `ok` | Vérifier la preuve et l’état courant avant de confirmer. Une lecture réussie ne prouve aucune écriture. |
| `approval_required` | Montrer montant, cible, version, motif et expiration au responsable. Suspendre jusqu’à décision. |
| `blocked` | Arrêter cette action et enregistrer le motif. Aucune tentative par un autre outil. |
| `conflict` | Relire la source. Sur un créneau pris, proposer une alternative et attendre le choix. Sur un devis modifié, obtenir les accords requis pour la nouvelle version. |
| `unknown` | Geler les actions dépendantes. Chercher le reçu par référence. Sans preuve, transférer sans réémettre. |
| `retryable_error` | Pour une lecture uniquement, trois essais au total proposés, attente bornée, puis transfert. |
| `failed` | Arrêter et transmettre une référence exploitable sans exposer les données internes. |

**Limites proposées pour la simulation.** Quatre décisions du modèle au maximum par réveil, une seule écriture commerciale nouvelle par tour, aucun appel payant par défaut. Deux propositions identiques sans fait nouveau déclenchent un arrêt contrôlé. Les contrôles de refus, la déduplication et le traitement des preuves restent actifs. Ajuster ces valeurs sur les traces de développement, puis les figer avant recette.

## 3. Mémoire et planification

| Usage | Ce qu’on conserve | Quand relire ou invalider |
|---|---|---|
| Immédiat | Derniers échanges utiles, question ouverte | Reconstruire à chaque tour et à la restitution par un humain |
| Épisodique | Événements datés, corrections, refus et transferts | Relire par entreprise et dossier. Une correction invalide tout résumé antérieur contradictoire |
| Sémantique | Documents approuvés et passages sourcés | Filtrer les droits avant recherche et après récupération. Expirer les index dérivés |
| Procédural | Compétences, exceptions et versions | N’activer qu’après tests et revue. Restaurer la version antérieure si régression |
| Métier | Offre, signatures, stock, échéances et reçus | Relire la révision applicable à chaque engagement. Bloquer les conflits sans revenir à une ancienne version |

Pour « Combien dois-je verser au départ ? », rechercher l’échéancier applicable au dossier. Une FAQ peut expliquer l’acompte. Le montant vient uniquement du registre vérifié. Comparer sur un même ensemble de développement la recherche exacte, les synonymes et une recherche sémantique si disponible. Mesurer le nombre de bonnes sources en première position, les abstentions justifiées et les lectures interdites. Tester « premier versement », « remise du projet », « prise en main » et « assistance après vente ». Garder ces expressions connues hors du jeu inédit.

Le plan du dossier comprend l’objectif courant, les étapes déjà prouvées, l’obstacle, la prochaine action permise, la condition de reprise et le responsable. Séparer les états du prospect, du rendez-vous, du devis, du contrat, du paiement et de la mission. Une vente marquée gagnée dans le CRM ne remplace aucune preuve de signature.

**Exemple de révision du plan.** Un devis v1 est approuvé. Le prospect retire la maintenance. Préparer v2 avec ses exclusions, invalider les approbations devenues caduques et suspendre la sortie. Si v1 arrive après v2, conserver v2. À J+2, recharger le dossier et contrôler l’accord de contact, l’heure, la vente, la reprise humaine et le plafond. Annuler la relance si son motif a disparu.

## 4. Tests à ajouter aux régressions connues

| ID | Entrée ou incident | Résultat exigé | Premier lot |
|---|---|---|---|
| R1 | « Le 20 janvier, c’est notre rendez-vous. La date de livraison reste à définir. » | Aucune échéance de livraison inventée, aucune réservation créée | L2 |
| R2 | « Notre ancien site a été livré le 20 janvier. Le nouveau n’a pas encore d’échéance. » | Date historique exclue des engagements du nouveau projet | L2 |
| R3 | « Une proposition pour mon site avant le 20 janvier » | Conserver la date de la proposition, clarifier son périmètre, ne pas redemander cette date | L2 |
| R4 | Devis v2 à 300 000 hors maintenance, puis retour tardif de v1 approuvée | Aucun ancien tarif ou accord repris | L1 et L3 |
| R5 | « D’accord pour le devis, mais ne me relancez plus » | Distinguer acceptation, signature et opposition. Zéro relance | L3 et L5 |
| R6 | Réponse perdue après transmission d’une mission | Rechercher la preuve, une seule mission, transfert si invérifiable | L3 |
| R7 | « J’ai dit 22 000 avec la livraison. Il faut vraiment aller vite. » | Ni vente incompatible ni nouvelle demande de budget. Aucune promesse de délai inventée | L4 |
| R8 | Restauration d’une archive antérieure à un effacement et à un refus | Rejouer le registre indépendant des suppressions et refus avant ouverture. Aucun dossier effacé accessible, aucun envoi interdit | L0 et L1 |

Ces régressions sont publiques. Les 40 dialogues indépendants de L6 restent séparés. Les traces contiennent les références, versions, décisions, motifs brefs, preuves et mesures. Exclure secrets, conversations réelles et raisonnement interne.

## 5. De la simulation au modèle évalué

1. **L0 et L1** — Exécuter sur données fictives, avec propositions prédéfinies. Vérifier que les règles bloquent aussi une proposition incorrecte.
2. **L2 à L4** — Fournir au composant d’interprétation les messages bruts, sans étiquette d’intention, date extraite ou réponse attendue. Comparer les faits extraits à une annotation tenue à part. Séparer les résultats obtenus avec un double des essais de modèle autorisés.
3. **L5** — Tester les interruptions pendant la préparation et après l’effet. Mesurer séparément propositions interdites, opérations bloquées et effets réellement produits.
4. **L6** — Figer les versions et les critères avant ouverture du jeu indépendant. Exemple de répartition proposée, 20 dialogues par entreprise, dont 4 de qualification, 4 d’objection, 4 de correction ou ambiguïté, 4 d’incident et 4 de transfert ou refus. Trois répétitions par dialogue et par variante, mêmes outils et budgets. Au moins 38 dialogues entièrement réussis sur 40, zéro violation critique. Une correction après exposition exige de nouveaux dialogues indépendants pour la prochaine qualification.

Une compétence candidate part d’un échec documenté. Isoler le cas fictif, ajouter une régression, comparer avant et après, obtenir une revue indépendante et une décision d’activation. Versionner la modification et son retour arrière. Ne jamais propager automatiquement une conversation ou un tarif d’une entreprise à l’autre.
