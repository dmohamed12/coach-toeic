// Banque de questions TOEIC (style Parties 2, 5 et 7).
// Chaque question : id unique, c = catégorie, q = énoncé, o = options, a = index de la bonne réponse,
// e = explication en français. Lecture : p = id du texte. Écoute : l = true (énoncé lu à voix haute).
window.TOEIC_CATEGORIES = {
  tense:  { label: "Temps des verbes",        group: "Grammaire",   tip: "Repère les indices de temps (since, by next week, yesterday, already) avant de lire les options." },
  prep:   { label: "Prépositions",             group: "Grammaire",   tip: "Apprends les prépositions par expressions entières : on Monday, in May, at 3 p.m., responsible for, in charge of." },
  form:   { label: "Formes des mots",          group: "Grammaire",   tip: "Regarde la place du blanc : après un article il faut un nom, avant un nom un adjectif, près d'un verbe un adverbe." },
  pron:   { label: "Pronoms",                  group: "Grammaire",   tip: "Demande-toi si le blanc est sujet, complément, possessif ou réfléchi (he / him / his / himself)." },
  conj:   { label: "Connecteurs",              group: "Grammaire",   tip: "Distingue les conjonctions (although + phrase) des prépositions (despite + nom) et le sens : cause, opposition, condition." },
  comp:   { label: "Comparatifs et superlatifs", group: "Grammaire", tip: "Cherche than (comparatif) ou the ... of/in (superlatif) dans la phrase." },
  vocab:  { label: "Vocabulaire professionnel", group: "Vocabulaire", tip: "Révise les collocations du monde de l'entreprise : meet a deadline, submit a report, place an order." },
  read:   { label: "Compréhension écrite",     group: "Lecture",     tip: "Lis d'abord la question, puis cherche le passage précis dans le texte. Méfie-toi des options qui reprennent les mots du texte sans en garder le sens." },
  listen: { label: "Écoute (questions-réponses)", group: "Écoute",  tip: "Concentre-toi sur le premier mot (Who, When, Where, Why) : il annonce le type de réponse attendue." }
};

window.TOEIC_PASSAGES = {
  memo: {
    title: "Mémo interne",
    text: "To: All staff\nFrom: Facilities Department\nSubject: Parking lot repairs\n\nPlease be advised that the north parking lot will be closed from Monday, June 9, to Friday, June 13, while the surface is repaved. During this time, employees may park in the south lot or at the City Garage on Elm Street. Parking at the garage will be free for staff who show their company ID at the entrance. We expect the work to finish on schedule, but any delay will be announced by e-mail. We apologize for the inconvenience."
  },
  ad: {
    title: "Offre d'emploi",
    text: "Brightline Travel is looking for a full-time customer service representative to join its Toronto office. Candidates should have at least two years of experience in a call center and be comfortable using booking software. Fluency in French is an advantage but not required. The position offers flexible hours, a yearly bonus, and discounted travel. To apply, send a résumé and cover letter to jobs@brightline.example by July 1. Only shortlisted candidates will be contacted for an interview."
  }
};

window.TOEIC_QUESTIONS = [
  // ---------- Temps des verbes ----------
  { id: "tense1", c: "tense", q: "Ms. Patel ______ for the company since 2018.", o: ["works", "has worked", "is working", "worked"], a: 1, e: "« since 2018 » indique une action commencée dans le passé qui continue : present perfect (has worked)." },
  { id: "tense2", c: "tense", q: "The shipment ______ yesterday afternoon.", o: ["arrives", "has arrived", "arrived", "will arrive"], a: 2, e: "« yesterday » est un moment passé terminé : prétérit (arrived)." },
  { id: "tense3", c: "tense", q: "By the end of next month, we ______ the new software.", o: ["will have installed", "installed", "have installed", "are installing"], a: 0, e: "« By the end of next month » = action terminée avant un moment futur : futur antérieur (will have installed)." },
  { id: "tense4", c: "tense", q: "If the client ______ the contract, we will start the project immediately.", o: ["will sign", "signs", "signed", "would sign"], a: 1, e: "Conditionnel de type 1 : if + présent, puis will. On ne met jamais will après if." },
  { id: "tense5", c: "tense", q: "The meeting room ______ right now, so please wait in the lobby.", o: ["cleans", "is cleaned", "is being cleaned", "has cleaned"], a: 2, e: "« right now » + sens passif (la salle est nettoyée par quelqu'un) : présent progressif passif (is being cleaned)." },
  { id: "tense6", c: "tense", q: "All reports must ______ to the manager before Friday.", o: ["submit", "be submitted", "submitting", "submitted"], a: 1, e: "Après un modal (must) on met la base verbale ; les rapports subissent l'action, donc passif : be submitted." },
  { id: "tense7", c: "tense", q: "When I called, Mr. Kim ______ a presentation to the board.", o: ["gave", "was giving", "has given", "gives"], a: 1, e: "Action en cours interrompue par une autre (when I called) : prétérit progressif (was giving)." },

  // ---------- Prépositions ----------
  { id: "prep1", c: "prep", q: "The conference will be held ______ March 14.", o: ["in", "at", "on", "by"], a: 2, e: "On utilise « on » devant une date précise ou un jour : on March 14, on Monday." },
  { id: "prep2", c: "prep", q: "Our office is closed ______ the holidays.", o: ["while", "during", "among", "since"], a: 1, e: "« during » + nom (période). « while » est une conjonction suivie d'une phrase." },
  { id: "prep3", c: "prep", q: "Mr. Lopez is responsible ______ training new employees.", o: ["of", "to", "for", "with"], a: 2, e: "Expression fixe : be responsible for something." },
  { id: "prep4", c: "prep", q: "Please return the signed form ______ Friday at the latest.", o: ["until", "by", "within", "since"], a: 1, e: "« by » = au plus tard à une date limite. « until » = jusqu'à (action qui continue)." },
  { id: "prep5", c: "prep", q: "The printer is located ______ the reception desk and the elevator.", o: ["between", "among", "across", "through"], a: 0, e: "« between » s'utilise entre deux éléments clairement identifiés." },
  { id: "prep6", c: "prep", q: "Sales have increased ______ 15 percent this quarter.", o: ["at", "by", "of", "on"], a: 1, e: "On exprime l'ampleur d'une variation avec « by » : increase by 15 percent." },

  // ---------- Formes des mots ----------
  { id: "form1", c: "form", q: "The new policy had a significant ______ on productivity.", o: ["effect", "effective", "effectively", "effects"], a: 0, e: "Après l'adjectif « significant » et l'article « a », il faut un nom singulier : effect." },
  { id: "form2", c: "form", q: "The team worked ______ to finish the project on time.", o: ["efficient", "efficiency", "efficiently", "more efficient"], a: 2, e: "On décrit comment ils ont travaillé (verbe worked) : adverbe en -ly (efficiently)." },
  { id: "form3", c: "form", q: "Applicants must provide a ______ letter from a previous employer.", o: ["reference", "referred", "referring", "refer"], a: 0, e: "« reference letter » : le nom reference est utilisé comme modificateur devant letter." },
  { id: "form4", c: "form", q: "The hotel staff were extremely ______ during our stay.", o: ["help", "helpful", "helpfully", "helpfulness"], a: 1, e: "Après le verbe « were » et l'adverbe « extremely », il faut un adjectif : helpful." },
  { id: "form5", c: "form", q: "Ms. Chen made a ______ to postpone the launch.", o: ["decide", "decisive", "decision", "decisively"], a: 2, e: "Après « a », il faut un nom : make a decision." },
  { id: "form6", c: "form", q: "The board will ______ the proposal at next week's meeting.", o: ["consideration", "consider", "considerable", "considerably"], a: 1, e: "Après le modal « will », il faut un verbe à la base : consider." },
  { id: "form7", c: "form", q: "Prices have risen ______ since last year.", o: ["sharp", "sharpen", "sharply", "sharpness"], a: 2, e: "On modifie le verbe « have risen » : adverbe (sharply)." },

  // ---------- Pronoms ----------
  { id: "pron1", c: "pron", q: "Mr. Okafor prepared the budget report ______.", o: ["he", "him", "his", "himself"], a: 3, e: "« himself » (pronom réfléchi) insiste sur le fait qu'il l'a fait seul, sans aide." },
  { id: "pron2", c: "pron", q: "Please send the invoice to Ms. Rossi and ______.", o: ["I", "me", "my", "mine"], a: 1, e: "Après une préposition (to), on utilise le pronom complément : me." },
  { id: "pron3", c: "pron", q: "The company updated ______ website last week.", o: ["it's", "its", "their own", "it"], a: 1, e: "Possessif de « company » : its (sans apostrophe). « it's » = it is." },
  { id: "pron4", c: "pron", q: "Employees ______ wish to attend the seminar should register online.", o: ["who", "which", "whose", "whom"], a: 0, e: "Pronom relatif sujet pour des personnes : who." },
  { id: "pron5", c: "pron", q: "This laptop is not mine; it must be ______.", o: ["her", "hers", "herself", "she"], a: 1, e: "Pronom possessif autonome (sans nom après) : hers." },
  { id: "pron6", c: "pron", q: "The client ______ order was delayed has asked for a refund.", o: ["who", "which", "whose", "that"], a: 2, e: "« whose » exprime la possession : le client dont la commande a été retardée." },

  // ---------- Connecteurs ----------
  { id: "conj1", c: "conj", q: "______ the weather was bad, the outdoor event went ahead.", o: ["Despite", "Although", "Because", "However"], a: 1, e: "« Although » + phrase complète (sujet + verbe). « Despite » doit être suivi d'un nom." },
  { id: "conj2", c: "conj", q: "The flight was canceled ______ a technical problem.", o: ["because", "due to", "so that", "although"], a: 1, e: "« due to » + nom (a technical problem). « because » serait suivi d'une phrase." },
  { id: "conj3", c: "conj", q: "You can pay ______ by credit card or by bank transfer.", o: ["both", "either", "neither", "whether"], a: 1, e: "Structure fixe : either ... or (soit ... soit)." },
  { id: "conj4", c: "conj", q: "The product is popular; ______, its price will increase next year.", o: ["nevertheless", "unless", "despite", "even"], a: 0, e: "Après un point-virgule, il faut un adverbe de liaison. Le sens est l'opposition : nevertheless (pourtant)." },
  { id: "conj5", c: "conj", q: "We will not ship the order ______ payment has been received.", o: ["unless", "until", "while", "so"], a: 1, e: "« until » = tant que ... pas / jusqu'à ce que. On n'expédie pas avant réception du paiement." },
  { id: "conj6", c: "conj", q: "______ arriving late, Mr. Diaz gave an excellent presentation.", o: ["Although", "Despite", "Even though", "Because"], a: 1, e: "« Despite » + forme en -ing ou nom. « Although » et « Even though » demandent une phrase." },

  // ---------- Comparatifs ----------
  { id: "comp1", c: "comp", q: "This year's results are ______ than last year's.", o: ["good", "better", "best", "the best"], a: 1, e: "« than » annonce un comparatif. Good → better." },
  { id: "comp2", c: "comp", q: "It was the ______ successful campaign in the company's history.", o: ["more", "most", "much", "very"], a: 1, e: "« the ... in the company's history » : superlatif d'un adjectif long → the most successful." },
  { id: "comp3", c: "comp", q: "The new model is twice as ______ as the old one.", o: ["fast", "faster", "fastest", "fastly"], a: 0, e: "Structure as + adjectif de base + as : twice as fast as." },
  { id: "comp4", c: "comp", q: "Of all the candidates, Ms. Grant is the ______ qualified.", o: ["more", "much", "most", "less"], a: 2, e: "« Of all the candidates » = comparaison avec tout un groupe : superlatif (the most qualified)." },
  { id: "comp5", c: "comp", q: "The ______ you book, the cheaper the tickets are.", o: ["early", "earlier", "earliest", "more early"], a: 1, e: "Structure « the + comparatif ..., the + comparatif » : the earlier ..., the cheaper." },

  // ---------- Vocabulaire ----------
  { id: "vocab1", c: "vocab", q: "The marketing team worked late to meet the ______.", o: ["deadline", "schedule", "timetable", "agenda"], a: 0, e: "Collocation : meet a deadline (respecter une date limite)." },
  { id: "vocab2", c: "vocab", q: "Please ______ your expense report by the end of the week.", o: ["submit", "admit", "commit", "permit"], a: 0, e: "submit a report = remettre un rapport." },
  { id: "vocab3", c: "vocab", q: "The company plans to ______ 50 new employees this year.", o: ["hire", "rent", "lease", "employ for"], a: 0, e: "hire = embaucher. rent/lease s'utilisent pour des biens (logement, matériel)." },
  { id: "vocab4", c: "vocab", q: "Customers can ______ an order online or by phone.", o: ["make", "place", "do", "put"], a: 1, e: "Collocation : place an order (passer une commande)." },
  { id: "vocab5", c: "vocab", q: "All visitors must sign in at the front desk upon ______.", o: ["arrival", "access", "entry", "approach"], a: 0, e: "Expression fixe : upon arrival (à l'arrivée)." },
  { id: "vocab6", c: "vocab", q: "The manager asked for a detailed ______ of the project costs.", o: ["estimate", "guess", "opinion", "view"], a: 0, e: "an estimate of the costs = un devis / une estimation chiffrée." },
  { id: "vocab7", c: "vocab", q: "Due to high demand, the item is temporarily out of ______.", o: ["store", "stock", "supply", "order"], a: 1, e: "Expression : out of stock (en rupture de stock)." },
  { id: "vocab8", c: "vocab", q: "The two companies signed an ______ to share research costs.", o: ["agreement", "appointment", "arrangement", "attendance"], a: 0, e: "sign an agreement = signer un accord. appointment = rendez-vous." },
  { id: "vocab9", c: "vocab", q: "Our quarterly ______ show a 10 percent rise in revenue.", o: ["figures", "numbers of", "digits", "amounts of"], a: 0, e: "sales figures / quarterly figures = les chiffres (résultats)." },
  { id: "vocab10", c: "vocab", q: "The seminar has been ______ due to low registration.", o: ["canceled", "refused", "rejected", "denied"], a: 0, e: "cancel an event = annuler un événement. refuse/reject/deny s'appliquent à une demande ou une proposition." },

  // ---------- Compréhension écrite ----------
  { id: "read1", c: "read", p: "memo", q: "What is the main purpose of the memo?", o: ["To announce new parking fees", "To inform staff about a temporary closure", "To introduce a new company ID card", "To ask employees to work from home"], a: 1, e: "Le mémo annonce la fermeture du parking nord pendant une semaine pour des travaux." },
  { id: "read2", c: "read", p: "memo", q: "How can employees park at the City Garage for free?", o: ["By arriving before 9 a.m.", "By sending an e-mail", "By showing their company ID", "By parking in the south lot"], a: 2, e: "« free for staff who show their company ID at the entrance »." },
  { id: "read3", c: "read", p: "memo", q: "What is suggested about a delay?", o: ["It is very likely", "Staff will be told by e-mail", "The garage will close", "It will cost extra"], a: 1, e: "« any delay will be announced by e-mail »." },
  { id: "read4", c: "read", p: "ad", q: "What is required for the position?", o: ["Fluency in French", "A university degree", "Call center experience", "Experience as a travel agent"], a: 2, e: "« at least two years of experience in a call center ». Le français est un plus, pas une exigence." },
  { id: "read5", c: "read", p: "ad", q: "What is NOT mentioned as a benefit?", o: ["Flexible hours", "A company car", "A yearly bonus", "Discounted travel"], a: 1, e: "Les avantages cités : horaires flexibles, prime annuelle, voyages à prix réduit. Pas de voiture." },
  { id: "read6", c: "read", p: "ad", q: "What will happen after July 1?", o: ["All applicants will be called", "The office will move", "Selected candidates will be contacted", "The software will be updated"], a: 2, e: "« Only shortlisted candidates will be contacted for an interview »." },

  // ---------- Écoute (Partie 2) ----------
  { id: "listen1", c: "listen", l: true, q: "Where should I leave these documents?", o: ["On my desk, please.", "Yes, I left early.", "About ten pages."], a: 0, e: "« Where » demande un lieu : On my desk. Piège : « left » reprend le son de « leave »." },
  { id: "listen2", c: "listen", l: true, q: "When does the training session start?", o: ["In the main conference room.", "At nine thirty tomorrow.", "Mr. Brown is leading it."], a: 1, e: "« When » demande un moment : At nine thirty tomorrow." },
  { id: "listen3", c: "listen", l: true, q: "Who is in charge of the new project?", o: ["It's very expensive.", "Next Tuesday.", "Ms. Lee from accounting."], a: 2, e: "« Who » demande une personne : Ms. Lee." },
  { id: "listen4", c: "listen", l: true, q: "Why was the meeting postponed?", o: ["Because the director is sick.", "To the third floor.", "Yes, it was."], a: 0, e: "« Why » appelle une raison : Because..." },
  { id: "listen5", c: "listen", l: true, q: "Would you like me to print the agenda for you?", o: ["It's on page two.", "That would be great, thanks.", "I printed it yesterday morning in the lobby."], a: 1, e: "Une offre (Would you like me to...) se répond par une acceptation ou un refus poli." },
  { id: "listen6", c: "listen", l: true, q: "Haven't you finished the sales report yet?", o: ["The sales were good.", "I'm almost done.", "In the top drawer."], a: 1, e: "Question négative : on répond sur l'avancement. Piège : « sales » répète un mot de la question." },
  { id: "listen7", c: "listen", l: true, q: "How long will the renovation take?", o: ["About three weeks.", "It's very long.", "By the contractor."], a: 0, e: "« How long » demande une durée : About three weeks." },
  { id: "listen8", c: "listen", l: true, q: "Should we take a taxi or the subway to the airport?", o: ["Yes, we should.", "The subway is faster at this hour.", "At gate twelve."], a: 1, e: "Question à choix (A or B) : on ne répond pas par yes/no, on choisit une option." }
];
