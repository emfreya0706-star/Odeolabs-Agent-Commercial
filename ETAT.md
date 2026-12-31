# Où reprendre

**31 décembre 2026 · Cadrage produit en cours**

**Q1 validée.** L’entreprise définit la personnalité et l’agent adapte ses réponses à chaque client dans ce cadre.

**Q2 validée.** D’abord les services (Studio Horizon), ensuite la boutique (Atelier Sable).

**Q3 validée.** Niveau C pour les services, de la qualification au suivi après-vente, avec contrôle humain des engagements sensibles.

**Prochaine décision • Q4.** Quelles informations l’entreprise doit-elle fournir pour que l’agent puisse traiter une prestation sur mesure ? Lire le [ticket de cadrage](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/1) et les [questions restantes](QUESTIONS.md) avant de poursuivre.

## Acquis

- Le [brief](brief.md) et les [décisions](DECISIONS.md) rassemblent la vision validée.
- [Le cahier initial](docs/cahier-des-charges-v0.1.md) décrit deux parcours fictifs et 18 scénarios. [La fiche prix](competences/objection-prix.md) ajoute huit cas spécifiques. Les tests de l’agent restent à exécuter.
- Le dossier GitHub est le point de reprise partagé. L’historique des modifications reste dans les commits, les tickets et les revues.

## Organisation de la conception

Le responsable produit et son assistant de conception poursuivent ensemble le cadrage. Les autres agents attendent le passage à la construction. Le tableau indique les sujets à couvrir, sans attribution de mission parallèle.

| Sujet | Fichiers réservés à la tâche | Résultat attendu |
|---|---|---|
| Cadrage avec le responsable produit | DECISIONS.md, QUESTIONS.md, ETAT.md, brief.md | Consigner les arbitrages et avancer d’une question à la fois. |
| Relecture technique | docs/revue-technique.md | Repérer les dépendances et choix techniques qui nécessitent une décision pour la démo. |
| Préparation des tests | tests/matrice.md | Relier les cas EVAL et P aux observations attendues, en distinguant les contrôles communs des cas propres à chaque parcours. |

Les tickets font foi pour les personnes ou sessions déjà mobilisées. Seul le responsable du cadrage ou de l’intégration met à jour cette page pour les changements d’étape.

## À venir

Documenter les deux parcours dans l’ordre choisi, compléter les règles métier, les outils, l’interface et les tests, puis valider l’analyse technique et le plan avant de lancer la construction. Aucun développement ni déploiement n’est lancé.
