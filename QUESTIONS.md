# Questions de conception

[État du projet](ETAT.md) · [Décisions déjà prises](DECISIONS.md)

Poser une seule question par échange. Enregistrer la réponse dans le ticket de cadrage, puis déplacer le choix validé vers le registre des décisions. Conserver la numérotation pour les références.

**Q1 résolue le 31 décembre 2026.** [Personnalité C + D](DECISIONS.md) · [Ticket de cadrage](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/1)

### Avant le premier prototype

| N° | Question à poser | Recommandation de départ |
|---|---|---|
| 2 | Quel parcours veux-tu détailler en premier, une vente en boutique ou un rendez-vous en agence ? | Commencer par Atelier Sable. Le montant, le stock et les doublons se vérifient facilement. Studio Horizon servira ensuite à tester le même moteur sur un autre métier. |
| 3 | Quel résultat précis doit prouver que la première démonstration est réussie ? | Pour la boutique, une seule commande à 27 000 F CFA, paiement simulé vérifié et stock correct. Pour l’agence, un créneau réellement libre et une estimation transmise pour validation. |
| 4 | Quelles informations l’entreprise devra-t-elle fournir pour rendre ce parcours possible ? | Définir un petit formulaire avec catalogue ou prestations, tarifs, horaires, conditions, règles et responsable. Commencer par des données fictives. |
| 5 | Quelles actions de ce parcours l’agent peut-il exécuter seul et lesquelles exigent ton accord ? | Décider action par action. Clarifier notamment les remises, les modifications de devis et les validations en attente. Un seuil de démonstration ne vaut pas règle générale. |
| 6 | Quand faut-il rendre la main à un humain et comment reprend-il la conversation ? | Afficher le résumé, le motif et la prochaine action. Suspendre l’agent jusqu’à reprise explicite. |
| 7 | Quelles relances veux-tu autoriser dans ce premier parcours ? | Définir déclencheur, délai, nombre maximal, accord du client et conditions d’arrêt. |
| 8 | Où souhaites-tu voir fonctionner la première démonstration ? | Proposer une messagerie web simulant le premier canal texte et une vue de suivi minimale. Réserver l’intégration WhatsApp officielle au pilote autorisé. |
| 9 | Le premier lot de code restera-t-il dans ce dossier ou utilisera-t-il un dépôt technique distinct ? | GitHub est déjà choisi pour le suivi. Ne reposer que la question du code si le périmètre technique le nécessite. |

### Avant le pilote et les extensions

| Sujet | Prochaine question utile |
|---|---|
| Entreprise pilote | Quelle entreprise volontaire a un problème commercial précis et mesurable à résoudre en premier ? |
| Données et accès | Quels rôles peuvent consulter, corriger, exporter ou supprimer les données de cette entreprise, et combien de temps les conserver ? |
| Connexions réelles | Quel outil du pilote fait foi pour les prix, les stocks ou les créneaux ? |
| Budget | Quel plafond de dépense par entreprise et par mois faut-il respecter, simulations comprises ? |
| Choix du modèle | Quels résultats sur les mêmes scénarios justifieraient le coût d’un modèle plus performant ? |
| Supervision | Quelles informations et actions le dirigeant veut-il voir en ouvrant son tableau de bord ? |
| Mesure | Quel indicateur comparer avant et après le pilote pour juger la valeur de l’agent ? |
| Prospection | Quelles cibles, sources et prises de contact l’entreprise autorise-t-elle ? |
| Apprentissage | Qui examine une amélioration et décide de l’activer, de la partager ou de l’annuler ? |
| Commercialisation | Quelle prestation d’installation et quel abonnement proposer après mesure des coûts réels ? |
