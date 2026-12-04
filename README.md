# Coach TOEIC

Site statique (HTML + JavaScript, sans serveur) pour s'entraîner au TOEIC et savoir quoi travailler en priorité.

- `questions.js` : banque de questions (Parties 2, 5 et 7), catégories et conseils. Pour ajouter une question, copie une ligne et donne-lui un `id` unique.
- `app.js` : quiz, suivi des erreurs (localStorage) et recommandations.
- `index.html` : page et styles.

Recommandation : pour chaque compétence, taux d'erreur pondéré (les réponses récentes comptent plus, a priori de 50 %). La compétence la plus fragile avec au moins 2 réponses et plus de 30 % d'erreurs est proposée en priorité. L'entraînement ciblé tire les questions au hasard en favorisant les compétences faibles et les questions ratées.

Lancer en local : ouvrir `index.html` dans un navigateur.

## Audio de l'écoute

Les questions d'écoute utilisent des enregistrements `audio/<id>.mp3`, produits avec la synthèse vocale neuronale Kokoro (voix américaines et britanniques, une voix pour la question et une autre pour les réponses). Après avoir ajouté ou modifié une question d'écoute, régénère les fichiers avec `outils/generer_audio.py` (instructions en tête du fichier). Si un fichier manque, le site se rabat sur la synthèse vocale du navigateur.
