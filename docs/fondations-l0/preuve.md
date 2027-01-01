# Vérification de faisabilité · Base de données

**Question.** Deux entreprises peuvent-elles utiliser le même numéro de dossier, et deux travailleurs peuvent-ils tenter la même écriture sans créer deux intentions ? Oui dans cette configuration réduite, avec de vrais comptes PostgreSQL et des données fictives.

[Code TypeScript](preuve.ts) · [Lanceur isolé](laboratoire.sh) · [Versions](package.json) · [Journal](resultats.jsonl) · [Plan de recette](execution.md)

## Reproduction

Linux x86-64, compte non root, Node 24.24.0 et npm 11.21.3. Depuis ce dossier, dans un environnement de test isolé :

~~~sh
npm ci --ignore-scripts --no-audit --no-fund
npm test --silent
~~~

La première installation télécharge les dépendances. Le second essai a utilisé une copie sans node_modules ni dist et la commande npm ci avec --offline en plus, cache déjà alimenté. Le serveur PostgreSQL 18.7 fourni par le paquet de laboratoire est lancé seulement sur 127.0.0.1, sur un port temporaire. Les mots de passe sont générés à chaque exécution. Le lanceur prépare les alias ICU nécessaires au binaire puis arrête le serveur et supprime la base temporaire. Ne pas pointer ces scripts vers un serveur existant. Le paquet binaire de distribution porte le suffixe bêta. Il n’est pas proposé comme dépendance de production.

## Mesure

1. Le compte de migration crée deux tables reliées par une clé étrangère composite. Les politiques comparent la colonne org au rôle actif. La sécurité par ligne est activée et forcée. Deux utilisateurs non propriétaires exécutent les essais métier.
2. Chaque utilisateur voit exactement une offre D1, v2. Studio voit 300 000, Atelier 27 000. Modifier la ligne étrangère affecte zéro ligne. Cinq requêtes par rôle doivent produire une erreur attendue : insertion étrangère, changement d’entreprise, changement de rôle, sortie étrangère et référence à une révision inexistante.
3. Une transaction annulée ne laisse aucune intention visible. Deux connexions Studio tentent ensuite le même enregistrement. La première retient la transaction ouverte. Le contrôleur vérifie que la seconde attend réellement avec [pg_blocking_pids](https://www.postgresql.org/docs/18/functions-info.html), puis libère la première. [ON CONFLICT](https://www.postgresql.org/docs/18/sql-insert.html) et la clé primaire empêchent la seconde insertion.
4. Dix conflits sont observés sur dix essais. À chaque passage, Atelier peut créer la même référence dans sa propre entreprise. Le compteur global confirme deux lignes, une par entreprise. La deuxième installation a reproduit les mêmes résultats.

## Ce que cette expérience ne prouve pas

Le test utilise un rôle par entreprise pour rendre l’isolation observable. L’architecture de production devra choisir entre rôles dédiés et contexte de session issu d’une authentification vérifiée. Dans le second cas, tester la réutilisation de connexions, les transactions abandonnées, les requêtes sans contexte et l’impossibilité de choisir arbitrairement un autre périmètre. [SET LOCAL](https://www.postgresql.org/docs/18/sql-set.html) expire en fin de transaction et ne constitue pas une authentification.

La clé de laboratoire se limite à entreprise, dossier, révision et action. Le produit doit ajouter l’offre, le destinataire et l’occurrence, valider les arguments et gérer les avenants. Le test vérifie une intention locale, aucun accusé distant. Il ne teste ni la charge, ni la disponibilité, ni les modèles, ni la sécurité générale d’une plateforme. Les dix répétitions ne sont pas un taux de fiabilité en exploitation.
