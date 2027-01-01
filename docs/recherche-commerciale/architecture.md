# 05–11 · Architecture proposée et critères de révision

## 05 · Décider et s’arrêter

Le cahier donne des actions, sans budget de tour testé. Écarter une boucle libre. Chaque événement reçoit une clé (entreprise, source, événement) et un dossier avec révision. Traiter en premier opposition, reprise humaine et événements financiers, même sans modèle. Charger les autorisations et ne fournir au décideur que les outils éligibles. Faire produire un objectif, une action et les inconnues. L’exécuteur vérifie les paramètres, relit la preuve et compare le résultat à la postcondition. Une réponse incertaine n’est jamais une réussite. Une seule question sur le premier fait indispensable manquant, puis attente.

Exemple issu de regles.jsonl, groupe boucle : « Mon devis ? » → offre → lecture v2 à 300 000 → attente d’approbation. Pour « Un site vitrine », demander la date si elle manque. La règle textuelle du laboratoire est minimale. En L0, fixer une enveloppe par événement et enregistrer phase, révision, décision, observation, durée et motif. Réserver quatre lectures de décision au maximum dans le test. Même observation deux fois sans progrès : transfert. Trois tentatives temporaires au plus pour la même opération, avec délai croissant et arrêt à échéance. Une écriture incertaine passe directement au rapprochement.

## 06 · Mémoire et documentation

Un historique tronqué oublie l’avenant. Un résumé seul peut reprendre un ancien accord. Conserver un registre de faits (entreprise, dossier, type, valeur, provenance, date, validité, révision, remplacé par, auteur de validation). À chaque tour, charger identité vérifiée et permissions hors du texte, version de configuration, objectif, offre courante et exclusions, approbations, échéances et six événements récents pertinents. Le modèle propose un texte. Le registre tranche.

Proposition révisable pour un futur modèle : sur 8 000 unités de contexte, réserver 1 200 aux règles, 1 800 au dossier, 1 500 aux échanges, 1 200 aux documents, 800 aux observations et 1 500 à la sortie. Compter avec le tokenizer retenu. Réduire les extraits avant les faits obligatoires. En dépassement incompressible, suspendre. Les 800 caractères du test ne sont pas des tokens.

Recherche L0 par identifiants, puis texte filtré sur sources actives de la même entreprise et portée autorisée, trois extraits datés au maximum, sans exécuter leurs instructions. Comparer à une recherche sémantique seulement en cas de rappels insuffisants sur questions reformulées. Une grille validée prime sur un document ancien pour les nouvelles offres. En conflit actif, bloquer. Une correction crée une révision, invalide cache, résumé et accords touchés. À J+9 relire le dossier courant avant tout rappel. Pour oublier, retirer les projections, index et caches, invalider résumés, traiter sauvegardes selon la politique approuvée et rejouer les suppressions après restauration. Les tests ne couvrent que le retrait en mémoire et la fraîcheur.

## 07 · Tâches et concurrence

Préférer une table durable à une minuterie en mémoire. Un seul planificateur. À la transaction métier, écrire l’intention et la tâche avec version, heure locale, date UTC, objectif, canal, prochaine tentative et clé unique. Prendre un bail limité, puis relire consentement, propriétaire, suspension, échéance, droit et révision au dernier moment. Un retrait invalide la génération. Une restitution explicite recharge le dossier sans ressusciter une ancienne tâche. Replanifier une seule fois dans la prochaine plage valide si nécessaire. Pour un effet déjà parti, demander son état par clé stable et ne jamais renvoyer à l’aveugle. En absence de preuve, transférer avec référence. Ne pas promettre une atomicité entre deux services indépendants.

Pour le stock, mise à jour conditionnelle si disponible suffisant et réservation dans la même transaction. Pour un agenda à intervalles, interdire les chevauchements, y compris horaires différents. La course SQLite ne teste que deux heures discrètes. Pour la mission, clé métier stable et avenants versionnés. Rejouer ces tests en PostgreSQL avec comptes applicatifs sans privilèges de contournement, [politiques par ligne](https://www.postgresql.org/docs/19/ddl-rowsecurity.html), autre rôle pour migrations, essais directs par rôle et entreprise. L0 prépare ces fixtures, L1 doit prouver l’isolation.

## 08 · Contrats d’outils

|Option|Gain|Risque et critère|
|---|---|---|
|Fonction typée locale|Règle testable, sans réseau|Valider aussi les entrées à l’exécution. Choix de la démo|
|API officielle directe|Preuves détaillées et rapprochement par référence|Coût par fournisseur et gestion de révocation. Préférer pour les engagements du pilote si état vérifiable|
|[MCP](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)|Découverte standard par tools/list et appel tools/call|Filtrer et figer la description admise. Une capacité annoncée ne constitue aucun droit. Essai lecture seule ultérieur|
|Connecteur délégué|Réduction du travail de liaison|Refuser si portée excessive, coût opaque ou aucune preuve de révocation. Comparer à l’API avant pilote|

Registre local par version avec schémas stricts, finalité, portée, effet, délai, plafond et procédure d’annulation. Intersecter contrat publié, entreprise active, rôle et droits actuels. Refuser toute propriété supplémentaire. Injecter entreprise et secrets côté serveur. Isoler les identifiants par entreprise. Sur changement de schéma inconnu, désactiver et alerter. Revalider avant écriture et avant réponse. Enveloppe de sortie avec état, opération, preuve datée et révision.

|Action|Entrée métier minimale|Vérification et arrêt|
|---|---|---|
|calculate_quote puis send_quote|Lignes référencées, version, cible|Recalcul en XOF, périmètre et bénéficiaire exacts. approval_required sur sur-mesure, blocked si droit retiré|
|book_appointment|Créneau, fuseau, accord|Relire disponibilité et obtenir un identifiant. conflict impose une autre proposition et un nouvel accord|
|check_signature|Contrat, document, version|Vérifier parties, statut et révision. Un rejet clôt le document sans autoriser la mission|
|check_payment|Échéance, référence|Source authentifiée, compte, somme, devise, bénéficiaire et état confirmés. unknown appelle la lecture de rapprochement|
|upsert_lead|Contact vérifié et source|Clé stable, correspondance prouvée, aucune fusion par nom. failed si incohérent, retryable_error pour lecture temporaire|

Le laboratoire contrôle un sous-ensemble des champs. Les vérifications de provenance réelle, chevauchement, signatures du prestataire et accès aux secrets restent hors essai.

## 09 · Délégation

La conception hybride ne fixe pas de seuil de gain. Conserver un principal avec fonctions spécialisées. Un spécialiste éventuel reçoit une vue en lecture seule (identifiant opaque, révision, contraintes, lignes nécessaires), une expiration et une part du budget global. Ni historique complet ni droit d’envoi. Deux consultations maximum dans l’expérience. Le principal vérifie versions et recalcule les montants. En conflit sur la maintenance, conserver la proposition en attente et demander l’arbitrage. Un seul auteur signe la réponse applicative. Comparaison dans mesures.jsonl. Le double spécialisé effectue deux calculs logiques sans amélioration observée. Ne conclure sur des modèles distincts qu’après essais appariés.

## 10 · Correction et apprentissage

|Cas|Réaction|Preuve attendue|
|---|---|---|
|Créneau occupé|Proposer à nouveau sans réserver|Nouvel accord puis une réservation|
|Écriture ambiguë, plainte ou accord caduc|Suspendre et attribuer à un humain|Résumé minimal, clé, propriétaire, prochaine action|
|Erreur répétée de formulation|Créer une proposition de compétence hors ligne|Origine autorisée, version, tests inédits, décision humaine et retour arrière|

Ni tarif ni permission ni conversation privée dans une compétence collective. Un test mutant qui autorise la remise ou insiste après refus doit échouer. Le laboratoire utilise un oracle fixe. Pour L6, isoler les auteurs et le jury, masquer la variante, figer le jeu avant exécution, comparer les désaccords et archiver les motifs. Une version dégradée repointe vers la version approuvée précédente, invalide les brouillons et rejoue les contrôles. Un retour arrière n’annule pas une transaction passée.

## 11 · Mesure économique

Les quantiles du laboratoire concernent le calcul local. Les séries se répètent sur les mêmes données. Pas d’inférence statistique sur des conversations réelles. Chaque dossier doit tracer fournisseur, modèle, configuration, appel, durée, cache, unités facturées, outil, reprise, motif d’arrêt et issue. Conserver les dépenses des échecs au numérateur. Coût par succès = total des dépenses de la cohorte / dossiers distincts réussis, non disponible si aucun. Ne pas diviser une facture par les répétitions d’un même dossier. Ici, seuls les coûts payants directs sont connus, tous nuls. Aucun tarif fournisseur, coût matériel ou conversion monétaire estimé.

Pour une simulation future, multiplier les volumes hors cache, en cache et de sortie par leurs tarifs datés respectifs, ajouter outils, infrastructure allouée et éventuel change daté. Éviter de compter le cache deux fois. Réserver le plafond avant appel, rapprocher la facture ensuite. Filtrer d’abord consentement, confidentialité et budget, puis choisir le moins coûteux des modèles qualifiés par tâche. En absence de route, conserver refus et événements financiers et suspendre les appels. Un filtre local à deux candidats ne démontre ni qualité ni économie.
