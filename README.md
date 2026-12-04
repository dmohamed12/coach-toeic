# Coach TOEIC

Site statique (HTML + JavaScript, sans serveur) pour s'entraîner au TOEIC et savoir quoi travailler en priorité.

- `questions.js` : banque de questions (Parties 2, 5 et 7), catégories et conseils. Pour ajouter une question, copie une ligne et donne-lui un `id` unique.
- `app.js` : quiz, suivi des erreurs (localStorage) et recommandations.
- `index.html` : page et styles.

Recommandation : pour chaque compétence, taux d'erreur pondéré (les réponses récentes comptent plus, a priori de 50 %). La compétence la plus fragile avec au moins 2 réponses et plus de 30 % d'erreurs est proposée en priorité. L'entraînement ciblé tire les questions au hasard en favorisant les compétences faibles et les questions ratées.

Lancer en local : ouvrir `index.html` dans un navigateur.
