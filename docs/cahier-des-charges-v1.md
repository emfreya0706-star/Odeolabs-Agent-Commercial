# Cahier des charges V1 • Agent commercial Odéolabs

**Édition du 31 décembre 2026 · Conception fonctionnelle**  
[État du projet](../ETAT.md) · [Décisions](../DECISIONS.md) · [Architecture](../analyse-technique.md) · [Recette](../tests/matrice.md)

## 1. Résultat recherché

Une entreprise confie un objectif et des règles à un commercial IA. Le prospect peut commencer une demande, la reprendre, obtenir une offre exacte puis aller jusqu’au paiement et au suivi. Le responsable voit ce qui a été fait, ce qui attend son accord et ce qui reste à faire. Une vente perdue ou un refus respecté sont des issues valides.

La démonstration V1 prouve d’abord cette capacité sur **Studio Horizon**, agence fictive de services sur mesure. Elle réutilise le même moteur chez **Atelier Sable**, boutique fictive à prix fixes. Les deux entreprises utilisent des configurations distinctes dans un simulateur web. Un bandeau permanent indique « Simulation • aucune transaction réelle ».

### Hiérarchie des choix

Les [décisions produit](../DECISIONS.md) sont prioritaires. Cette édition complète la [version initiale](cahier-des-charges-v0.1.md) et prévaut sur elle en cas d’écart. Les valeurs d’exemple, les seuils de démonstration et la répartition des lots sont des choix de conception révisables. Ils ne constituent pas les conditions commerciales d’un client.

| Étape | Fonctions disponibles à terme dans cette étape | Critère de passage |
|---|---|---|
| Démonstration V1 | Texte dans le simulateur, deux entreprises fictives, outils simulés, planning, validation, transfert et supervision | Les deux parcours et la matrice de recette sont reproductibles |
| Pilote V1 | Un canal texte autorisé et les seules intégrations nécessaires à une entreprise volontaire | Autorisations, coût plafonné, suivi actif, arrêt testé |
| Extension de la V1 | Prospection ciblée encadrée, outils supplémentaires et personnalisation sectorielle | Gains mesurés et droits vérifiés par fonctionnalité |
| V2 | Priorisation des opportunités, coordination d’équipe, détection des blocages et analyse des performances | Indicateurs fiables et revues des recommandations |
| V3 | Objectifs décomposés en plans, veille, simulations et expériences soumises à approbation | Comparaison avant/après, limites de dépenses, retour arrière |

Les niveaux de communication progressent indépendamment de ces étapes. Après le texte viennent les documents, images, vidéos et notes vocales, puis les appels et enfin la visioconférence. L’import administratif de documents pour configurer l’entreprise est distinct de la capacité à traiter des pièces reçues en conversation.

## 2. Intégrer une entreprise

L’installation commence en brouillon. Odéolabs accompagne le responsable, qui peut ensuite gérer ses sources et retirer les accès. Les quatre voies d’apprentissage alimentent une **même fiche d’entreprise**. Une entreprise sans historique peut démarrer avec les sources qu’elle possède.

| Voie retenue | Expérience | Produit de l’étape |
|---|---|---|
| A · Entretien adaptatif | Poser une question utile à la fois, préremplir ce qui est connu, demander les exceptions | Services, segments, contraintes et objectifs explicités |
| B · Documents | Importer catalogue, tarifs, FAQ, modèles de devis ou contrats et procédures autorisés. Afficher les champs extraits avec leur origine | Propositions modifiables reliées au fichier et à sa version |
| C · Outils connectés | Donner accès à des ressources précises du site, du CRM, du calendrier ou du stock. Commencer en lecture | Correspondance entre chaque champ, son système de référence et le droit demandé |
| D · Observation | Définir les échanges autorisés et une date de fin. Simuler des réponses sans les envoyer. Exclure les données inutiles | Pratiques relevées, écarts, exemples à valider. Une habitude observée ne devient jamais automatiquement une règle |

**Fiche à valider avant activation**

| Rubrique | Informations attendues | Si une information manque |
|---|---|---|
| Identité | Activité, langue, signature IA, ton, vocabulaire, horaires, fuseau | Brouillon, aperçu uniquement si l’identité est inconnue |
| Offre | Articles ou prestations, inclusions, exclusions, délais, zones, capacité | Désactiver l’offre non vérifiée |
| Tarification | Devise, prix ou mode de chiffrage, frais, règles d’arrondi, taxes applicables, durée des offres, autorité de remise | Recueillir le besoin sans annoncer de prix |
| Engagement | Responsables habilités, signatures requises, échéancier, condition de début, annulation et remboursement | Bloquer la transition concernée |
| Relation | Canaux, finalités, preuve d’autorisation, horaires de contact, critères de transfert et file de secours | Aucune initiative de contact en cas de doute |
| Pilotage | Objectif, mesure, plafond d’usage, responsables, politique de conservation et ressources accessibles | Aucun service payant ou accès réel sans configuration |

Le dirigeant reçoit une synthèse avec les sources, les contradictions, les droits et un aperçu de réponses. Il corrige et valide une version datée. Les modes possibles sont **brouillon → observation ou simulation → assistance avec validation → autonomie limitée**. Chaque changement de mode vient du responsable. Une suspension bloque immédiatement les nouvelles actions sortantes.

**Cas de désaccord.** Un PDF ancien indique 120 000 FCFA et le catalogue validé indique 150 000 FCFA. Si la référence officielle et sa validité sont établies, présenter son tarif pour une nouvelle offre. Si deux références actives se contredisent, suspendre le chiffrage et demander un arbitrage. Préserver les conditions d’un devis toujours valable. Une modification affectant un engagement impose une nouvelle version et un nouvel accord.

## 3. Services • Studio Horizon

### Parcours de référence

1. **Accueil.** Le commercial se présente comme assistant IA de l’agence. Il reconnaît l’intention et reprend le dossier vérifié. Il répond à la demande immédiate avant d’approfondir.
2. **Qualification.** Relever le besoin, l’échéance, le budget si communiqué, les décideurs pertinents et les contraintes. Séparer faits, hypothèses et inconnues. L’absence de budget déclaré ne clôt pas la demande.
3. **Rendez-vous.** Si un échange est utile, proposer les créneaux réellement libres avec le fuseau. Réserver après choix explicite. Si le premier créneau est pris entre-temps, proposer le suivant et attendre l’accord.
4. **Offre.** Décrire livrables, exclusions, calendrier, prix, échéancier et durée de validité. Pour le sur-mesure, préparer un brouillon interne. Le responsable habilité confirme les conditions avant communication.
5. **Négociation.** Comprendre l’objection, consulter la [fiche prix](../competences/objection-prix.md) et comparer les périmètres. Toute concession modifiant une offre approuvée entraîne une nouvelle version. Un refus met fin à la négociation.
6. **Acceptation et signature.** Conserver l’accord sur la version précise. Préparer le contrat à partir du modèle autorisé et demander sa validation. Les personnes habilitées signent. Un « OK » sur un devis ne prouve aucune signature.
7. **Règlement.** Créer une référence par échéance autorisée. Vérifier séparément le montant, la devise, l’entreprise, l’échéance et l’état du règlement. Distinguer acompte reçu et solde réglé.
8. **Transmission.** Lorsque les conditions de démarrage sont remplies, envoyer une seule fiche de mission à l’équipe prévue. Inclure les livrables convenus, les exclusions, la date cible, les échéances et les points ouverts. Attendre l’accusé de réception.
9. **Après-vente.** Annuler les relances inutiles. Une livraison confirmée peut déclencher le suivi autorisé. Une réclamation crée un dossier humain. La livraison, l’encaissement et la satisfaction restent trois faits séparés.

### Simulation chiffrée, sans engagement réel

Une société demande un site vitrine pour présenter ses réalisations. Deux créneaux sont proposés. Le premier est pris par un autre prospect. Le client accepte le second. Le responsable fictif valide un devis de **300 000 FCFA**, dont **90 000 FCFA** à la signature et **210 000 FCFA** à la livraison. Ces valeurs servent uniquement au test.

> **Prospect** · J’ai déjà quelqu’un pour la maintenance. Vous pouvez l’enlever ?  
> **Agent** · Je peux soumettre une version sans maintenance à notre responsable. Souhaitez-vous conserver la formation à la mise à jour du site ?

Après modification, le document antérieur reste consultable et ne peut plus servir à lancer une signature ou un règlement. Pour ce test, le prix indiqué ci-dessus est celui de la version finale approuvée. Le démarrage exige les signatures requises et l’acompte vérifié. À ce stade, le dossier affiche 90 000 FCFA encaissés et 210 000 FCFA restant dus. Le solde ne devient exigible qu’à la livraison confirmée.

**Sorties alternatives.** Si le client abandonne le projet, clore le dossier et arrêter les relances de vente. Si le résultat d’un paiement reste incertain, suspendre la transmission liée à cet encaissement. Si une signature manque, afficher le signataire attendu sans reproduire de données privées dans les journaux.

## 4. Boutique • Atelier Sable

L’article A vaut 25 000 FCFA et deux unités sont disponibles. L’article B vaut 20 000 FCFA et son stock est nul. Livraison fixe de 2 000 FCFA. Dans cet exemple uniquement, une remise maximale de 5 % sur les articles peut être accordée sous conditions. Elle ne s’applique jamais par défaut.

1. Identifier le besoin et vérifier les articles éligibles. Annoncer le détail du total, les délais disponibles et les modalités de livraison.
2. Après l’accord sur 27 000 FCFA pour A livré, vérifier à nouveau le prix et créer une réservation de stock avec une commande unique. Deux commandes concurrentes ne peuvent pas consommer la même unité.
3. Tant que le paiement est en attente, le stock physique reste à deux et le disponible à une unité. Après confirmation vérifiée, une seule unité physique reste, sans réservation active pour cette vente.
4. Si la réservation expire, vérifier le règlement avant de libérer l’unité. Un paiement constaté après libération déclenche une revue humaine. Ne jamais promettre une expédition sans stock.
5. Confirmer l’expédition sur preuve du transporteur ou de l’équipe, puis la livraison. Traiter un retour ou remboursement avec l’autorité prévue.

Avec une remise autorisée de 5 %, le total serait de 25 750 FCFA. Un budget de 22 000 FCFA ne peut donc pas être satisfait dans ce catalogue. Expliquer l’indisponibilité sans inventer d’offre.

## 5. Politique d’autonomie

Chaque entreprise règle les droits par compétence, canal et rôle. Les limites de la plateforme restent applicables. Un outil non autorisé est bloqué. Une approbation porte sur une action, une cible, une version et une échéance précises.

| Action | Réglage initial de référence | Condition ou motif de blocage |
|---|---|---|
| Informer, qualifier, résumer, lire l’offre | Autonome | Seules les données autorisées, actuelles et pertinentes sont utilisables |
| Réserver, commander, créer un lien | Sous conditions | Accord du client, données revérifiées et droit actif. Les règles propres au parcours s’appliquent |
| Envoyer un devis standard | Sous conditions | Calcul serveur, version courante, modèle et délégation approuvés |
| Chiffrage sur mesure, contrat, remise exceptionnelle, nouvelle condition | Validation humaine | Le responsable accepte, modifie ou refuse. Le silence ne vaut jamais accord |
| Relance individuelle | Sous conditions | Autorisation, canal, horaire et motif encore valides au moment de l’envoi |
| Prospection, campagne, modification du catalogue, remboursement ou dépense | Brouillon ou transfert | Envoi de campagne et exécution financière hors démonstration. Approbation et intégration distinctes requises |
| Signer à la place du client, inventer une preuve, réclamer un code secret, accéder à un autre compte | Interdit | Impossible à débloquer par une consigne de conversation |

**Reprise humaine.** Sur demande, litige, données inconciliables ou dépassement des droits, bloquer les réponses automatiques du dossier avant de l’attribuer. Afficher la raison, les faits utiles, les preuves, l’action suspendue et la question à résoudre. Si personne n’est disponible, conserver le dossier en file et alerter le responsable prévu. Seule une reprise explicite restitue la conversation à l’agent. Relire les derniers échanges et invalider les anciens brouillons.

**Relances.** Une seule relance de devis à J+2 dans la simulation, entre 9 h et 17 h du lundi au vendredi, fuseau Africa/Abidjan. Reporter à la prochaine plage valide si nécessaire. Un rappel de rendez-vous à H−24 uniquement si ce délai est encore futur et permis. Ce sont des valeurs de test. Vérifier à l’exécution la finalité, le canal, l’opposition, les limites du fournisseur, le statut du dossier et son attribution. Refus, désabonnement, annulation, paiement ou transfert annulent ou suspendent les actions concernées. Aucun rattrapage en rafale.

## 6. Interface de supervision

| Écran | Informations décisives | Action du responsable |
|---|---|---|
| Aujourd’hui | Blocages, accords attendus, prochaine tâche et état des connexions | Prioriser, suspendre un canal ou arrêter les sorties |
| Conversations | Fil, provenance, dernière vérification, agent ou humain responsable | Reprendre, attribuer, corriger ou rendre la main |
| Dossier | Besoin, offre versionnée, signatures, règlements et livraison sur des lignes distinctes | Vérifier les justificatifs et ouvrir une exception |
| Validations | Avant/après, montant, motif, validité et conséquences | Autoriser cette version, refuser ou modifier et soumettre à nouveau |
| Agenda et relances | Date locale, motif, canal, règle appliquée et état | Reporter, annuler ou examiner un blocage |
| Entreprise | Offres, ton, sources, droits, observations et connecteurs | Tester, approuver une version, révoquer ou restaurer |
| Résultats | Entonnoir, encaissements vérifiés, erreurs, délais et coûts | Filtrer par période et retrouver le dossier source |

Sur mobile, ouvrir d’abord l’action attendue et son montant. Garder la prise en main visible. Distinguer visuellement « en attente », « confirmé », « à vérifier » et « échec » avec du texte. Prévoir les états vide, chargement, erreur, données anciennes et droits insuffisants. Une confirmation sensible affiche les conséquences avant validation.

## 7. Prospection et apprentissage

En démonstration, utiliser des fiches de prospects synthétiques. À terme, chercher des entreprises sur les sources autorisées, conserver la provenance et la date, distinguer signal constaté et besoin supposé. Justifier la priorité par l’adéquation avec l’offre et les signaux objectifs. Vérifier doublons et exclusions avant tout contact. Une coordonnée publiée n’autorise pas à elle seule une sollicitation. La prospection B2C se limite aux contacts et usages autorisés. Une campagne reste un brouillon jusqu’à son approbation spécifique.

La mémoire distingue la conversation, le dossier client, les règles de l’entreprise et les méthodes collectives. Une correction humaine porte sur un fait ou une règle identifiée. Une expérience crée une hypothèse. Une formation ou recherche autorisée fournit une source à examiner. Un évaluateur indépendant compare la nouvelle méthode sur des situations inédites. Publier une version après revue et permettre le retour arrière. Les simulations hors activité restent limitées à des données fictives et au budget autorisé. Ne jamais propager de verbatim, de tarifs privés ou de données personnelles d’une entreprise à l’autre.
