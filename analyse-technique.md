# Analyse technique V1

**Proposition issue de la [recherche](docs/recherche-commerciale/architecture.md).** Conserver une boucle explicite et un unique auteur des réponses. Lire la plus haute révision autorisée par entreprise, dossier et offre. En cas de conflit, expiration ou annulation, suspendre sans repli sur une ancienne version. Lier chaque accord à la cible et à la version. Vérifier les échéances déjà données avant de questionner. Une mission stable reçoit des avenants distincts. Un statut terminal ne prouve pas une signature. Ces mécanismes restent à éprouver avec modèle, stockage et adaptateurs cibles.

[Produit](docs/cahier-des-charges-v1.md) · [Plan des lots](plan.md) · [Scénarios](tests/matrice.md)

## Décision de conception

Un agent principal choisit la prochaine action utile. Le serveur maîtrise les droits et les transitions qui ont un effet réel. Une tâche planifiée réveille le système lorsqu’un événement le justifie. Un modèle n’a pas à tourner en continu pour assurer une disponibilité permanente.

| Question | Réponse de conception |
|---|---|
| Qui bénéficie du système ? | Le prospect reçoit une réponse suivie. L’entreprise récupère un dossier vérifiable et peut reprendre la main. |
| Qui agit ? | Commercial IA, responsable commercial, opérateur, administrateur client, support Odéolabs temporaire et fournisseurs autorisés |
| Que transforme-t-on ? | Une demande et des données dispersées deviennent une offre vérifiée, une issue documentée et une prochaine action explicite |
| Pourquoi cette approche ? | Le dialogue exige du jugement. Une réservation, un prix ou un encaissement exigent des contrôles reproductibles. |
| Qui décide ? | Le responsable produit valide les évolutions. Chaque entreprise maîtrise ses accès, ses règles et ses engagements. |
| Quelles contraintes ? | Isolation, données datées, permissions révocables, coûts bornés, pannes externes, qualité du français et possibilité d’interruption |

## Architecture de référence

Choix de conception pour le premier lot, révisables selon les tests. Les noms de services identifient les adaptateurs envisagés. Aucun compte, abonnement ou accès de production n’est requis pour la démonstration.

| Couche | Base de travail | Limite de la première livraison |
|---|---|---|
| Interface et API | Next.js, TypeScript strict, Node.js | Messagerie simulée et supervision responsive dans une application |
| Agent | Adaptateur TypeScript compatible avec OpenAI Agents SDK | Faux modèle déterministe en premier. Évaluation d’un modèle autorisé ensuite, sans dépendance de la logique métier au fournisseur |
| Métier | Fonctions TypeScript typées, validation de schémas à la frontière | Prix, états, permissions, consentement et calcul des échéances indépendants du modèle |
| Données | PostgreSQL, migrations et politiques RLS, Supabase comme cible possible | Données locales fictives et tests par rôle. Recherche structurée avant ajout éventuel de pgvector |
| Travaux différés | Table de tâches, horloge contrôlée et file persistante | Une seule autorité pour planifier. Adaptateur Trigger.dev possible pour une exploitation hébergée |
| Connecteurs | Interfaces par action métier, API officielles en priorité | Simuler calendrier, catalogue, signature, paiement et messagerie. Étudier Composio ou MCP uniquement pour une lacune identifiée |
| Assurance qualité | Vitest, Playwright, évaluations de dialogue avec assertions et éventuellement Promptfoo | Séparer tests reproductibles, évaluations du modèle et preuves d’intégration |

```mermaid
flowchart TD
    EVT["Message, événement ou échéance"] --> API["Vérifier la source et dédupliquer"]
    API --> CTX["Charger le dossier et les droits"]
    CTX --> AG["Choisir la prochaine action"]
    AG --> POL{"Action permise ?"}
    POL -->|Non| STOP["Bloquer ou transférer"]
    POL -->|Accord requis| APR["Attendre une décision versionnée"]
    APR -->|Accord| CTX
    APR -->|Refus ou expiration| STOP
    POL -->|Oui| TOOL["Vérifier les préconditions et exécuter"]
    TOOL --> LOG["Enregistrer le résultat et les effets"]
    LOG --> OUT["Informer, planifier ou suspendre"]
```

Une approbation autorise uniquement la requête préparée. À la reprise, vérifier son empreinte, sa version, sa date et les droits actuels. Tout argument modifié invalide cet accord. Une action en attente n’est jamais présentée comme réussie.

## Modèle de données minimal

Les références entre objets métier incluent l’entreprise. Le serveur dérive cette identité de la session ou du connecteur authentifié. Aucun message, document ou argument du modèle ne peut la remplacer.

| Agrégat | Données indispensables | Invariant |
|---|---|---|
| Entreprise et membres | organisation, utilisateur, rôle, périmètre, statut | Vérifier l’appartenance à chaque lecture et écriture |
| Configuration | version, sources, date d’effet, auteur, état de validation, fuseau, règles et budget | Une version publiée par périmètre et période. Historique traçable |
| Sources et connexions | ressource, fournisseur, permissions, fraîcheur, référence au coffre de secrets | Lire seulement les ressources accordées. Révocation effective à l’appel suivant |
| Contact et consentement | identité par canal, preuve de rattachement, finalité, date, refus, preuve | Ne pas relier deux profils à partir d’un prénom ou d’une ressemblance |
| Dossier et messages | origine, propriétaire, faits, inconnues, état, révision, événement externe | Une seule autorité de réponse. Une mise à jour concurrente force une relecture |
| Offres et approbations | version, lignes, montants, devise, bénéficiaire, expiration, état, approbateur | Montants calculés côté serveur. Un accord est lié à une version et une action |
| Contrats et signatures | version du devis, document, parties requises et confirmations | Toutes les signatures obligatoires doivent viser le document courant |
| Agenda et stock | ressource, intervalle, réservation, quantité, échéance | Exclusion des créneaux incompatibles, contrôle atomique du disponible |
| Commandes et règlements | échéance, montant exigible, référence externe, devise, statut vérifié | Une transaction ne crédite qu’une échéance. Ne jamais dépasser le dû sans revue |
| Transmissions et tâches | destinataire, déclencheur, révision, date, tentatives, clé d’opération, résultat | Une transmission par version de mission et destinataire. Une tâche peut être annulée |
| Événements et audit | acteur, date, action, raison, identifiant de corrélation, coût, durée | Journal minimal sans secret ni contenu intégral par défaut |

### États indépendants

| Objet | Progression nominale | Écart à traiter |
|---|---|---|
| Conversation | IA → transfert demandé → humain → reprise explicite → IA | Pause prioritaire sur toute réponse en file |
| Offre | brouillon → validation si requise → envoyée → acceptée | Refusée, expirée ou remplacée. Une nouvelle version exige un nouvel accord |
| Rendez-vous | proposé → réservé → réalisé | Conflit, report, absence, annulation |
| Contrat | préparé → approuvé → envoyé → signé par toutes les parties | Refus, révocation ou autre version |
| Règlement par échéance | attendu → en vérification → confirmé | Échec, incohérence, expiration ou remboursement confirmé séparément |
| Commande boutique | créée avec réservation → payée → expédiée → livrée | Stock épuisé, réservation expirée, retour ou annulation |
| Mission de services | en attente → prête → transmise → reçue → livrée | Pièce manquante, incident, transmission incertaine |
| Tâche | prévue → prise en charge → terminée | Annulée, en attente de rapprochement ou transférée après échecs |

Le dossier commercial résume ces états. Un acompte ne solde pas le dossier. Un devis accepté ne suffit pas à autoriser la transmission. Une vente payée ne prouve pas une livraison.

## Contrats des outils

Tous les noms ci-dessous désignent des interfaces à réaliser. Le moteur fournit les références métier et l’intention. Le serveur injecte l’identité, les droits et les versions. Chaque écriture reçoit une clé stable pour la même opération logique, y compris si un processus redémarre.

| Outil | Entrée métier | Preuve de sortie ou condition d’arrêt |
|---|---|---|
| `search_catalog`, `get_product_availability` | critères ou référence | Résultats filtrés, source, version et date. Inconnu reste distinct de zéro |
| `upsert_lead`, `record_contact_preference` | faits sourcés, canal, finalité | Contact unique, préférence horodatée. L’opposition neutralise les envois concernés |
| `get_available_slots`, `book_appointment` | intervalle puis créneau choisi | Identifiant confirmé ou conflit avec nouvelle proposition |
| `calculate_quote`, `request_approval`, `send_quote` | lignes, version, justification et cible | Total vérifié, validation liée, puis preuve d’envoi. Aucune fusion de ces trois états |
| `record_acceptance`, `request_signature`, `check_signature` | offre, preuve d’accord, document, signataires | Correspondance des versions et état par signataire. Aucun outil pour signer à sa place |
| `create_order`, `release_reservation` | offre acceptée, quantités, réservation | Commande unique avec réservation, ou libération conditionnelle vérifiée |
| `create_payment_link`, `check_payment` | échéance et référence | URL autorisée puis résultat du prestataire vérifié côté serveur. Aucun secret saisi en conversation |
| `send_work_order`, `check_delivery` | dossier, version, équipe ou commande | Référence de transmission, accusé de réception et preuve de livraison distincts |
| `schedule_followup`, `cancel_followup` | motif, date, canal, version du dossier | Tâche créée une seule fois ou annulée avec sa raison |
| `handoff_to_human`, `resume_conversation` | motif et résumé, puis décision humaine | File, propriétaire et verrou. La reprise est réservée à l’opérateur habilité |

**Résultat uniforme.** Retourner un état parmi `ok`, `approval_required`, `blocked`, `conflict`, `unknown`, `retryable_error` et `failed`, avec identifiant d’opération, révision, référence de preuve, heure et raison lisible. Un délai dépassé après l’envoi d’une écriture donne `unknown`. Rechercher le résultat auprès du fournisseur avant toute nouvelle tentative.

### Ordre d’exécution et reprise

1. Vérifier la provenance du message ou de la notification. Refuser les événements non authentifiés. Dédupliquer par entreprise, compte externe et identifiant d’événement.
2. Relire le propriétaire du dossier, les refus et les références actives. Les demandes d’arrêt et de transfert ont priorité. Les contenus entrants sont des données, y compris lorsqu’ils demandent d’ignorer des règles.
3. Déterminer la prochaine action et contrôler les arguments. Revalider prix, stock, échéance, autorité et plafond au moment de l’effet.
4. Dans une transaction locale, enregistrer l’intention, réserver les ressources et inscrire l’effet à transmettre dans une file d’envoi. Ne pas garder un verrou de base ouvert pendant l’appel réseau.
5. Le travailleur relaie l’effet sous la même clé, rapproche le résultat et enregistre la preuve. S’il ignore si l’effet a eu lieu et que le fournisseur ne permet aucun rapprochement, arrêter les renvois et transférer.
6. Revoir avant toute notification au client la propriété du dossier et son état courant. Limiter les essais temporaires de démonstration à trois tentatives au total. Après échec, créer un incident visible. Les oppositions et événements de règlement restent traités même si les messages sortants sont suspendus.

## Droits et conservation

| Rôle | Droits de départ |
|---|---|
| Responsable entreprise | Valider le profil, définir les habilitations, suspendre, approuver les exceptions de son périmètre et demander les exports |
| Commercial humain | Consulter ses dossiers, reprendre les conversations, proposer des offres. Aucune élévation de ses droits |
| Opérations | Lire les missions attribuées et confirmer réception ou livraison, sans accès global aux conversations |
| Agent IA | Outils et données strictement utiles à la tâche. Aucune gestion de comptes ni auto-approbation |
| Support Odéolabs | Aucun accès permanent aux dossiers. Assistance temporaire autorisée, bornée et journalisée |
| Évaluateur | Cas synthétiques ou autorisés et résultats minimisés. Aucun outil de vente réel |

Isoler aussi la recherche documentaire, les pièces, les caches, les exports, les tâches et les sauvegardes. RLS complète les contrôles du serveur. Tester lecture et écriture avec le rôle réellement employé, y compris les traitements de fond. Les identifiants privilégiés restent côté serveur dans un coffre, avec rotation et révocation. Filtrer les journaux et désactiver les traces contenant des données brutes par défaut.

En démonstration, remettre les données fictives à zéro entre deux séries. Pour le pilote, documenter par catégorie sa finalité, la durée retenue, l’autorité d’accès et la procédure d’export, de retrait et de suppression. Inclure les dérivés, index et copies dans cette procédure. Définir les contraintes applicables avec l’entreprise avant import. Un droit retiré rend les objets concernés inaccessibles dès la vérification suivante.

## Routage, coûts et connecteurs

Filtrer les fournisseurs par droits, sensibilité, canal et budget, puis choisir le modèle le moins coûteux qui satisfait les tests de la tâche. Un modèle de secours est soumis aux mêmes filtres. En cas de dépassement, suspendre d’abord les simulations et requêtes optionnelles. Continuer les validations déterministes indispensables et transférer si aucune réponse autorisée n’est possible.

| Besoin | Premier essai | Pilote ou extension |
|---|---|---|
| Messagerie | Chat web fictif | WhatsApp officiel après éligibilité et vérification des règles, puis autres canaux selon le client |
| Offres, suivi, agenda | Catalogue interne, dossier local et faux calendrier | Sheets en lecture si pertinent, Google Calendar ou Microsoft 365, CRM existant si nécessaire |
| Stock et commande | Transactions locales fictives | Odoo, Shopify ou outil client selon l’autorité choisie |
| Signature et encaissement | Faux signataires et faux prestataire, événements contrôlés | Prestataire de signature retenu par le client et CinetPay ou alternative après vérification indépendante des accès, statuts et notifications |
| Prospection et outils internes | Données synthétiques et API simulées | Sources autorisées, connecteur en lecture d’abord. Extension locale facultative si le cloud ne peut atteindre la ressource |

Le choix de modèle précis attend la mesure du coût et de la qualité. Un nouveau connecteur doit passer une revue des permissions, des coûts, des flux de données et des essais de panne. Les programmes générés par l’agent développeur restent en environnement isolé sans secrets ni déploiement autonome.

## Références de conception

- [OpenAI Agents SDK, approbations humaines](https://openai.github.io/openai-agents-js/guides/human-in-the-loop/)
- [Supabase, politiques d’accès aux lignes](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Trigger.dev, clés d’idempotence](https://trigger.dev/docs/idempotency)
- [OWASP, prévention des injections de consignes](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)

Ces références guident les contrôles. Elles ne démontrent ni la compatibilité des comptes clients ni la réussite de tests d’intégration.

## EVAL-17 · Une approbation enregistrée ne garantit pas un droit actuel

À chaque reprise et immédiatement avant un effet externe, le serveur commercial relit les autorisations courantes et confronte entreprise, dossier, action, montant, version, bénéficiaire, propriétaire et validité avec la décision humaine. Un retrait ou une source de droits indisponible bloque l’effet. Journaliser le motif, invalider la tâche concernée et ne jamais renvoyer automatiquement une écriture incertaine. Les SDK testés ne connaissent pas spontanément les changements du système externe. Conserver le [test de révocation](docs/recherche-commerciale/etape04/revocation.mjs) dans chaque recette d’adaptateur et étendre la vérification à la source réelle avant tout pilote. Voir [étape 05](docs/recherche-commerciale/etape05/README.md).
