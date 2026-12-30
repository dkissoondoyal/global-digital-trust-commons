# GDTC GH04.3 — Human accessibility review / Revue humaine de l’accessibilité
**QA only / QA uniquement — 30 December 2026 / 30 décembre 2026**
Candidate source: GH04.2 PR #5, commit `28c597969e6d9645cd33db05ede83c6ad77ed217`. No application modifications in GH04.3. All observations are initially NOT_RUN. No public release, publication or real scan is authorized.

## English — Reviewer instructions

### 1. Preparation (Mac first)
Extract the offline QA ZIP into a new folder. In Terminal change into that folder and run `shasum -a 256 -c SHA256SUMS` (the manifest is inside the extracted folder). Stop if a file fails. Double-clicking HTML may use a previewer; instead open `prototype/remediation/index.html` in Safari or Firefox via File > Open File. The second page is `prototype/remediation/integrated.html`. Use a normal browser, not a GitHub source display or file preview. A `file:` URL is expected. No installation, admin privileges, terminal server, real headers, account, or credentials are required. Reference links are optional and may open public websites; do not click them during offline tests. No security settings should be weakened.

### 2. Mac keyboard and screen reader
- Enable VoiceOver only for this test if you are comfortable using it; Cmd+F5 toggles it, or use System Settings > Accessibility > VoiceOver. Restore the original setting after the test. Apple's [VoiceOver commands](https://support.apple.com/guide/voiceover/general-commands-cpvokys01/mac) explains VO modifier choices.
- Without VoiceOver, Tab and Shift+Tab through each page. Check focus is visible, forward/reverse order meaningful, controls reachable, Enter/Space work, and no focus trap. If the browser skips links by default, note the keyboard navigation setting rather than treating it as app failure. Do not change unrelated OS settings.
- With VoiceOver, navigate headings, regions and controls using VO navigation. Listen for descriptive labels, button/option roles, selected options, and one understandable status announcement when a new result appears. Verify that results can be read afterwards without a forced focus jump. Do not infer speech from DOM or screenshots. In EN and FR, listen for correct language; if the installed voice cannot pronounce a language, record BLOCKED rather than FAIL for that speech check.

### 3. Knowledge page
- Select each of HSTS, DMARC and administrator MFA; activate Show guidance. Each shows one observation, status, evidence source, explanation, three recommended actions, verification and reference link(s). DMARC has three links. All remain explicitly fictional; no changes or assessments of a real organisation.
- Switch to Français and repeat. Selected topic should persist after the language switch. Language, labels, guidance and status should change together.
- At actual 200% page zoom, check all controls and text remain available and operable. Repeat text-only enlargement to 200% where available, recording actual setting or BLOCKED. At 100% in a narrow window, check no sideways scrolling. Restore zoom. Print preview only: verify the visible guidance is legible and not clipped; cancel without printing.

### 4. Evidence page
- At first load, no result cards. Load fictional report; exactly three observations and fictional provenance.
- Import **examples/gh043/valid-synthetic.json** (three header findings). Three cards, clear user-supplied/unverified provenance even though the source label contains synthetic. Switch languages; counts and labels remain correct.
- Import `invalid-schema.json`, then `oversized.json`: no result cards and understandable error for each, with no raw exception. Reload fictional sample to confirm recovery.
- Import `empty-synthetic.json`: zero observations, explicit count, no cards. Import `long-source-synthetic.json`: three cards with a long, wrapped source label; at 200% and narrow width no text clipping, no horizontal overflow at normal narrow width.
- Repeat core workflows in French. Screen reader should announce the new status/error, without reading all cards unsolicited. Zoom/print check in both languages. Clear the session by closing the test tabs; no real report was used.

### 5. Physical phone/tablet
If available, copy the extracted folder locally to an iPhone/iPad and an Android phone/tablet. Open HTML in actual Safari/Chrome only if the browser supports opening local HTML and executing its JavaScript. If the OS opens a file preview instead or scripts are unavailable, mark BLOCKED; do not enable risky settings, use a public URL, or set up a server. On each available device, test portrait and landscape, tap controls, switch EN/FR, select topics, use the built-in sample, attempt the synthetic local import, check text enlargement and horizontal scrolling. With VoiceOver/TalkBack only if comfortable, confirm meaningful speech and activation. Restore prior settings. Record each specific device/browser/version separately; one device cannot qualify another.

### 6. Results
Use the CSV template, duplicate a row for each browser/device/language where relevant, record date, OS/browser/version, assistive technology, test ID, observed outcome and result. PASS = observed meets expectation; FAIL = observed deviation; BLOCKED = platform feature or environment unavailable; NOT_RUN = not attempted. Describe failures and steps, never include credentials, file paths with names, screenshots with unrelated personal data, report values from real sites, tokens or logs with sensitive context. Share the completed CSV or just the row IDs and results with the project maintainer; no automatic upload. A human pass does not establish WCAG compliance.

## Français — Instructions de revue

### 1. Préparation (Mac en premier)
Décompresser le ZIP QA dans un nouveau dossier. Dans Terminal, ouvrir ce dossier puis lancer `shasum -a 256 -c SHA256SUMS`. Arrêter si un fichier ne correspond pas. Ouvrir `prototype/remediation/index.html` et `prototype/remediation/integrated.html` dans Safari ou Firefox via Fichier > Ouvrir un fichier, et non dans un aperçu ou dans la vue du code GitHub. Une adresse `file:` est attendue. Aucune installation, aucun privilège administrateur, serveur, compte, identifiant ou en-tête réel n’est requis. Ne pas suivre les liens de référence durant les tests hors ligne; ne pas affaiblir les réglages de sécurité.

### 2. Clavier et lecteur d’écran
- Si vous êtes à l’aise avec VoiceOver, activer temporairement la fonction avec Cmd+F5 ou Réglages Système > Accessibilité > VoiceOver. Restaurer l’état précédent après le test. Les [commandes VoiceOver](https://support.apple.com/guide/voiceover/general-commands-cpvokys01/mac) précisent les touches de modification.
- Sans VoiceOver, parcourir les contrôles avec Tab et Maj+Tab. Vérifier la visibilité du focus, l’ordre logique, l’accès aux contrôles et aux liens, l’activation par Entrée/Espace et l’absence de piège clavier. Si le navigateur saute des liens par défaut, noter son réglage sans conclure à un défaut du prototype.
- Avec VoiceOver, parcourir titres, régions et contrôles. Écouter les libellés, rôles, options sélectionnées et l’annonce compréhensible lors d’un nouveau résultat. Les résultats doivent ensuite rester accessibles sans déplacement forcé du focus. Ne pas déduire la qualité de la parole à partir du DOM ou d’une capture. Tester les deux langues; si une voix manque, indiquer BLOCKED pour cette vérification.

### 3. Page de conseils
- Sélectionner HSTS, DMARC et MFA administrateur, puis afficher les conseils. Une observation, le statut, la provenance, l’explication, trois actions, la vérification et les références doivent apparaître (trois liens pour DMARC). Tout demeure fictif.
- Passer en anglais puis revenir en français; le sujet sélectionné doit rester stable. Les textes, le statut et la langue du document doivent correspondre.
- À un zoom réel de 200 %, vérifier que tout reste lisible et utilisable. Répéter à 200 % avec le redimensionnement du texte seul si disponible, sinon noter BLOCKED. À 100 % dans une fenêtre étroite, vérifier l’absence de défilement horizontal. Rétablir le zoom. Vérifier l’aperçu avant impression, puis annuler.

### 4. Page de preuves
- Au démarrage, aucune carte. Charger le rapport fictif: trois observations et provenance fictive.
- Importer `examples/gh043/valid-synthetic.json`: trois cartes, provenance fournie/non vérifiée indépendamment même si le libellé indique une source synthétique. Changer de langue: compte et libellés cohérents.
- Importer `invalid-schema.json` puis `oversized.json`: aucune carte, erreur compréhensible, sans exception brute; recharger le rapport fictif.
- Importer `empty-synthetic.json`: zéro observation explicitement indiqué. Avec `long-source-synthetic.json`, trois cartes et libellé long renvoyé à la ligne; vérifier la lisibilité à 200 % et dans une fenêtre étroite.
- Répéter les parcours essentiels en anglais. Vérifier l’annonce du statut/erreur sans lecture automatique de toutes les cartes. Zoom et aperçu impression dans les deux langues. Fermer les onglets de test pour clore la session; aucune donnée réelle utilisée.

### 5. Téléphone/tablette physique
Copier localement le dossier sur iPhone/iPad et Android si disponibles. Utiliser Safari/Chrome réel si le navigateur prend en charge les fichiers HTML locaux et JavaScript. Si seul un aperçu s’ouvre, ou si les scripts sont indisponibles, noter BLOCKED; ne pas modifier les protections, publier ni lancer un serveur. Tester portrait/paysage, toucher, changement de langue, sujets, rapport fictif, import local, agrandissement du texte et défilement. Utiliser VoiceOver/TalkBack seulement si à l’aise, puis rétablir les réglages. Noter séparément les modèles et versions de navigateur; un appareil ne qualifie pas les autres.

### 6. Résultats
Utiliser le CSV; dupliquer les lignes selon l’appareil, navigateur et langue, noter date, OS, navigateur/version, technologie d’assistance, ID, observation et résultat. PASS = conforme observé; FAIL = écart observé; BLOCKED = indisponibilité; NOT_RUN = non effectué. Décrire les écarts sans données personnelles, identifiants, jetons, chemins privés ni rapports réels. Transmettre manuellement le CSV au responsable du projet. Aucune transmission automatique; ce contrôle ne certifie pas la conformité WCAG.

## Sources / Références
- W3C WAI: [Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/), [Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).
- Apple: [VoiceOver on/off](https://support.apple.com/en-lamr/guide/voiceover/vo2682/mac), [commands](https://support.apple.com/guide/voiceover/general-commands-cpvokys01/mac).
- Google: [TalkBack in Chrome](https://support.google.com/accessibility/android/answer/2633135).
