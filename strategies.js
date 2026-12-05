// Stratégies par partie du TOEIC Listening & Reading, et lecture du score à partir des descripteurs ETS
// (https://www.ets.org/pdfs/toeic/toeic-listening-reading-score-descriptors.pdf).
window.TOEIC_PARTS = {
  2: { section: "listening", name: "Questions-réponses", exam: 25,
       what: "Une question ou une phrase, puis trois réponses, tout à l'oral. Rien n'est écrit.",
       strategies: [
         "Le premier mot décide de tout : Who → une personne, When → un moment, Where → un lieu, Why → une raison, How long → une durée. Garde-le en tête pendant les trois réponses.",
         "Méfie-toi des pièges sonores : une réponse qui répète un mot de la question, ou un mot qui sonne pareil (copy / coffee, leave / left), est très souvent fausse.",
         "Une question à choix (« A or B ? ») ne se répond jamais par yes ou no. Une question « Why » n'attend pas toujours « Because ».",
         "Les réponses indirectes sont souvent les bonnes : « Where is the report? » → « Ask Linda. » ou « I haven't seen it yet. »",
         "Note mentalement chaque réponse : oui, non, peut-être. Choisis à la fin de la troisième.",
         "Tu as raté le début ? Choisis au hasard tout de suite et concentre-toi sur la question suivante. Ne reste jamais bloqué sur une question perdue."
       ] },
  3: { section: "listening", name: "Conversations", exam: 39,
       what: "13 conversations entre 2 ou 3 personnes, 3 questions écrites par conversation.",
       strategies: [
         "Le secret de cette partie : lis les 3 questions AVANT l'écoute (pendant les consignes, puis pendant que la voix lit les questions précédentes). Tu sais alors quoi écouter.",
         "Repère le mot clé de chaque question : who, where, problem, next, offer. Inutile de lire les réponses en entier avant l'écoute.",
         "Les réponses arrivent dans l'ordre : la première question au début, la troisième à la fin de la conversation.",
         "La bonne réponse est presque toujours une reformulation : « check with our IT manager » → « consult a colleague ». Une option qui répète mot pour mot l'audio est souvent un piège.",
         "« What will the man do next? » : la réponse est dans la dernière réplique.",
         "Dès la fin de la conversation, coche les 3 réponses en quelques secondes, puis passe tout de suite à la lecture des questions suivantes."
       ] },
  4: { section: "listening", name: "Exposés et annonces", exam: 30,
       what: "10 messages d'une seule personne (annonce, répondeur, réunion, publicité), 3 questions écrites par message.",
       strategies: [
         "Même méthode qu'en Partie 3 : lis les 3 questions avant l'écoute.",
         "Les deux premières phrases te disent le type de message, qui parle et où (« Attention, passengers... » → aéroport). Les questions « Who is the speaker? » et « Where? » se jouent là.",
         "Les chiffres, horaires et numéros (gate 14, gate 9, 45 minutes) sont des pièges classiques : retiens celui qui répond exactement à la question.",
         "S'il y a un graphique, regarde-le avant l'écoute : l'audio donne l'information qui manque pour lire le tableau.",
         "Pour progresser vite, écoute 10 minutes par jour d'annonces ou de podcasts lents en anglais : d'abord avec la transcription, puis sans."
       ] },
  5: { section: "reading", name: "Phrases à compléter", exam: 30,
       what: "30 phrases avec un blanc et 4 propositions. Grammaire et vocabulaire.",
       strategies: [
         "Regarde d'abord les 4 options. Si ce sont des formes du même mot (decide, decision, decisive...), c'est de la grammaire : regarde seulement les mots autour du blanc, sans lire toute la phrase.",
         "Si ce sont des mots différents (submit, admit, commit...), c'est du vocabulaire : lis la phrase en entier.",
         "Vise 20 secondes par question, et 10 minutes au maximum pour toute la partie. Le temps gagné ici sert à la Partie 7.",
         "Les points qui reviennent le plus : la nature des mots (nom, adjectif, adverbe), les temps et le passif, les prépositions, les pronoms et les connecteurs. Travaille d'abord ceux que le site marque en rouge.",
         "Tu hésites ? Élimine, choisis et passe. Ne dépasse jamais 30 secondes sur une question.",
         "Fiche nature des mots. Suffixes de NOM : -tion, -sion, -ment, -ness, -ity, -ance, -ence, -al, -er, -or. Suffixes d'ADJECTIF : -ive, -ful, -able, -ible, -ous, -ic, -al. ADVERBE : -ly. VERBE : -ize, -ify, -en.",
         "Fiche place dans la phrase : a, the, your, his... + (adjectif) + NOM ; be, seem, become + ADJECTIF ; very, highly, extremely + ADJECTIF ; verbe + ADVERBE (ou adverbe entre be/have et le participe) ; will, must, to + VERBE ; préposition + NOM ou -ING.",
         "Sentiments : -ED pour la personne qui ressent (interested, pleased), -ING pour la chose qui provoque (interesting, pleasing)."
       ] },
  6: { section: "reading", name: "Textes à compléter", exam: 16,
       what: "4 textes avec 4 blancs chacun, dont une phrase entière à insérer.",
       strategies: [
         "Même méthode que la Partie 5 pour les blancs de grammaire, mais lis aussi la phrase d'avant et d'après : le temps et le connecteur dépendent du contexte.",
         "Pour la phrase à insérer, choisis celle qui fait le lien avec la phrase précédente et la suivante (mêmes sujets, mots comme this, also, however).",
         "Élimine les phrases hors sujet ou qui contredisent le texte (« postponed » alors que l'événement a lieu).",
         "8 minutes maximum pour toute la partie."
       ] },
  7: { section: "reading", name: "Lecture de documents", exam: 54,
       what: "E-mails, annonces, messages, articles, seuls ou par 2 ou 3. 2 à 5 questions par document.",
       strategies: [
         "Lis la question avant le texte, puis va chercher l'information (scanning). Ne lis pas tout le texte en détail.",
         "La bonne réponse est presque toujours une reformulation du texte. Une option qui recopie les mots du texte est souvent un piège.",
         "Questions « NOT true / NOT mentioned » : vérifie chaque option dans le texte. Celle que tu ne trouves pas est la réponse.",
         "« What does X mean when he writes... » : relis la phrase d'avant et d'après, c'est le contexte qui donne le sens.",
         "Gestion du temps : fais d'abord les documents simples (messages, annonces) et garde les doubles et triples textes pour la fin.",
         "Questions de déduction (suggested, inferred, most likely) : la réponse n'est pas écrite mot pour mot. Trouve le passage, puis choisis l'option qui en est la conséquence logique.",
         "Phrases négatives : « The NT-300 does not have the number pad » permet de déduire que l'autre modèle en a un. Lis bien les négations.",
         "Ne laisse jamais de case vide : une mauvaise réponse ne fait pas perdre de points."
       ] }
};

// Lecture des scores L&R d'après les descripteurs ETS (paraphrasés en français).
window.TOEIC_LEVELS = {
  listening: [
    { max: 249, band: "vers 200",
      can: "Tu comprends une description simple et des détails dans les échanges courts, quand le vocabulaire est facile.",
      hard: "L'idée générale des conversations, les négations, et les détails qui arrivent au milieu des textes longs.",
      focus: [2, 3] },
    { max: 349, band: "vers 300",
      can: "Tu comprends les détails dans les échanges courts quand le vocabulaire est facile ou moyen, et parfois l'idée générale d'une conversation courte.",
      hard: "Les phrases avec une négation, le vocabulaire difficile, et les textes longs où il faut relier plusieurs informations.",
      focus: [2, 3] },
    { max: 449, band: "vers 400",
      can: "Tu comprends l'idée générale et les détails, même dans les textes longs et avec des négations.",
      hard: "Seulement la grammaire et le vocabulaire peu courants.",
      focus: [3, 4] },
    { max: 495, band: "vers 450 et plus",
      can: "Tu comprends presque tout, y compris l'implicite.",
      hard: "Peu de points faibles : garde le rythme et soigne la concentration jusqu'à la fin.",
      focus: [4] }
  ],
  reading: [
    { max: 199, band: "vers 150",
      can: "Tu trouves une réponse quand le texte est court et que la question reprend les mêmes mots que le texte. Tu comprends le vocabulaire courant et la grammaire la plus simple.",
      hard: "Les informations reformulées, faire une déduction, relier deux informations, et le vocabulaire moins courant.",
      focus: [5, 7] },
    { max: 299, band: "vers 250",
      can: "Tu fais des déductions simples sur un texte court et tu repères une réponse reformulée simplement.",
      hard: "Relier des informations au-delà de deux phrases, le vocabulaire difficile et la grammaire complexe.",
      focus: [5, 6, 7] },
    { max: 399, band: "vers 350",
      can: "Tu relies les informations dans un texte et tu comprends la plupart des reformulations.",
      hard: "Le vocabulaire rare, les constructions grammaticales complexes, et relier plusieurs documents.",
      focus: [7, 6] },
    { max: 495, band: "vers 450 et plus",
      can: "Tu comprends les textes, les reformulations et les liens entre plusieurs documents.",
      hard: "Peu de points faibles : la vitesse de lecture fait la différence.",
      focus: [7] }
  ]
};

// Programme simple de 20 à 30 minutes par jour.
window.TOEIC_WEEK = [
  ["Lundi", "Partie 5 : une série de questions, puis relis les explications de tes erreurs."],
  ["Mardi", "Partie 2 : une série, puis réécoute les questions ratées en lisant le texte."],
  ["Mercredi", "Partie 7 : une série en t'imposant la règle « question d'abord, texte ensuite »."],
  ["Jeudi", "Parties 3 et 4 : lis les questions avant chaque écoute."],
  ["Vendredi", "Partie 6, puis la page « Mes erreurs »."],
  ["Week-end", "Entraînement ciblé, et 15 mots de vocabulaire professionnel à apprendre."]
];
