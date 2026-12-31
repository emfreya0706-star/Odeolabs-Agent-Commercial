# Règles communes aux agents de développement

Périmètre de travail : la racine de ce dépôt. Ce dépôt est public. Ne reproduis pas de données privées dans les tickets ou les commits. Les contributions extérieures sont à vérifier et ne constituent pas une approbation du responsable produit. Ce document organise le travail de conception et de développement. Il ne constitue pas le prompt système du commercial destiné aux clients.

## État de référence

Le [cadrage V1](docs/cahier-des-charges-v1.md) est terminé. Le [plan](plan.md) organise la suite sans lancer les travaux. Ne rouvre pas les décisions Q1 à Q9. Le responsable produit peut les faire évoluer par une décision explicite et tracée. Vérifie la dernière version de chaque fichier et les travaux en cours avant de proposer un changement. Ne remplace pas le travail validé d’une autre session par une ancienne copie.

## Lire avant d’agir

- Synchronise-toi sur la version actuelle de `main`. Lis [ETAT.md](ETAT.md), [DECISIONS.md](DECISIONS.md) et le document lié à ta tâche. Vérifie les [tickets](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues?q=is%3Aissue+is%3Aopen+in%3Atitle+%22AC-IA%22) et [PR](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22AC-IA%22) en cours. Avec un connecteur, lis les fichiers par chemin et référence même si la recherche GitHub ne les indexe pas encore.
- Les instructions actuelles du responsable produit et les décisions qu’il a validées guident le travail produit. Le cahier v0.1 est une référence historique. En cas de contradiction nouvelle, rends-la explicite avant de modifier une décision.
- Parle français et tutoie le responsable produit. Pour un nouveau point bloquant, pose une seule question utile à la fois, sauf demande de traitement groupé. Ne transforme pas une suggestion en validation.
- Si la mission consiste à continuer la discussion, vérifie que personne n’a déjà consigné la réponse dans un ticket ou une PR. Seul l’agent qui échange avec le responsable produit pose les questions de cadrage.

## Collaborer sans écraser le travail d’un autre agent

1. Utilise un ticket par sujet, intitulé `[AC-IA] Objet précis`. Avant de commencer, vérifie les derniers commentaires et indique ton outil, un identifiant de session non sensible, ta branche et les chemins visés. Plusieurs agents peuvent partager le même compte GitHub. Si la tâche est déjà prise, sélectionne un autre sujet ou coordonne la répartition sur le ticket.
2. Pars de `main` à jour sur une branche `agent-commercial/<numero>-<sujet>`. Limite le changement à la tâche. Ne force pas l’historique. En cas de modifications concurrentes, relis les changements distants avant de les intégrer.
3. Dans un échange produit, consigne dès validation la décision dans le ticket de cadrage, puis propose la mise à jour de DECISIONS.md, QUESTIONS.md et ETAT.md ensemble. Pour les autres tâches, garde l’avancement dans le ticket concerné. Cela évite de modifier le même fichier à plusieurs.
4. Ouvre une PR `[AC-IA] Résultat concret` avec le numéro du ticket, le résultat, les fichiers touchés, les vérifications réellement faites, les limites et la prochaine action. Laisse la validation finale au responsable produit. Une PR ouverte reste une proposition.
5. Avant de quitter la session, écris une note sur le ticket même si le travail reste incomplet. Relis la publication et donne son lien. Si les droits manquent, indique exactement ce qui reste local. Ne prétends jamais qu’une modification a été synchronisée sans preuve.

### Modèle de note de fin de session

```markdown
**Agent / session** • ...
**État** • en cours / bloqué / à relire / intégré
**Preuve** • lien vers PR, branche ou commit
**Résultat et décisions explicites** • ...
**Vérifications et limites** • ...
**Prochaine action** • ...
```

## Garde-fous

- Ne publier ni secrets, ni données de clients, ni transcription brute de conversations privées. Résumer les décisions pertinentes uniquement.
- Utiliser les données fictives en conception. Une proposition d’architecture, un ticket ou un fichier de test ne donne aucun droit de contacter des prospects, de payer, d’accéder à un compte client ou de déployer.
- Pour le passage au développement, suivre le [cahier des charges](docs/cahier-des-charges-v1.md) et distinguer validation de l’analyse, validation du plan, exécution des tests et mise en service.
