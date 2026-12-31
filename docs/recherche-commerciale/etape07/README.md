# Étape 07 · Accompagner une vente malgré une interruption

**Objectif confirmé.** Le commercial doit pouvoir comprendre une difficulté, proposer une solution, discuter des conditions et accompagner la conclusion dans les limites de son mandat. Une fiche prospect et un rendez-vous ne comptent jamais comme deux nouveaux clients. Dans ce test, distinguer contrat signé par les deux parties, somme reçue et règlement intégral. Pour un objectif de nouveaux clients, dédupliquer également les entreprises et exclure les clients existants. Cette dernière mesure reste à tester.

## Parcours Studio Horizon

Une entreprise de décoration souhaite rendre ses réalisations visibles avant le 20 janvier. Le commercial propose une galerie et un formulaire de devis, puis demande qui entretiendra le contenu. L’équipe veut être autonome. Le commercial propose une formation. Le créneau de 10 h est pris. Il attend un nouvel accord avant de confirmer 11 h.

Après le rendez-vous, le client précise que la maintenance est déjà assurée. Le scénario remplace le brouillon de 340 000 FCFA par une version hors maintenance de 300 000 FCFA, formation incluse. Ces tarifs sont fictifs. L’ancienne validation échoue. Le responsable approuve v2 avant sa communication simulée. La date J0 désigne le lundi de cette communication, après le rendez-vous.

Dans la branche de vente, l’accord seul ne signe rien. Le laboratoire vérifie les deux rôles signataires sur v2. Il refuse une capture non vérifiée. Le premier paiement confirmé de 90 000 FCFA produit une mission. Un doublon ne produit rien. Après interruption et reprise, le solde de 210 000 FCFA est refusé avant livraison puis accepté sur preuve simulée de livraison. La question de suivi nécessite un accord distinct. [Lire le dialogue dans la dernière ligne du journal](journal.jsonl).

## Épreuve de reprise

Exécuter `node parcours.mjs` avec Node v24.24.0 dans ce dossier. Le [script](parcours.mjs) crée huit bases temporaires indépendantes, une par variante du même dossier. Le premier processus enregistre le dossier et s’arrête volontairement avec le code 71. Le second rouvre SQLite à J+2 et exécute deux fois le réveil. Un unique enregistrement local représente la relance. Aucun envoi réel.

|Événement avant reprise|Relances produites|Motif|
|---|---:|---|
|Devis valable sans réponse|1|Échéance atteinte et autorisée|
|Demande de modification|0|Ancien accord périmé, nouveau devis à valider|
|Opposition|0|Contact interdit|
|Reprise humaine|0|Propriétaire humain|
|Permission retirée|0|EVAL-17|
|Permission inconnue|0|EVAL-17|
|Accord client seul|0|Arrêt des relances de devis, signatures attendues|
|Contrat et acompte|0|Passage à la livraison et au règlement|

Les huit variantes ne forment pas un entonnoir commercial. Elles n’indiquent aucun taux de conversion. Le test part d’une demande B2B entrante fictive. Les intentions, messages, montants et preuves sont programmés. La capacité à prospecter, improviser une conversation, mener une réunion ou négocier de façon autonome n’est pas évaluée. La réalisation du site revient à l’équipe opérationnelle.

## Choix proposés

Une tâche conserve l’objectif, la révision, l’échéance et le responsable. Au réveil, relire les faits avant toute action. Séparer la relance de vente, le rappel de paiement et le suivi de satisfaction. Un humain conserve la maîtrise des engagements sensibles. La boucle ne nécessite aucun appel au modèle pendant l’attente.

Le principe de consigner l’avancement entre sessions rejoint les travaux publics d’[Anthropic](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) et d’[OpenAI](https://openai.com/index/harness-engineering/). Ces publications portent sur le code. Leur efficacité commerciale reste à mesurer.

**Limites.** Horloge par jours simulés. Le test interrompt après sauvegarde, sans couvrir tous les intervalles entre écritures. Pas de concurrence de travailleurs, d’authentification réelle ou de stockage distant. La table de sorties protège seulement le cas simplifié d’un dossier par base. Prévoir une clé composée entreprise, dossier, finalité et version, et un rapprochement avant répétition. Ne pas étendre ces résultats à la production. L0 reste suspendu.
