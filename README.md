# Coach TOEIC

Site statique (HTML + JavaScript, sans serveur) pour s'entraîner au TOEIC et savoir quoi travailler en priorité.

- `questions.js`, `questions2.js`, `questions3.js` : banque de questions (Parties 2 à 7, ~240 questions), catégories, textes et scripts audio. Pour un nouveau lot, crée `questions4.js` sur le même modèle et ajoute-le dans `index.html`.
- `strategies.js` : stratégies par partie, lecture du score d'après les descripteurs ETS, programme de la semaine. Pour ajouter une question, copie une ligne et donne-lui un `id` unique.
- `app.js` : quiz, suivi des erreurs (localStorage) et recommandations.
- `index.html` : page et styles.

Recommandation : pour chaque compétence, taux d'erreur pondéré (les réponses récentes comptent plus, a priori de 50 %). La compétence la plus fragile avec au moins 2 réponses et plus de 30 % d'erreurs est proposée en priorité. L'entraînement ciblé tire les questions au hasard en favorisant les compétences faibles et les questions ratées.

Lancer en local : ouvrir `index.html` dans un navigateur.

## Audio de l'écoute

Les questions d'écoute utilisent des enregistrements `audio/<id>.mp3`, au format de la Partie 2 du TOEIC : le narrateur annonce « Number N », un locuteur pose la question, un autre lit les réponses (A), (B), (C), avec des pauses comme à l'examen. Voix neuronales Kokoro (modèle complet), accents américain et britannique, volume normalisé. Après avoir ajouté ou modifié une question d'écoute, régénère les fichiers avec `outils/generer_audio.py` (instructions en tête du fichier). Si un fichier manque, le site se rabat sur la synthèse vocale du navigateur.
