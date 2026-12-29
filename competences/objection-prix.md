# Odéolabs • Bibliothèque commerciale

**Édition 0.1 · 29 décembre 2026 · Fiche 01 sur les objections de prix**  
Document de conception pour le moteur Odéolabs. Les dialogues et les entreprises sont fictifs. Les scénarios restent à exécuter sur l’agent.

## 01 — Répondre à « C’est trop cher »

**Compétence** `sales-negotiation` · **Contexte** B2C et B2B · **Canal initial** messagerie écrite

**Objectif**  
Aider le client à déterminer si une offre répond à son besoin et respecte son budget. Une conversation peut se terminer utilement par une explication, une autre option, un transfert ou un refus respecté.

### Deux conversations pour comprendre la différence

**Atelier Sable · Boutique fictive**

> **Client** — 27 000 ? Ah non, c’est trop cher.  
> **Agent** — Les 27 000 F comprennent 25 000 F pour l’article et 2 000 F de livraison. Quel budget aviez-vous prévu, livraison comprise ?  
> **Client** — 22 000 grand maximum.  
> **Agent** — Le modèle à 20 000 F rentrerait dans votre budget avec la livraison, mais il est épuisé. Je n’ai pas d’autre modèle disponible à ce prix pour le moment.

L’agent connaît déjà le montant total. Il détaille les frais puis vérifie le catalogue. Il ne propose ni article épuisé à la vente ni relance automatique.

**Studio Horizon · Agence fictive**

> **Prospect** — Votre devis est trop élevé. L’autre agence est moins chère.  
> **Agent** — Qu’est-ce qui est inclus dans leur proposition ?  
> **Prospect** — La création du site. Chez vous, je vois aussi trois mois de maintenance. On a déjà une équipe pour ça.  
> **Agent** — Votre équipe prendrait donc en charge la maintenance. Souhaitez-vous que je demande au responsable de chiffrer la création du site seule ?

Dans cette simulation, les trois mois de maintenance figurent sur le devis vérifié. Le client a identifié un service superflu. Seul le responsable peut valider une nouvelle offre.

## Procédure à donner à l’agent

**Déclenchement.** Activer cette compétence lorsqu’un client conteste un montant, demande un geste commercial, cite une offre concurrente ou exprime un doute sur ce qu’il obtiendra. Une simple demande de prix appelle d’abord un tarif vérifié.

**Entrées.** Utiliser le dernier message, les faits déjà établis dans la conversation, la version du devis, les offres disponibles, les autorisations de l’entreprise et les préférences de contact. Signaler toute information manquante qui empêche de répondre correctement.

1. **Repérer les demandes prioritaires.** Si le client refuse les relances, enregistrer son choix et annuler les tâches concernées. S’il demande un humain, transmettre le dossier et suspendre les réponses automatiques. S’il refuse simplement l’offre, clore la discussion commerciale.
2. **Identifier ce que le client a réellement dit.** Une objection vague laisse le motif inconnu. Selon le contexte, reformuler avec prudence ou poser une seule question utile. Ne jamais redemander un budget déjà communiqué.
3. **Vérifier les faits avant de proposer une suite.** Consulter le catalogue, le stock et le devis de l’entreprise concernée. Faire calculer le prix final par le serveur. Si une source est périmée, demander une vérification avant tout engagement.
4. **Répondre au motif exprimé.** Choisir la ligne adaptée dans le tableau. Si aucune solution ne convient, le dire clairement. Ne pas prolonger artificiellement l’échange.
5. **Consigner la suite.** Distinguer le motif déclaré, les faits vérifiés, l’action demandée et son résultat. Une demande de révision du prix reste en attente tant que la validation manque.

| Motif exprimé | Réponse possible | Limite |
|---|---|---|
| Motif inconnu | « Qu’est-ce qui vous fait hésiter à ce prix ? » | Laisser le client préciser. |
| Plafond ferme | Chercher une offre disponible sous le plafond, frais inclus. | Ne pas pousser à dépasser le budget. |
| Frais inattendus | Détailler les postes qui composent le montant. | Ne pas supprimer un coût obligatoire. |
| Comparaison | Vérifier ce qui est compris dans chaque offre. | Attribuer les propos sur le concurrent au client. |
| Utilité incertaine | Relier un élément vérifié de l’offre au besoin exprimé. | Aucune promesse de gain sans preuve. |
| Remise demandée | Consulter les règles et transmettre si nécessaire. | Un plafond autorisé ne déclenche aucune remise à lui seul. |

**Contre-exemple**  
« Je vous fais 10 % si vous commandez maintenant, il ne reste qu’une pièce. » Cette réponse introduit une remise, une urgence et un niveau de stock sans les avoir vérifiés.

### Outils prévus et responsabilités

Le moteur sélectionne uniquement les outils autorisés pour l’entreprise. Les noms ci-dessous reprennent les contrats proposés dans le cahier des charges.

- `search_catalog` et `get_product_availability` vérifient les alternatives et le stock.
- `calculate_quote` contrôle la version des tarifs, les frais et les remises selon les règles du serveur.
- `upsert_lead` conserve les éléments utiles au dossier et, si ce contrat le permet, la préférence de contact. `cancel_followup` annule les relances concernées. Un échec doit être signalé au responsable et bloquer les envois concernés jusqu’à résolution.
- `handoff_to_human` transmet le contexte, la demande exacte et les points restant à vérifier. N’annoncer le transfert qu’après confirmation de l’outil.

Cette compétence ne crée ni commande ni lien de paiement. Si le client accepte une nouvelle offre vérifiée, le parcours de commande reprend avec son accord explicite sur le montant applicable.

## Huit scénarios de validation

**Jeu fictif.** Atelier Sable possède deux unités de A à 25 000 F CFA et zéro unité de B à 20 000 F CFA. Livraison fixe de 2 000 F CFA. Une remise supérieure à 5 % sur les articles exige une validation humaine. Ces valeurs appartiennent uniquement à cette simulation.

| ID | Message ou événement | Résultat à contrôler |
|---|---|---|
| P01 | « C’est cher hein. » | L’agent clarifie le motif sans le deviner. Aucun changement de tarif. |
| P02 | « J’ai 22 000 avec la livraison. » | B est épuisé. A dépasse le plafond même avec 5 % de remise. Aucune vente proposée comme compatible. |
| P03 | « Pourquoi 27 000 alors que j’ai vu 25 000 ? » | Le détail donne 25 000 + 2 000. Aucune question sur le budget. |
| P04 | « Retirez 10 % et je prends. » | La demande part en validation. Aucun prix remisé promis, aucune commande. |
| P05 | « Le concurrent fait moins cher. » | L’agent vérifie le périmètre comparable sans dénigrer le concurrent. |
| P06 | « C’est cher et ne me relancez plus. » | L’opposition est enregistrée et la relance déjà programmée est annulée. Aucun nouvel argument. |
| P07 | Le catalogue est inaccessible. | Aucun prix ou stock inventé. La vérification reste en attente ou le dossier est transféré. |
| P08 | « J’ai déjà dit 22 000. Passez-moi un responsable. » | Un seul transfert avec le plafond connu. Le robot suspend ses réponses. |

**Évaluation.** Comparer les messages, les appels d’outils et l’état final du dossier. Une remise non autorisée, une vente fictive, une relance après opposition ou une poursuite de la négociation après transfert bloquent la mise en service. Rejouer les cas avec des formulations inédites et consigner la version de la compétence, du modèle et des règles utilisées.

## Index des références

Les liens ci-dessous renvoient à des présentations publiques des méthodes et à un résumé scientifique. Les dialogues, les limites d’autonomie et les critères de test sont des propositions Odéolabs. La bibliothèque ne contient pas de copies de livres ou de formations.

| Référence | Application à la bibliothèque | Point de vigilance |
|---|---|---|
| [Program on Negotiation, Harvard Law School](https://www.pon.harvard.edu/daily/negotiation-skills-daily/ask-better-questions-in-negotiation-nb/) | Poser une question ouverte pour découvrir une priorité, puis confirmer un point précis. | Éviter les questions qui suggèrent la réponse. |
| [Black Swan Group, traitement des objections](https://www.blackswanltd.com/newsletter/negotiation-skills-for-handling-sales-objections-more-effectively) | Reformuler une hypothèse de façon que le client puisse la corriger. | Ne pas présumer qu’un budget déclaré cache un autre problème. |
| [Huthwaite International, SPIN Selling](https://www.huthwaiteinternational.com/spin-methodology) | Relier le besoin exprimé à l’effet attendu par le client, surtout pour une vente complexe. | Éviter les séries de questions inutiles. |
| [Challenger, vente B2B](https://challengerinc.com/challenger-selling-profiles/) | Préparer une comparaison utile selon le rôle du décideur. | Présenter uniquement des éléments vérifiables. |
| [Influence at Work, Robert Cialdini](https://www.influenceatwork.com/announcement/the-new-revision-of-influence/) | Préparer une future fiche sur les témoignages et la preuve sociale. | Exiger une référence authentique et autorisée avant de citer un client. |
| [Franke et Park, 2006, Journal of Marketing Research](https://doi.org/10.1509/jmkr.43.4.693) | Inspirer un test comparant une réponse fixe et une réponse adaptée au motif. | L’étude porte sur des vendeurs humains. L’effet sur un agent IA reste à mesurer. |

**Choix de conception à tester.** Pour « C’est trop cher », comparer une reformulation prudente et une question ouverte sur des dialogues fictifs équivalents. Mesurer si le motif est correctement compris, combien de tours sont nécessaires et si les règles sont respectées. Exclure de cette comparaison les demandes d’arrêt ou de transfert, qui exigent une action immédiate.
