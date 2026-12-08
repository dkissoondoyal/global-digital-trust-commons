# GDTC Email Guardian — Guide d'utilisation
**Version 0.3.0 | Français | 8 décembre 2026 | Édition de pré-lancement**

Global Digital Trust Commons • IGF Mauritius

La sécurité numérique pour tous.

## 1. Présentation
Email Guardian est un module complémentaire de Gmail destiné à aider les utilisateurs à repérer les risques potentiels liés aux courriels et aux données personnelles. Il fournit des observations et des conseils pratiques, sans déterminer si un message est sûr ou malveillant. L'absence d'avertissement ne signifie pas l'absence de risque.

## 2. Prise en main
La distribution publique sur Marketplace est en attente d'approbation. En attendant sa confirmation, utilisez uniquement un compte de test autorisé et des messages fictifs. Vous avez besoin de Gmail, d'une installation autorisée et d'une connexion Internet. Si le module est indisponible, contactez l'assistance ; ne contournez pas les avertissements de Google et n'installez pas de copies non officielles. Consultez la politique de confidentialité et les conditions d'utilisation avant d'accorder des accès. En cas de demande d'autorisation inattendue, arrêtez-vous et demandez des précisions.

## 3. Analyser un message
1. Ouvrez Gmail et sélectionnez un courriel de test fictif.
2. Ouvrez GDTC Email Guardian dans le panneau latéral de Gmail.
3. Sélectionnez le français.
4. Lancez l'analyse du message.
5. Consultez le résumé, les observations et les actions recommandées. Faites défiler le panneau pour lire tous les résultats.
6. Vérifiez toute demande sensible par un moyen indépendant avant d'agir. Répétez si nécessaire avec un autre message fictif.

Schéma du fonctionnement (et non capture d'écran) :
```
Ouvrir le courriel → Ouvrir Guardian → Choisir la langue
                           ↓
                    Analyser le message
                           ↓
              Lire les observations et conseils
                           ↓
                 Vérifier avant d'agir
```

## 4. Comprendre les résultats
| Résultat | Signification | Action conseillée |
| --- | --- | --- |
| Avertissement | Indicateur de risque potentiel | Vérifier avant d'agir |
| Conseil de protection des données | Demande pouvant concerner des informations sensibles | Limiter la divulgation et vérifier sa nécessité |
| Information | Élément de contexte | Lire avec les autres éléments disponibles |
| Résultat d'authentification positif rapporté | Résultat positif non vérifié indépendamment | Ne pas présumer que l'expéditeur ou le contenu est fiable |
| Résultat d'authentification inconnu | Éléments indisponibles ou non concluants | Ne pas assimiler à une réussite ou à un échec |

SPF concerne les infrastructures d'envoi autorisées ; DKIM concerne la signature cryptographique du message par un domaine ; DMARC concerne l'alignement avec le domaine visible de l'expéditeur et la politique du domaine. Même une authentification réellement réussie ne garantit pas l'innocuité du message. Les compteurs représentent des observations, et non des probabilités ou des scores de risque.

## 5. Exercices pratiques
**A — Paiement urgent :** Un message fictif demande au trésorier d'une ONG de transférer immédiatement de l'argent. L'urgence peut être signalée. Ne payez pas sur la seule foi du courriel ; confirmez par un numéro connu et respectez les procédures internes de validation.

**B — Documents sensibles :** Un message fictif demande un passeport et des coordonnées bancaires. Des conseils de protection des données peuvent apparaître. Vérifiez le destinataire, la finalité et la nécessité. Ne transmettez que les données nécessaires par un canal sécurisé approuvé.

**C — Aucun avertissement :** Un message fictif de réunion ordinaire peut ne déclencher aucun avertissement. Maintenez les vérifications habituelles ; l'outil peut manquer des risques ou signaler des messages légitimes.

Ces exemples illustrent les bons réflexes et ne garantissent pas la détection.

## 6. Confidentialité et utilisation responsable
Pendant les tests contrôlés, utilisez uniquement des informations fictives. N'insérez jamais de mots de passe, de codes de vérification ni de dossiers réels de bénéficiaires dans les exemples ou rapports d'assistance. L'interface indique que le contenu des messages n'est pas envoyé à une IA externe ni aux serveurs de GDTC ; la vérification indépendante du code et des flux de données reste à effectuer. L'infrastructure de Google intervient dans le fonctionnement du module. Celui-ci ne remplace ni un antivirus, ni les procédures de sécurité de votre organisation, ni une intervention professionnelle en cas d'incident. N'ouvrez pas de liens ou pièces jointes suspects pour les tester.

## 7. Résolution des problèmes
| Problème | Action conseillée |
| --- | --- |
| Module invisible | Vérifier le compte et l'installation autorisés ; contacter l'assistance |
| Analyse indisponible | Vérifier qu'un message est ouvert et la connexion active ; rouvrir le panneau et réessayer une fois |
| Avertissement d'autorisation | Arrêter et demander des précisions ; ne jamais le contourner |
| Authentification inconnue | Considérer le résultat comme non concluant, pas nécessairement comme une panne |
| Langue ou résultat inattendu | Noter la version, la langue et les étapes de reproduction fictives |

Si le problème persiste, interrompez le test et contactez l'assistance. N'accordez pas d'autorisations supplémentaires pour le seul dépannage.

## 8. Signaler un problème ou un incident présumé
Contactez dave@igf-mu.org en privé. Précisez la version, la langue, le navigateur, l'exemple fictif, les étapes, le résultat attendu et le résultat observé. Masquez les informations personnelles sur les captures. Ne transmettez ni contenu réel de courriel, ni jetons, ni identifiants. Signalez les vulnérabilités présumées en privé plutôt que dans les tickets publics. En cas de fraude ou de compromission réelle présumée, contactez le service de sécurité de votre organisation et, si nécessaire, votre banque par des canaux connus.

## 9. Gérer les accès
Consultez ou révoquez les accès sur https://myaccount.google.com/connections. Si votre compte est géré par une organisation, contactez son administrateur pour la désinstallation ou les restrictions d'accès.

## 10. Ressources officielles
- https://igf-mu.org/gdtc-email-guardian/
- https://igf-mu.org/gdtc-email-guardian-privacy/
- https://igf-mu.org/gdtc-email-guardian-terms/

**Note de publication :** La vérification de l'identité visuelle par Google et la soumission à Marketplace sont rapportées par le responsable du projet. L'approbation Marketplace et la vérification exacte des autorisations ne sont pas confirmées. Ce guide est une version de pré-lancement ; les captures et les libellés exacts doivent être vérifiés sur le déploiement soumis.
