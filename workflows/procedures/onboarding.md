# Procédure d'onboarding — CSRDReport

## Objectif
Guider un nouvel utilisateur de l'inscription à la génération de son premier rapport CSRD.

## Étapes d'onboarding

### Étape 1 — Inscription (< 2 minutes)
1. L'utilisateur accède à csrdreport.fr
2. Clique sur "Commencer gratuitement"
3. Se connecte via Google OAuth
4. Compte créé automatiquement → redirection vers /dashboard

**Point de friction possible** : Hésitation sur la connexion Google
**Solution** : Rassurer sur la sécurité + mention RGPD visible

### Étape 2 — Profil entreprise (10-15 minutes)
1. Afficher prompt "Complétez votre profil d'entreprise"
2. Formulaire guidé :
   - Raison sociale + forme juridique
   - Code NACE + secteur d'activité
   - Taille (CA, effectif)
   - Pays et périmètre de reporting
   - Responsable CSRD interne
3. Sauvegarder → profil disponible pour tous les rapports

**But** : Personnaliser la génération IA avec le contexte réel

### Étape 3 — Création du premier rapport (5 minutes)
1. Cliquer "Nouveau rapport" depuis le dashboard
2. Saisir :
   - Titre du rapport
   - Exercice fiscal (ex: 2024)
3. L'app crée automatiquement toutes les sections ESRS prépopulées
4. Redirection vers l'éditeur de rapport

### Étape 4 — Import des données ESG (30-60 minutes)
1. Pour chaque section, remplir les indicateurs clés :
   - E1 : Émissions GHG Scope 1, 2, 3
   - S1 : Effectif, accidents, formation
   - G1 : Composition CA, politiques anti-corruption
2. Upload possible de fichiers CSV ou Excel
3. L'IA identifie les lacunes et suggère les sources de données

### Étape 5 — Génération IA (< 5 minutes par section)
1. Pour chaque section, cliquer "Générer avec l'IA"
2. L'IA rédige le contenu en streaming (visible en temps réel)
3. L'utilisateur peut :
   - Accepter le contenu généré
   - Le modifier manuellement
   - Demander une régénération avec plus de contexte

**Disponible sur** : Plan Pro et Enterprise uniquement

### Étape 6 — Révision et validation (variable)
1. Relire chaque section avec le statut "AI_generated"
2. Faire valider par les parties prenantes internes
3. Marquer comme "Approved" section par section
4. Rapport marqué "Completed" quand toutes sections validées

### Étape 7 — Export et publication
1. Cliquer "Exporter le rapport"
2. Choisir format : PDF ou Word
3. Options de personnalisation : logo, couleurs de charte
4. Télécharger et transmettre aux CAC ou publier

## KPIs d'onboarding à surveiller

| Étape | Taux cible | Mesure |
|-------|-----------|--------|
| Inscription → Profil complété | > 70% | J+1 |
| Profil → Premier rapport créé | > 60% | J+3 |
| Rapport créé → 1ère section générée | > 50% | J+7 |
| Rapport complété à 80%+ | > 30% | J+30 |
| Free → Pro conversion | > 10% | J+30 |

## Emails de nurturing

### J+1 — Si profil non complété
Sujet : "Votre rapport CSRD attend vos informations d'entreprise"
Contenu : Rappel de l'importance du profil + guide 3 étapes

### J+3 — Si pas de rapport créé
Sujet : "Comment les ETI françaises abordent-elles la CSRD ?"
Contenu : Cas client + CTA vers création rapport

### J+7 — Activation IA
Sujet : "Avez-vous testé la génération IA de votre section E1 ?"
Contenu : Tutorial vidéo 2 minutes + CTA

### J+14 — Conversion Pro
Sujet : "Débloquez toutes les sections ESRS pour votre rapport complet"
Contenu : Comparatif Free vs Pro + offre -20% premier mois
