# Brief produit • Agent commercial IA

**Odéolabs · Synthèse du 31 décembre 2026**  
L’entreprise pilote, le nom public, le domaine et les tarifs restent à choisir.

[Cahier des charges V1](docs/cahier-des-charges-v1.md) · [Plan des lots](plan.md)

## Problème et résultat recherché

Une demande commerciale peut rester sans suite après un premier échange, un devis ou une objection. L’agent doit accompagner la personne jusqu’à une issue vérifiable et laisser au dirigeant la possibilité de reprendre le dossier.

## Utilisateurs et déclencheurs

Le prospect B2B ou B2C communique avec un interlocuteur principal. Le responsable configure ses limites, suit les dossiers et valide les exceptions. Odéolabs assure la mise en place et le support autorisé. Un message entrant, un événement vérifié ou une tâche programmée peuvent déclencher le travail.

## Intégration et contrôle

L’entretien adaptatif, les documents, les outils autorisés et l’observation limitée alimentent une synthèse que le dirigeant corrige et valide. Les droits déterminent les actions réalisables. Une reprise humaine suspend les réponses de l’agent jusqu’à restitution explicite. Les relances dépendent de la situation à l’heure de l’envoi.

## Personnalité du commercial

L’entreprise définit la voix de sa marque et les limites de comportement. L’agent ajuste le ton et le niveau de détail à la personne dans ce cadre. Voir [la décision Q1](DECISIONS.md).

## Ordre de conception validé

| Scénario fictif | Périmètre du scénario |
|---|---|
| 1. Studio Horizon, services | Niveau C validé. Qualifier la demande, organiser un rendez-vous si utile, préparer et négocier l’offre, accompagner la signature et le paiement, transmettre le dossier et suivre le client après la vente. |
| 2. Atelier Sable, boutique | Un article à 25 000 FCFA et 2 000 FCFA de livraison. Une seule commande et un seul lien simulé. Paiement marqué comme confirmé uniquement sur vérification du prestataire simulé. Stock cohérent. |

Le parcours boutique permettra ensuite de vérifier que le même moteur sert deux métiers sans règles codées en dur par client.

## Studio Horizon · Contrôles proposés pour la simulation

La décision Q3 étend le scénario initial au-delà du rendez-vous. Les contrôles suivants sont des propositions de conception à tester avec des données fictives.

| Étape | Preuve recherchée ou comportement attendu |
|---|---|
| Qualification et rendez-vous | Conserver le besoin, le budget et le délai connus. En cas de conflit, réserver un seul créneau effectivement libre. |
| Devis et négociation | Relier la proposition à la version des tarifs. Attendre la validation du responsable pour un prix sur mesure et soumettre toute modification sensible à une nouvelle validation. |
| Acceptation et signature | Distinguer accord sur le devis et signature du contrat. Vérifier la version du document et la confirmation de signature par les parties habilitées. |
| Paiement | Vérifier auprès du prestataire la référence, le montant, la devise et le statut. Distinguer acompte et solde. Une capture ne suffit pas. |
| Transmission | Vérifier les conditions de démarrage définies par l’entreprise. Transmettre une seule fois les engagements validés, les échéances et les points ouverts. Conserver la confirmation de réception. |
| Après-vente | Arrêter les relances de vente devenues inutiles. Prévoir un suivi autorisé et orienter tout incident vers le responsable compétent. |

## Outils et limites

La V1 envisagée commence par le texte et des services simulés. WhatsApp, Google Sheets, Calendar et CinetPay sont des pistes pour un futur pilote. Le modèle interprète la demande et choisit l’étape suivante. Le serveur vérifie l’entreprise, les droits, les montants, le stock et les résultats des outils. Toute donnée contradictoire appelle une clarification ou un transfert documenté.

L’[analyse technique](analyse-technique.md) retient une architecture TypeScript de référence. Les fournisseurs et coûts restent à évaluer. La stratégie [multi-modèles](DECISIONS.md) permet de démarrer avec peu de modèles. La prospection à grande échelle, les campagnes réelles, la création automatique d’outils en production et les appels vidéo ne font pas partie du premier essai.

## Mesure et modèle économique

Les seuils proposés sont 100 % de réussite des contrôles critiques et au moins 95 % sur un jeu métier défini. Publier le nombre de cas, les échecs, les coûts et les durées mesurés. Aucun chiffre de performance n’est encore attesté. L’installation accompagnée et l’abonnement sont envisagés sans prix arrêté.
