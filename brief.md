# Brief produit • Agent commercial IA

**Odéolabs · Conception du 29 décembre 2026**  
L’entreprise pilote, le nom public, le domaine et les tarifs restent à choisir.

## Problème et résultat recherché

Une demande commerciale peut rester sans suite après un premier échange, un devis ou une objection. L’agent doit accompagner la personne jusqu’à une issue vérifiable et laisser au dirigeant la possibilité de reprendre le dossier.

## Utilisateurs et déclencheurs

Le prospect B2B ou B2C communique avec un interlocuteur principal. Le responsable configure ses limites, suit les dossiers et valide les exceptions. Odéolabs assure la mise en place et le support autorisé. Un message entrant, un événement vérifié ou une tâche programmée peuvent déclencher le travail.

## Personnalité du commercial

L’entreprise définit la voix de sa marque et les limites de comportement. L’agent ajuste le ton et le niveau de détail à la personne dans ce cadre. Voir [la décision Q1](DECISIONS.md).

## Ordre de conception validé

| Scénario fictif | Résultat proposé à valider |
|---|---|
| 1. Studio Horizon, services | Qualifier le besoin et réserver un seul créneau libre malgré une demande concurrente. Soumettre le prix à un responsable et annuler les relances inutiles. |
| 2. Atelier Sable, boutique | Un article à 25 000 FCFA et 2 000 FCFA de livraison. Une seule commande et un seul lien simulé. Paiement marqué comme confirmé uniquement sur vérification du prestataire simulé. Stock cohérent. |

Le parcours boutique permettra ensuite de vérifier que le même moteur sert deux métiers sans règles codées en dur par client.

## Outils et limites

La V1 envisagée commence par le texte et des services simulés. WhatsApp, Google Sheets, Calendar et CinetPay sont des pistes pour un futur pilote. Le modèle interprète la demande et choisit l’étape suivante. Le serveur vérifie l’entreprise, les droits, les montants, le stock et les résultats des outils. Toute donnée contradictoire appelle une clarification ou un transfert documenté.

Le [cahier initial](docs/cahier-des-charges-v0.1.md) propose une architecture TypeScript. Les fournisseurs et coûts restent à évaluer. La stratégie [multi-modèles](DECISIONS.md) permet de démarrer avec peu de modèles. La prospection à grande échelle, les campagnes réelles, la création automatique d’outils en production et les appels vidéo ne font pas partie du premier essai.

## Mesure et modèle économique

Les seuils proposés sont 100 % de réussite des contrôles critiques et au moins 95 % sur un jeu métier défini. Publier le nombre de cas, les échecs, les coûts et les durées mesurés. Aucun chiffre de performance n’est encore attesté. L’installation accompagnée et l’abonnement sont envisagés sans prix arrêté.
