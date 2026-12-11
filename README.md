# Mon École 3A V3 — Android hors ligne

Projet Capacitor Android pour consultation de sept guides CRIPEN et photographie d'exercices.

## Fonctions actuelles
- Lecteur PDF.js hors ligne, navigation page par page (lorsque les guides sont présents).
- Appareil photo Android via Capacitor Camera.
- Reconnaissance OCR du texte latin via ML Kit embarqué.
- Correcteur local **arithmétique simple** (+, -, ×, ÷), sans modèle IA génératif.

## Ajouter les sept PDF CRIPEN (facultatif pour l'APK de test)
Pour inclure les guides dans l'application, déposer ces fichiers dans `www/guides/` :

- `francais.pdf`
- `mathematiques.pdf`
- `arabe.pdf`
- `anglais.pdf`
- `sciences.pdf`
- `emci.pdf`
- `histoire_geographie.pdf`

Les fichiers PDF ne sont pas présents dans la branche GitHub vérifiée. Une compilation de test peut néanmoins être lancée sans eux : le lecteur affichera un message indiquant que les guides ne sont pas inclus, tandis que les modules de lecture intégrés resteront accessibles. Pour produire une version complète avec les guides hors ligne, ajouter les sept PDF puis lancer le workflow avec l'option `include_guides` activée. Vérifier les droits de redistribution avant de publier ces documents.

## APK
Sur GitHub : **Actions → Android APK hors ligne → Run workflow**. Pour un APK de test sans guides, laisser `include_guides` désactivé. Pour un APK complet avec les guides, activer cette option après avoir ajouté les sept PDF. Récupérer `Mon_Ecole_3A_V3_Android_APK` dans les artifacts après réussite.

## Limites
La correction automatique de toutes les matières, des schémas et de l'écriture arabe nécessite encore un véritable modèle multimodal local, absent de cette V3. Les fichiers PDF d'origine doivent également être testés sur Android, car certains semblent mal formés.

Le dépôt devrait rester privé tant que les droits de redistribution des guides n'ont pas été clarifiés.


## Professeur numérique (PDF et photos)

Le mode **Mon professeur numérique** accepte un PDF ou une photo depuis Android :
- PDF : extraction du texte avec PDF.js (jusqu'aux 30 premières pages, 30 000 caractères).
- Photo : OCR local ML Kit sur Android ; relire et corriger le texte reconnu avant la séance.
- Le professeur explique pas à pas, pose une question à la fois et corrige les réponses.
- La séance est envoyée à un endpoint serveur compatible avec l'API OpenAI Chat Completions. La clé IA n'est jamais enregistrée dans l'application.

### Configuration du serveur IA

Déployer ce dépôt sur Vercel, puis définir ces variables dans **Settings → Environment Variables** :

- `TEACHER_API_KEY` : clé API du fournisseur compatible OpenAI.
- `TEACHER_MODEL` : identifiant exact du modèle autorisé par le fournisseur.
- `TEACHER_API_BASE_URL` : URL de base du fournisseur (facultatif ; défaut `https://api.openai.com/v1`).

Après redéploiement, la version web renseigne automatiquement `/api/teacher`. Dans l'APK, saisir l'URL HTTPS complète du serveur Vercel dans le champ **Adresse du serveur professeur**. Ne jamais mettre une clé API dans l'APK.

### Limites à connaître

L'OCR actuel vise principalement le texte latin ; l'arabe manuscrit, les schémas et les tableaux complexes peuvent nécessiter une transcription ou une vérification manuelle. Le PDF doit contenir du texte extractible : un PDF constitué uniquement de pages scannées devra être converti en images et reconnu par OCR dans une évolution ultérieure. Les PDF des guides CRIPEN restent facultatifs pour ce mode : l'élève peut importer son propre document.

## Générateur IA de fiches de lecture

Dans le module **Créer une fiche de lecture avec l'IA** :
- l'élève ou l'adulte peut photographier une page ou choisir une image sur Android ; le plugin ML Kit local extrait le texte ;
- le texte peut aussi être collé directement, y compris depuis un document numérique ;
- l'adulte corrige le texte reconnu, indique la semaine et le titre, puis lance la génération IA ;
- le serveur propose les mots difficiles, les syllabes, des phrases, des questions de compréhension et un programme sur cinq jours ;
- la fiche doit être relue et validée par un adulte avant impression PDF.

La génération utilise la route `/api/reading-worksheet` et les mêmes variables serveur que le professeur numérique : `TEACHER_API_KEY`, `TEACHER_MODEL` et, facultativement, `TEACHER_API_BASE_URL`. Aucune clé secrète n'est stockée dans l'APK. Le mode photo OCR dépend du plugin Android ML Kit ; dans un navigateur web sans plugin natif, collez le texte reconnu.

**Limites pédagogiques :** l'OCR peut confondre des lettres ; le choix des mots et le découpage en syllabes proposés par l'IA peuvent comporter des erreurs. L'adulte doit vérifier le texte, les mots et les syllabes. La génération IA nécessite une connexion au serveur configuré ; la reconnaissance OCR Android reste locale.


## Parcours syllabique progressif

Le module **Mon parcours de lecture syllabique** complète le parcours débutant existant. Il propose huit étapes originales : voyelles, consonnes simples, fusion syllabique, sons complexes (ou, ch) et le son [ɛ̃] écrit in/ain/ein, mots, phrases, petite histoire et compréhension.

- Écoute des lettres, syllabes, mots et histoires avec la synthèse vocale disponible sur l'appareil.
- Exercices de compréhension avec retour immédiat.
- Progression enregistrée localement sur l'appareil (localStorage).
- Séances courtes recommandées : 10 à 15 minutes, accompagnées par un adulte.
- Contenus originaux inspirés des principes pédagogiques syllabiques ; aucun texte ou page de méthode commerciale n'est reproduit.
- Le parcours complète le manuel CRIPEN et ne le remplace pas. L'ordre des sons doit être rapproché de la progression réellement suivie en classe, notamment des textes et sons travaillés dans *La Caravane de français – 2ème année* (CRIPEN).


## Parcours Français CRIPEN — 2ème année

Un module complémentaire est disponible dans `www/reading-cripen-2e.js` et intégré à `www/index.html`.

- Progression de 30 semaines réparties sur les 4 modules du manuel `La Caravane de Français — 2ème année` (CRIPEN, édition 2020).
- Correspondance des sons et actes de langage avec le sommaire du manuel : graphies complexes, sons, expression orale et situations de communication.
- Organisation hebdomadaire du dimanche au jeudi : écoute/reconnaissance, syllabes et mots, lecture/compréhension, expression et écriture, dictée/révision.
- Textes, phrases et questions de compréhension rédigés spécialement pour l’application ; aucun texte du manuel ou du livret n’est reproduit.
- Progression terminée enregistrée localement sur l’appareil.

Références pédagogiques de conception : manuel CRIPEN 2ème année, édition 2020, et Livret d’activités Français 2ème année, édition 2021. Ce module est un complément d’entraînement et doit être utilisé en cohérence avec la progression de la classe.

**À vérifier avant diffusion :** revue pédagogique des formulations et exercices, tests dans le navigateur et sur APK Android, puis vérification de l’audio et de la sauvegarde locale.


## Atelier interactif de lecture — inspirations Speechi Connect

Le module `www/reading-speechi.js` ajoute un atelier de jeux originaux inspirés des familles d'activités présentées dans l'article Speechi Connect : GraphoGame, Graphonémo, Domino des mots et 1000 mots. Il est intégré à `www/index.html` et utilise `www/reading-speechi.css`.

Activités disponibles :
- **Association son/graphie** : reconnaître la graphie correspondant au son étudié.
- **Repérage phonologique** : écouter des mots et indiquer si le son est présent.
- **Domino de syllabes** : assembler des syllabes pour construire un mot.
- **Lecture de mots** : écouter les mots et observer leur découpage syllabique.
- **Geste graphique** : tracer les lettres ou graphèmes au doigt ou à la souris sur une zone de dessin.
- **Défi vocabulaire** : retrouver un mot à partir d'un indice.

La première banque de démonstration couvre six sons : OU, OI, AN, ON, CH et IN. Les choix, retours immédiats, audio par synthèse vocale et progression locale sont interactifs. La zone d'écriture fonctionne au pointeur (tactile ou souris).

**Limites de cette première version :**
- Il s'agit d'une implémentation originale des mécanismes pédagogiques, pas du clonage du code, des écrans, des sons, des images ou des contenus propriétaires de Speechi, GraphoGame, Graphonémo ou 1000 mots.
- La progression de ces six sons est une base de démonstration ; elle doit être harmonisée avec le guide du maître et le livret CRIPEN de 2e année avant généralisation.
- La zone de tracé permet l'entraînement libre, mais ne reconnaît pas encore la qualité du geste ni l'ordre des traits.
- Les scores sont conservés dans le stockage local du navigateur/appareil ; ils ne sont pas encore synchronisés avec un compte enseignant.
- La synthèse vocale dépend de la présence d'une voix française sur l'appareil.

**Contrôles à effectuer avant diffusion :** revue par un enseignant, vérification des découpages syllabiques et des distracteurs, tests mobiles Android et tests du workflow de compilation APK.


## Atelier interactif de lecture — niveaux progressifs

Le module `www/reading-speechi.js` propose un atelier autonome, utilisable au tactile :
- Trois niveaux : **Débutant**, **Intermédiaire** et **Confirmé**. Le niveau choisi est mémorisé sur l'appareil.
- Six familles de sons/graphies de démonstration : OU, OI, AN, ON, CH et IN.
- Une banque élargie de **300 entrées mot/découpage** réparties entre six familles de sons (OU, OI, AN, ON, CH et IN), avec écoute via la synthèse vocale française disponible sur l'appareil. Le niveau « Banque complète » affiche 50 entrées par famille.
- Six petites histoires originales, une par famille de sons, accompagnées d'un pictogramme symbolique, d'une lecture audio et de deux questions de compréhension.
- Association graphème/son, repérage du son dans un mot, construction d'un mot par sélection de syllabes, vocabulaire et tracé libre au doigt.
- La progression d'un son n'est marquée comme maîtrisée qu'après réussite des quatre activités principales ; les résultats restent locaux à l'appareil.

### Précautions pédagogiques

Cette banque de 300 entrées constitue une base de travail pédagogique. Elle n'est pas une liste officielle CRIPEN et doit être relue : certains mots peuvent être polysémiques, contenir plusieurs sons cibles ou demander un découpage adapté à la progression de classe. Les découpages syllabiques sont des aides de lecture indicatives : ils doivent être relus et validés par un enseignant selon la progression CRIPEN et les objectifs de la séance. La synthèse vocale dépend des voix installées sur Android. Aucun code, enregistrement ou visuel propriétaire des applications citées en inspiration n'est repris.
