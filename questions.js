// Banque de questions TOEIC (style Parties 2 à 7). part = partie du TOEIC.
// Chaque question : id unique, c = catégorie, q = énoncé, o = options, a = index de la bonne réponse,
// e = explication en français. Lecture : p = id du texte. Écoute : l = true (énoncé lu à voix haute).
window.TOEIC_CATEGORIES = {
  tense:  { label: "Temps des verbes",        group: "Partie 5 · grammaire", part: 5,   tip: "Repère les indices de temps (since, by next week, yesterday, already) avant de lire les options." },
  prep:   { label: "Prépositions",             group: "Partie 5 · grammaire", part: 5,   tip: "Apprends les prépositions par expressions entières : on Monday, in May, at 3 p.m., responsible for, in charge of." },
  form:   { label: "Formes des mots",          group: "Partie 5 · grammaire", part: 5,   tip: "Regarde la place du blanc : après un article il faut un nom, avant un nom un adjectif, près d'un verbe un adverbe." },
  pron:   { label: "Pronoms",                  group: "Partie 5 · grammaire", part: 5,   tip: "Demande-toi si le blanc est sujet, complément, possessif ou réfléchi (he / him / his / himself)." },
  conj:   { label: "Connecteurs",              group: "Partie 5 · grammaire", part: 5,   tip: "Distingue les conjonctions (although + phrase) des prépositions (despite + nom) et le sens : cause, opposition, condition." },
  comp:   { label: "Comparatifs et superlatifs", group: "Partie 5 · grammaire", part: 5, tip: "Cherche than (comparatif) ou the ... of/in (superlatif) dans la phrase." },
  vocab:  { label: "Vocabulaire professionnel", group: "Partie 5 · vocabulaire", part: 5, tip: "Révise les collocations du monde de l'entreprise : meet a deadline, submit a report, place an order." },
  read:   { label: "Lecture de documents",     group: "Partie 7", part: 7,     tip: "Lis d'abord la question, puis cherche le passage précis dans le texte. Méfie-toi des options qui reprennent les mots du texte sans en garder le sens." },
  listen: { label: "Questions-réponses", group: "Partie 2", part: 2, tip: "Concentre-toi sur le premier mot (Who, When, Where, Why) : il annonce le type de réponse attendue." },
  conv:   { label: "Conversations", group: "Partie 3", part: 3, tip: "Lis les 3 questions avant l'écoute et attends les réponses dans l'ordre." },
  talk:   { label: "Exposés et annonces", group: "Partie 4", part: 4, tip: "Les deux premières phrases te disent qui parle, où, et pourquoi." },
  textc:  { label: "Textes à compléter", group: "Partie 6", part: 6, tip: "Lis la phrase avant et après le blanc : le contexte décide du temps et du connecteur." },
};

window.TOEIC_PASSAGES = {
  memo: {
    title: "Mémo interne",
    text: "To: All staff\nFrom: Facilities Department\nSubject: Parking lot repairs\n\nPlease be advised that the north parking lot will be closed from Monday, June 9, to Friday, June 13, while the surface is repaved. During this time, employees may park in the south lot or at the City Garage on Elm Street. Parking at the garage will be free for staff who show their company ID at the entrance. We expect the work to finish on schedule, but any delay will be announced by e-mail. We apologize for the inconvenience."
  },
  ad: {
    title: "Offre d'emploi",
    text: "Brightline Travel is looking for a full-time customer service representative to join its Toronto office. Candidates should have at least two years of experience in a call center and be comfortable using booking software. Fluency in French is an advantage but not required. The position offers flexible hours, a yearly bonus, and discounted travel. To apply, send a résumé and cover letter to jobs@brightline.example by July 1. Only shortlisted candidates will be contacted for an interview."
  },
  chat: {
    title: "Échange de messages",
    text: "Maria Lopez (9:12): Hi Tom, are you still at the warehouse?\nTom Becker (9:13): Yes, just finishing the inventory.\nMaria Lopez (9:14): The client from Hanson Foods wants to see samples of our new packaging at 11. Could you bring three boxes?\nTom Becker (9:16): I'm on it.\nMaria Lopez (9:16): Thanks! We'll meet in room B."
  },
  // ---------- Partie 6 : textes à compléter ----------
  hrmail: {
    title: "E-mail des ressources humaines",
    text: "To: All employees\nFrom: Human Resources\nSubject: New vacation request system\n\nStarting March 1, all vacation requests must be __(1)__ through the new online portal. Paper forms will no longer be accepted. __(2)__ To log in, use the same password you use for your company e-mail. Managers will receive an automatic notification and are expected to respond __(3)__ three business days. If you have any questions, please __(4)__ the HR help desk at extension 2040."
  },
  library: {
    title: "Annonce de la bibliothèque",
    text: "Westfield Public Library is pleased to announce that its renovation is now __(1)__. The building reopens on Monday with a larger children's section and a new study area on the second floor. __(2)__, the library will now stay open until 9 p.m. on weekdays. To celebrate, we are hosting a free open house this Saturday. Visitors will be able to tour the new facilities and __(3)__ for a library card. __(4)__"
  },
  // ---------- Parties 3 et 4 : écoute (audio/<id>.mp3, script affiché après réponse) ----------
  conv1: { title: "Conversation : une commande", audio: true, accent: "us", intro: "conversation",
    script: [["W", "Hi, this is Sandra from Delmar Office Supplies. I'm calling about the twenty laser printers you ordered last week."],
             ["M", "Oh, yes. We were expecting them this morning. Is there a problem?"],
             ["W", "I'm afraid our supplier is out of that model, so the shipment will be delayed until next Thursday. I can offer you a similar model at the same price, and it could be delivered tomorrow."],
             ["M", "That might work. Could you e-mail me the specifications? I'll need to check them with our IT manager before I decide."]] },
  conv2: { title: "Conversation : à l'hôtel", audio: true, accent: "gb", intro: "conversation",
    script: [["M", "Good afternoon, Riverside Hotel. How can I help you?"],
             ["W", "Hello. I have a reservation for three nights starting on the twelfth, under the name Laura Hughes. My conference has been moved, so I'd like to arrive one day later."],
             ["M", "Let me check. Yes, I can change that to the thirteenth through the sixteenth. But the rate for the fifteenth is a little higher, because there's a festival in town that weekend."],
             ["W", "That's fine. And could you add airport pickup? My flight lands at six p.m."],
             ["M", "Certainly. A driver will be waiting in the arrivals hall with a sign."]] },
  conv3: { title: "Conversation : une présentation", audio: true, accent: "us", intro: "conversation",
    script: [["W", "Kevin, have you finished the slides for Friday's client presentation?"],
             ["M", "Almost. I'm still waiting for the sales figures from the finance team."],
             ["W", "They usually send those at the end of the month, and that's next week."],
             ["M", "Well, I don't think we can wait that long. I'll call Peter in finance and ask him for a preliminary version."],
             ["W", "Good idea. And let's do a practice run on Thursday afternoon. I'll book the small conference room."]] },
  talk1: { title: "Message sur répondeur", audio: true, accent: "gb", intro: "telephone message",
    script: [["M", "Hello, this message is for Ms. Ortiz. This is Daniel Reed from Greenfield Dental Clinic. I'm calling to remind you of your appointment tomorrow at ten thirty with Doctor Patel. Please note that our clinic has moved to a new building at 45 Hill Street, right across from the central library. Parking is available behind the building. If you need to reschedule, please call us before five p.m. today. Thank you."]] },
  talk2: { title: "Annonce à l'aéroport", audio: true, accent: "us", intro: "announcement",
    script: [["W", "Attention, passengers on Skyline Airways flight 208 to Chicago. Due to a mechanical problem, this flight will now depart from gate 14 instead of gate 9. Departure has been delayed by approximately forty-five minutes. Passengers are invited to collect a meal voucher at the customer service desk near gate 12. We apologize for any inconvenience, and thank you for your patience."]] },
  talk3: { title: "Extrait de réunion", audio: true, accent: "us", intro: "excerpt from a meeting",
    script: [["M", "Good morning, everyone. Before we start, I have some good news. Our new mobile app, launched last month, has already been downloaded more than fifty thousand times. Customer feedback has been very positive, especially about the faster checkout. However, some users have reported that the search function is difficult to use. So this week, the design team will interview ten customers to find out what needs to be improved. I'd like the marketing team to help them recruit participants."]] }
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
  { id: "listen8", c: "listen", l: true, q: "Should we take a taxi or the subway to the airport?", o: ["Yes, we should.", "The subway is faster at this hour.", "At gate twelve."], a: 1, e: "Question à choix (A or B) : on ne répond pas par yes/no, on choisit une option." },
  // ---------- Partie 7 : messages ----------
  { id: "read7", c: "read", p: "chat", q: "At 9:16, what does Mr. Becker mean when he writes, \"I'm on it\"?", o: ["He is standing on a box.", "He will take care of the request.", "He is already in the meeting room.", "He has finished the inventory."], a: 1, e: "« I'm on it » = je m'en occupe. Le TOEIC teste souvent le sens d'une expression dans son contexte, pas son sens littéral." },
  { id: "read8", c: "read", p: "chat", q: "Why does Ms. Lopez contact Mr. Becker?", o: ["To ask him to bring samples", "To cancel a meeting", "To order new packaging", "To request an inventory report"], a: 0, e: "« Could you bring three boxes? » : elle lui demande d'apporter des échantillons (samples)." },
  { id: "read9", c: "read", p: "chat", q: "Where will the meeting take place?", o: ["At the warehouse", "At Hanson Foods", "In room B", "In the cafeteria"], a: 2, e: "Dernier message : « We'll meet in room B »." },

  // ---------- Partie 6 : textes à compléter ----------
  { id: "textc1", c: "textc", p: "hrmail", q: "Blanc (1)", o: ["submit", "submitted", "submitting", "submission"], a: 1, e: "« must be ___ » : passif après un modal → be + participe passé (submitted)." },
  { id: "textc2", c: "textc", p: "hrmail", q: "Blanc (2) : quelle phrase s'insère le mieux ?", o: ["The portal will make the process faster and easier to track.", "Our cafeteria will be closed in March.", "Thank you for attending last year's training.", "Please return your laptop to the IT department."], a: 0, e: "La phrase doit rester dans le sujet (le nouveau portail) et préparer la suite (« To log in... »)." },
  { id: "textc3", c: "textc", p: "hrmail", q: "Blanc (3)", o: ["within", "during", "since", "along"], a: 0, e: "« within three business days » = dans un délai de trois jours ouvrés." },
  { id: "textc4", c: "textc", p: "hrmail", q: "Blanc (4)", o: ["contact", "contacted", "contacts", "contacting"], a: 0, e: "Après « please », on met l'impératif, donc la base verbale : contact." },
  { id: "textc5", c: "textc", p: "library", q: "Blanc (1)", o: ["complete", "completion", "completely", "completing"], a: 0, e: "Après « is now », il faut un adjectif attribut : complete (terminée)." },
  { id: "textc6", c: "textc", p: "library", q: "Blanc (2)", o: ["In addition", "However", "Otherwise", "Instead"], a: 0, e: "On ajoute une bonne nouvelle à une autre : In addition. However marquerait une opposition." },
  { id: "textc7", c: "textc", p: "library", q: "Blanc (3)", o: ["apply", "applies", "applied", "application"], a: 0, e: "Structure parallèle : « will be able to tour ... and apply ». Même forme que tour (base verbale)." },
  { id: "textc8", c: "textc", p: "library", q: "Blanc (4) : quelle phrase s'insère le mieux ?", o: ["Light refreshments will be served throughout the day.", "The library was built in a single week.", "Unfortunately, the event has been postponed.", "Please return all borrowed books immediately."], a: 0, e: "La phrase doit compléter la description de la journée portes ouvertes. « postponed » contredit « we are hosting »." },

  // ---------- Partie 3 : conversations ----------
  { id: "conv1a", c: "conv", p: "conv1", q: "Why is the woman calling?", o: ["To report a delay in an order", "To confirm a payment", "To advertise a new product", "To schedule a repair"], a: 0, e: "« the shipment will be delayed until next Thursday »." },
  { id: "conv1b", c: "conv", p: "conv1", q: "What does the woman offer?", o: ["A discount on a future order", "A different model", "Free installation", "A full refund"], a: 1, e: "« I can offer you a similar model » → a different model (paraphrase)." },
  { id: "conv1c", c: "conv", p: "conv1", q: "What will the man probably do next?", o: ["Cancel the order", "Visit the store", "Consult a colleague", "Call the supplier"], a: 2, e: "« I'll need to check them with our IT manager » → consult a colleague. La bonne réponse est une paraphrase." },
  { id: "conv2a", c: "conv", p: "conv2", q: "Why does the woman want to change her reservation?", o: ["Her flight was canceled.", "A conference date changed.", "She found a cheaper hotel.", "She needs a larger room."], a: 1, e: "« My conference has been moved »." },
  { id: "conv2b", c: "conv", p: "conv2", q: "What does the man say about the fifteenth?", o: ["The hotel is fully booked.", "The rate is higher.", "A festival was canceled.", "The restaurant will be closed."], a: 1, e: "« the rate for the fifteenth is a little higher ». Piège : « festival » est cité mais pas annulé." },
  { id: "conv2c", c: "conv", p: "conv2", q: "What does the woman request?", o: ["A late checkout", "A transportation service", "A city map", "A meeting room"], a: 1, e: "« could you add airport pickup? » → un service de transport." },
  { id: "conv3a", c: "conv", p: "conv3", q: "What are the speakers preparing?", o: ["A client presentation", "A budget report", "A training session", "A job interview"], a: 0, e: "« the slides for Friday's client presentation »." },
  { id: "conv3b", c: "conv", p: "conv3", q: "Why does the man say, \"I don't think we can wait that long\"?", o: ["He wants to change the presentation date.", "He needs the information sooner.", "He is unhappy with the finance team.", "He plans to leave early."], a: 1, e: "Les chiffres arrivent la semaine prochaine, trop tard pour vendredi : il en a besoin plus tôt." },
  { id: "conv3c", c: "conv", p: "conv3", q: "What does the woman say she will do?", o: ["Call Peter", "Reserve a room", "Send the sales figures", "Meet the client on Thursday"], a: 1, e: "« I'll book the small conference room » → reserve a room. C'est l'homme qui appellera Peter." },

  // ---------- Partie 4 : exposés ----------
  { id: "talk1a", c: "talk", p: "talk1", q: "Why is the speaker calling?", o: ["To remind the listener of an appointment", "To offer a job", "To request a payment", "To cancel a meeting"], a: 0, e: "« I'm calling to remind you of your appointment »." },
  { id: "talk1b", c: "talk", p: "talk1", q: "What does the speaker say about the clinic?", o: ["It has new opening hours.", "It has moved to a new location.", "It is hiring new staff.", "It will be closed tomorrow."], a: 1, e: "« our clinic has moved to a new building »." },
  { id: "talk1c", c: "talk", p: "talk1", q: "What should the listener do if she cannot come?", o: ["Send an e-mail", "Call before the end of the day", "Go to the library", "Speak to Doctor Patel"], a: 1, e: "« please call us before five p.m. today »." },
  { id: "talk2a", c: "talk", p: "talk2", q: "What is causing the delay?", o: ["Bad weather", "A mechanical problem", "A crew shortage", "An overbooked flight"], a: 1, e: "« Due to a mechanical problem »." },
  { id: "talk2b", c: "talk", p: "talk2", q: "How long is the delay expected to be?", o: ["15 minutes", "30 minutes", "45 minutes", "One hour"], a: 2, e: "« delayed by approximately forty-five minutes ». Attention aux chiffres proches (gate 14, gate 9, gate 12)." },
  { id: "talk2c", c: "talk", p: "talk2", q: "What can passengers get at the customer service desk?", o: ["A hotel room", "A meal voucher", "A new ticket", "A seat upgrade"], a: 1, e: "« collect a meal voucher at the customer service desk »." },
  { id: "talk3a", c: "talk", p: "talk3", q: "What is the talk mainly about?", o: ["A new mobile application", "A hiring plan", "An office move", "A quarterly budget"], a: 0, e: "Le sujet est annoncé au début : « Our new mobile app »." },
  { id: "talk3b", c: "talk", p: "talk3", q: "What problem have some users reported?", o: ["The checkout is slow.", "The search function is hard to use.", "The app is too expensive.", "The app often crashes."], a: 1, e: "« the search function is difficult to use ». Piège : la checkout est citée comme un point positif." },
  { id: "talk3c", c: "talk", p: "talk3", q: "What does the speaker ask the marketing team to do?", o: ["Design an advertising campaign", "Help find participants for interviews", "Write a feedback report", "Lower the app's price"], a: 1, e: "« help them recruit participants » → trouver des personnes pour les entretiens." }
];
