# Registre des décisions produit

[État du projet](ETAT.md) · [Questions ouvertes](QUESTIONS.md)

## 29 décembre 2026 · Choix acquis en discussion avec le responsable produit

| Sujet | Choix du responsable produit | Conséquence pour la conception |
|---|---|---|
| Mission | Combiner proactivité et autonomie par objectifs | L’agent observe, planifie, agit dans ses limites, suit les résultats et propose des ajustements. Il pourra travailler sans attendre un message. |
| Pouvoir de décision | Autorisations configurables par entreprise et par compétence, validation humaine par défaut pour les actions sensibles | L’agent peut préparer une campagne ou une demande de remise et attendre une décision. Les droits précis restent à configurer. |
| Cycle commercial | Acquisition, conversion et fidélisation, y compris prospection | À terme, rechercher des prospects sur des sources autorisées, comprendre leurs besoins, les prioriser et préparer une approche. Distinguer préparation et autorisation d’envoi. |
| Marchés | B2B et B2C | Un même moteur doit s’adapter aux professionnels, aux particuliers et aux entreprises qui servent les deux. |
| Communication | Les quatre niveaux, progressivement | 1. Texte. 2. Documents, images, vidéos et vocaux. 3. Appels en temps réel. 4. Visioconférences. Préserver le contexte si l’identité est vérifiée. |
| Mémoire | Mémoire propre à chaque entreprise et amélioration collective supervisée par Odéolabs | Séparer les données des clients. Diffuser des méthodes généralisées, revues et testées. Aucun partage automatique des conversations ou des fichiers entre entreprises. |
| Entraînement | Simulations autonomes pendant les périodes d’inactivité | Prévoir des cas fictifs, un évaluateur distinct, un plafond de dépenses et une validation avant activation. Les règles précises restent ouvertes. |
| Architecture de l’agent | Hybride | Commencer avec un agent principal et des compétences modulaires. Ajouter des spécialistes en arrière-plan lorsqu’un gain mesurable le justifie. |
| Modèles | Sélection automatique de modèles, plusieurs fournisseurs possibles à terme | Prévoir un choix selon la tâche, la qualité, la confidentialité, le coût et la disponibilité. Le modèle initial et les fournisseurs restent à choisir. |
| Hébergement | Cloud pour la V1, hybride à terme | Les tâches cloud peuvent tourner indépendamment du PC. Un programme local facultatif pourra accéder aux ressources internes autorisées si elles sont disponibles. |
| Connexions | Installation initiale par Odéolabs, puis gestion autonome par l’entreprise | Prévoir la connexion, la révocation, les permissions et le suivi de l’état de chaque outil. |
| Extension des outils | Développement assisté et création autonome en environnement isolé | À terme, lire une documentation, proposer du code, tester un connecteur et soumettre les changements à l’équipe. Aucune mise en production automatique. |
| Expertise | Bibliothèque de connaissances commerciales | Exploiter des ressources autorisées, écrire des procédures adaptées et mesurer les résultats. La fiche 01 sur le prix fournit le premier exemple. |

**Historique au 29 décembre, complété en fin de registre.** La correction humaine, l’analyse des expériences, la formation continue et la recherche autonome ont été proposées comme moyens d’apprentissage. L’accord explicite portait sur les simulations et le principe d’amélioration supervisée. Les limites sont précisées dans le cahier V1.

## 31 décembre 2026 · [Cadrage produit #1](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/1)

### Q1 · Personnalité adaptative et personnalisable (C + D)

L’entreprise définit l’identité, les valeurs, le ton, le vocabulaire et les limites de comportement du commercial. L’agent adapte son langage, la longueur de sa réponse et son approche à l’interlocuteur, dans les limites fixées par la marque. La personnalisation du discours ne change ni les prix ni les permissions.

**Exemple pour la conception.** Si une marque impose le vouvoiement, l’agent le conserve même lorsque le client le tutoie. Il peut répondre en une phrase à une question de prix ou détailler un devis si le client le demande.

### Q2 · Ordre de conception des parcours

Le responsable produit a choisi de détailler d’abord le parcours B, une entreprise de services représentée par Studio Horizon. Le parcours A, la boutique Atelier Sable, suivra. Les deux exemples sont fictifs. La portée du premier scénario est précisée en Q3. [Validation dans le ticket de cadrage](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/1#issuecomment-8239176486).

### Q3 · Services, accompagnement jusqu’au suivi après-vente (C)

Le [choix C](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/1#issuecomment-8239229430) inclut la qualification du besoin, du budget et du délai, le rendez-vous si utile, l’analyse du projet, la proposition, le devis et la négociation. L’agent accompagne ensuite les parties jusqu’à la signature du contrat, suit le paiement, transmet le dossier aux équipes opérationnelles et assure le suivi après-vente.

L’entreprise configure les permissions par action. Les engagements sensibles restent soumis à validation humaine. L’accompagnement de la signature ne confère pas à l’agent le droit de signer à la place du client ou de l’entreprise. La portée du parcours est validée. Les contrôles sont précisés dans la [matrice de validation](tests/matrice.md). Aucune opération réelle n’est lancée.

### Organisation du travail

Le responsable produit et son assistant de conception ont défini ensemble le produit, d’abord point par point puis en une passe pour les dernières recommandations. Les autres agents interviendront à la construction, une fois la conception terminée et le passage au développement validé. Le choix du premier parcours sert à ordonner la conception.

## 31 décembre 2026 · [Clôture groupée du cadrage](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/issues/1#issuecomment-8239332260)

Le responsable produit a validé ensemble les recommandations déjà présentées et demandé de terminer le cadrage sans nouvelles consultations successives. Les précisions apportées pour rendre le projet exécutable sont des valeurs de référence révisables. La validation des orientations ne constitue ni une habilitation à engager une dépense ni un lancement du développement.

| Point | Décision et application |
|---|---|
| Q4 · Intégration | Retenir les quatre voies A, B, C et D. Entretien intelligent, documents, exploration autorisée des outils et observation limitée. Présenter les sources et écarts au dirigeant pour correction et validation. |
| Q5 · Autonomie | Définir les pouvoirs par compétence et par entreprise. Préparer les actions sensibles puis attendre une décision humaine explicite. Appliquer la [matrice d’autonomie](docs/cahier-des-charges-v1.md). |
| Q6 · Reprise humaine | Suspendre les réponses de l’agent dès la prise en charge. Transmettre résumé et historique utile, attendre une restitution explicite. |
| Q7 · Relances | Limiter par motif, canal, accord, horaire et état du dossier. Recontrôler à l’exécution et annuler les tâches devenues inutiles. |
| Q8 · Démonstration | Simulateur de messagerie web et vue de supervision sur données fictives. WhatsApp officiel et les autres connexions réelles relèvent d’un pilote distinct. |
| Q9 · Collaboration | Conserver ce dépôt comme référence documentaire publique, coordonner par tickets et PR. Choix de conception pour la suite, isoler le code propriétaire dans un espace privé au moment de la construction. Aucun dépôt technique supplémentaire créé ici. |

La mémoire, les corrections, l’analyse des expériences, la formation continue et la recherche autorisée alimentent des propositions contrôlées. Les résultats des simulations sont évalués indépendamment. Aucune réécriture autonome des règles, aucun mélange de données entre entreprises.

**Portée des choix.** Les horaires, échéanciers et prix fictifs, les fournisseurs pressentis, les limites d’essais, la répartition des lots et la taille du jeu de recette sont des choix de conception. Les réglages de chaque pilote se renseignent à partir de faits réels dans un espace autorisé.

## Ajouter une décision

Pour chaque nouveau choix, ajouter la date, la question concernée, le choix explicite, son effet sur le produit et le lien vers le ticket ou la PR. Indiquer si la décision remplace un choix antérieur. Conserver la trace de l’ancien choix. Conserver les paramètres propres au pilote dans son espace autorisé, hors de ce dépôt public.
