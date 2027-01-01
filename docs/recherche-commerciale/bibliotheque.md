# Bibliothèque de recherche · 11 mécanismes à étudier avant de construire

**Priorités.** Les quatre fiches commerciales d’Anthropic fournissent une structure pour les compétences de Studio Horizon. Deux pièges d’intégration sont prioritaires pour les tests, le statut final d’un contrat et l’absence d’opposition. Lire le comportement précis avant de reprendre le nom d’une fonction.

Chaque lien fige la révision examinée. Les quatre premières références sont des instructions pour un assistant. Les sept suivantes sont du code. Aucune installation ni reproduction intégrale des projets. Les exemples et épreuves proposés sont propres à Odéolabs.

### 1 · Qualifier une demande

[sales/skills/lead-triage/SKILL.md](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/lead-triage/SKILL.md#L53-L82) · [Apache 2.0](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/LICENSE)

La fiche lead-triage sépare adéquation à la cible et intention d’achat. Les critères non applicables et les critères inconnus restent distincts.

**Application proposée.** Studio Horizon reçoit « site vitrine pour le 20 janvier ». Conserver l’échéance sans inventer le budget. À la boutique, ignorer la taille de l’entreprise du particulier.

**Point à vérifier.** Comparer sur 20 demandes avec et sans budget le nombre de questions déjà résolues et les rejets injustifiés.

### 2 · Attribuer un prospect

[sales/skills/route-lead/SKILL.md](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/route-lead/SKILL.md#L60-L92) · [Apache 2.0](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/LICENSE)

route-lead formalise une fiche de routage, la correction humaine et sa raison avant écriture.

**Application proposée.** Une demande sur mesure déjà suivie revient au chargé de compte. Si son droit est retiré, affecter à la file de secours.

**Point à vérifier.** Deux corrections identiques peuvent suggérer une règle. Ne jamais modifier seules les droits.

### 3 · Auditer un dossier

[sales/skills/deal-review/SKILL.md](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/deal-review/SKILL.md#L79-L85) · [Apache 2.0](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/LICENSE)

deal-review confronte le stade CRM aux preuves et relève l’absence de proposition.

**Application proposée.** Le CRM dit « gagné », mais le contrat v2 attend une signature. Présenter l’écart, bloquer la transmission.

**Point à vérifier.** Injecter un CRM en avance, vérifier zéro transmission. Ne reprendre aucune probabilité commerciale sans calibration.

### 4 · Préparer la signature

[sales/skills/close-plan/SKILL.md](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/sales/skills/close-plan/SKILL.md#L72-L80) · [Apache 2.0](https://github.com/anthropics/knowledge-work-plugins/blob/cda82fc853026cda5cfac488ea6d931cf5c89859/LICENSE)

close-plan remonte depuis la date souhaitée, affecte chaque étape et signale les délais incompatibles.

**Application proposée.** Cible vendredi, deux validations séquentielles de deux jours ouvrés demandées jeudi. Signaler le délai impossible, proposer une date à confirmer.

**Point à vérifier.** Conserver le responsable et la dépendance de chaque jalon. Une date proposée ne réserve aucune ressource.

### 5 · Convertir en opportunité

[crm/fcrm/doctype/crm_lead/crm_lead.py](https://github.com/frappe/crm/blob/72abb8f67129e10f704c046f6feea2f6b08b8ae7/crm/fcrm/doctype/crm_lead/crm_lead.py#L524-L540) · [AGPL v3](https://github.com/frappe/crm/blob/72abb8f67129e10f704c046f6feea2f6b08b8ae7/LICENSE)

Frappe CRM expose convert_to_deal avec contact et organisation existants et un paramètre if_converted par défaut à Fail.

**Application proposée.** Mémoriser le lien prospect → opportunité, renvoyer sa référence après une nouvelle notification.

**Point à vérifier.** La façade délègue à conversion.convert. Elle ne démontre pas à elle seule une garantie en concurrence. Tester deux requêtes simultanées.

### 6 · Refuser un devis périmé

[erpnext/selling/doctype/quotation/mapper.py](https://github.com/frappe/erpnext/blob/c3b7ded4207641e7eecba7d01aa02d2339099c58/erpnext/selling/doctype/quotation/mapper.py#L41-L63) · [GPL v3](https://github.com/frappe/erpnext/blob/c3b7ded4207641e7eecba7d01aa02d2339099c58/license.txt)

ERPNext vérifie les dates de validité et expose un réglage autorisant des offres échues.

**Application proposée.** Comparer date, expiration et version de l’offre avant la commande. Refuser tout contournement implicite par les paramètres du logiciel externe.

**Point à vérifier.** Essayer un devis valide hier mais expiré ce matin. Préparer une nouvelle version, recueillir les accords.

### 7 · Passer la main

[lib/integrations/bot_processor_service.rb](https://github.com/chatwoot/chatwoot/blob/1c3094e974253d0a6641fde7590c7e8cba33a036/lib/integrations/bot_processor_service.rb#L15-L59) · [MIT hors enterprise et tiers](https://github.com/chatwoot/chatwoot/blob/1c3094e974253d0a6641fde7590c7e8cba33a036/LICENSE)

Chatwoot vérifie pending et relaie une action handoff vers bot_handoff!.

**Application proposée.** Conserver le transfert, ajouter une vérification finale du propriétaire juste avant le message.

**Point à vérifier.** Intercaler la reprise humaine entre rédaction et envoi. Un contrôle au début seul laisse une fenêtre de course.

### 8 · Gérer les oppositions

[app/bundles/LeadBundle/Model/DoNotContact.php](https://github.com/mautic/mautic/blob/b633ac62c8a522a84ea84c583f2e0f4c1603ec7a/app/bundles/LeadBundle/Model/DoNotContact.php#L148-L166) · [GPL v3+](https://github.com/mautic/mautic/blob/b633ac62c8a522a84ea84c583f2e0f4c1603ec7a/LICENSE.txt)

Mautic interroge le registre de refus du canal. En absence de ligne, cette fonction renvoie un état contactable.

**Application proposée.** Pour Odéolabs exiger séparément une preuve positive de finalité et canal. Le silence du registre ne suffit pas.

**Point à vérifier.** Aucun refus enregistré, aucune preuve positive : zéro relance. Rejouer après opposition globale.

### 9 · Distinguer clôture et signature

[packages/lib/utils/document.ts](https://github.com/documenso/documenso/blob/1af80278910157ec04783552cfeafd2ce017fbad/packages/lib/utils/document.ts#L12-L18) · [AGPL v3](https://github.com/documenso/documenso/blob/1af80278910157ec04783552cfeafd2ce017fbad/LICENSE)

Chez Documenso, isDocumentCompleted accepte aussi REJECTED et CANCELLED. Le nom de la fonction est ambigu pour notre besoin.

**Application proposée.** Lire le statut exact, vérifier document, parties et version. Un contrat annulé avec acompte déclenche une revue, jamais une mission.

**Point à vérifier.** Tester séparément annulation, rejet, version caduque et signature complète. Priorité critique L3.

### 10 · Compresser un long échange

[agent/compaction/conversation_compression.py](https://github.com/NousResearch/hermes-agent/blob/27fe66287272dc033f38c55706c19fdc9517ae18/agent/compaction/conversation_compression.py#L1520-L1543) · [MIT avec notice OAuth](https://github.com/NousResearch/hermes-agent/blob/27fe66287272dc033f38c55706c19fdc9517ae18/LICENSE)

Hermes expose un garde de validation commit_fence et un contrôle de fraîcheur snapshot_is_current. La documentation interne décrit l’abandon d’une compression périmée.

**Application proposée.** Comparer la révision lue avant résumé à celle en base au moment de publier. Si une correction est arrivée, jeter ce résumé.

**Point à vérifier.** Rejouer une correction pendant le résumé. Garder exclusions, signatures et montants dans le registre structuré.

### 11 · Contrôler un outil

[src/agents/agent-tools.before-tool-call.policy.ts](https://github.com/openclaw/openclaw/blob/2ad95fac088a21c4274ddb2a7b5fb519f6209d7e/src/agents/agent-tools.before-tool-call.policy.ts#L87-L121) · [MIT](https://github.com/openclaw/openclaw/blob/2ad95fac088a21c4274ddb2a7b5fb519f6209d7e/LICENSE)

OpenClaw prépare un instantané conditionnel des paramètres et renvoie blocked:false en absence de politiques et de hooks dans cette fonction.

**Application proposée.** Définir un refus par défaut dans le serveur commercial. Un adaptateur facultatif ne détient jamais l’autorisation.

**Point à vérifier.** Retirer la politique et changer le bénéficiaire après approbation. Vérifier deux refus. Ce constat est local à la fonction.

## Périmètre de réutilisation

Concevoir d’abord des contrats et des tests propres au projet. Étudier l’API officielle du logiciel déjà utilisé par le client avant d’envisager son installation. Aucun besoin de déployer sept produits pour la démo. Les libellés de licence décrivent les fichiers du dépôt consulté. Avant toute incorporation, vérifier les exceptions par fichier, les notices, les conditions des services et les obligations applicables à la distribution ou au déploiement envisagé. Aucun code tiers copié dans les essais.
