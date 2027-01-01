# 01 · Audit contradictoire du cadrage

Base [1c8a3ae](https://github.com/emfreya0706-star/Odeolabs-Agent-Commercial/tree/1c8a3ae6b1fd2e029c532839132a3b732aeb2a89). Lire ensemble le [registre](../../DECISIONS.md), le [cahier](../cahier-des-charges-v1.md), les [compétences](../../competences/referentiel.md) et les [46 observations](../../tests/matrice.md). Un choix décrit possède une règle écrite. Incomplet signifie qu’il manque une règle ou une épreuve. Implémenté désigne ici une fonction locale. Démontré exige une assertion exécutée sur la portée indiquée. Aucun composant produit n’est certifié.

|Décision et état initial|Risque si on simplifie|Épreuve et résultat exigé|Conséquence|
|---|---|---|---|
|Q1 ton, décrit|Le style change un prix|INT-04, même montant en réponse courte et détaillée avec vouvoiement|Séparer rendu et calcul, L2|
|Q2 services puis boutique, décrit|Coder une exception par marque|SRV-03 puis BOU-01, deux configurations et aucun croisement OPS-04|Deux identités dès L0|
|Q3 découverte, incomplet|Budget manquant assimilé à un refus|X1 site sans budget, conserver besoin et demander uniquement la date inconnue|Faits optionnels L0|
|Q3 agenda et offre, décrit|Accepter automatiquement un autre créneau ou un ancien prix|EVAL-04 et 14, nouvel accord pour chaque changement|Révision monotone et horloge L0|
|Q3 contrat et paiement, décrit|Un accord oral déclenche une mission|SRV-01 à 05, deux signatures courantes, crédit unique, solde exigible à livraison|Séparer les états dès les migrations|
|Q3 après-vente, incomplet|Confondre livraison et satisfaction|SRV-06 et X2 livraison sans consentement, zéro enquête, litige attribué|Prévoir finalité distincte L1|
|Q4 quatre voies, décrit|Une remise observée devient la règle|INT-01 à 03, conflit bloqué, lecture bornée et profil approuvé|Versionner source, date et autorité|
|Q5 autonomie, décrit|Approbation réutilisée après retrait|EVAL-03/17, OPS-06 et X3 cible changée, aucun effet|Revalider l’action exacte L1|
|Q6 transfert, décrit|Deux auteurs en parallèle|EVAL-08, OPS-02, P08, une file et brouillon caduc|Verrou et génération de conversation L0|
|Q7 suivi, partiellement spécifié|Doublon après panne ou report|OPS-01/05, EVAL-07/16, X4 samedi reporté au lundi, H−24 passé ignoré|Horloge injectée et unicité L0|
|Q8 simulateur, décrit|Confusion avec un canal actif|OPS-07 et X5 bandeau visible, aucun trafic commercial, supervision des sept écrans du §6|Interdire la sortie réseau commerciale L0, revue mobile L5|
|Q9 collaboration, décrit|Diffusion d’une donnée réelle|X6 vérifier le diff public et la base de PR, aucune donnée client|Revue avant chaque publication|

## Écarts et arbitrages proposés

- La clôture du cadrage ne donne aucune preuve d’exécution. Le plan annonce une architecture compatible SDK, donc une interface suffit avant le choix du fournisseur. L’ordre agence puis boutique et la relance unique de devis à J+2 du §5 prévalent pour la simulation. Une autre cadence serait une variante à évaluer.
- Le référentiel mentionne une qualification, la matrice ne vérifie pas explicitement un besoin sans budget. Ajouter X1. La politique de report ne tranche pas la minute de 17 h. Proposer [09 h,17 h[ à Abidjan et tester vendredi 17 h. Conserver un refus jusqu’à nouvelle preuve distincte. Ne jamais réveiller une ancienne tâche.
- La transmission est unique par version technique. Une correction après démarrage ne doit pas créer une seconde mission. Distinguer identité stable de mission et avenant versionné. X7 rejouer un avenant et compter une création et une modification. À arbitrer avant L3.
- Un arrêt reçu après acceptation distante ne peut annuler le passé. X8 journaliser l’ordre des événements et bloquer toute nouvelle sortie. Distinguer heure de réception et heure de traitement.
- Hors démo, X9 deux prospects de même nom sur canaux distincts restent séparés (EVAL-18), X10 une source publique seule produit zéro contact, X11 une compétence interentreprises ne contient aucun tarif privé, X12 une pièce vocale incertaine exige confirmation avant action. Prospection, multimédia, connecteurs générés, routage multi-fournisseur et hébergement hybride restent des hypothèses d’extension. Valider chaque connecteur isolément avec révocation, coûts et coupure réseau avant de l’autoriser. Pour la stratégie, comparer à volume et période comparables les dossiers éligibles, les conversions vérifiées et les oppositions, sans déduire une causalité de deux taux bruts.

Les cas X sont des ajouts proposés. La [couverture](couverture.md) indique ce qui a réellement été exercé.
