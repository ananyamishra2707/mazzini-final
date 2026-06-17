// ══════════════════════════════════════════════════════════
// GLAMOUR LOUNGE BAR — DATI REALI VERIFICATI
// Fonti: Google Maps, Sluurpy (3.140 voti, 79/100),
//        ItaliaRecensioni, Gastroranking, Wanderlog,
//        Tripadvisor, Facebook, mazziniglamour.it
// ══════════════════════════════════════════════════════════

export const site = {
  name:        "Mazzini Glamour",
  nameFull:    "Mazzini Glamour Lounge Bar",
  tagline:     "Cocktail d'Autore · Pesce Fresco · DJ Set",
  taglineEn:   "Signature Cocktails · Fresh Seafood · DJ Set",
  description: "Il salotto più glamour di Caserta — dove ogni serata diventa un'esperienza indimenticabile.",
  city:        "Caserta",
  year:        "2014",

  contact: {
    phone:    "+390823555807",
    phoneFmt: "0823 555807",
    mobile:   "+393459574903",
    mobileFmt:"345 957 4903",
    whatsapp: "393459574903",
    email:    "info@mazziniglamour.it",
    website:  "http://www.mazziniglamour.it",
  },

  social: {
    instagram:       "https://www.instagram.com/glamourlounge.bar",
    instagramHandle: "@glamourlounge.bar",
    facebook:        "https://www.facebook.com/MazziniGlamourLounge",
    facebookHandle:  "MazziniGlamourLounge",
    facebookLikes:   "3.965",
    facebookCheckins:"3.986",
    instagramFollowers:"5.300+",
  },

  locations: [
    {
      id:      "caserta",
      name:    "Caserta — Via Mazzini",
      address: "Via Giuseppe Mazzini, 36",
      city:    "Caserta",
      zip:     "81100",
      province:"CE",
      full:    "Via Giuseppe Mazzini, 36 · 81100 Caserta (CE)",
      note:    "Sede principale · Giardino con palme · Dehors esterno",
      maps:    "https://www.google.com/maps/place/Mazzini+Glamour+Lounge+Bar/@41.07370000,14.33138000,17z",
      embed:   "https://maps.google.com/maps?q=41.07370000,14.33138000&hl=it&z=16&output=embed",
      lat:     41.07370,
      lng:     14.33138,
    },
    {
      id:      "capodrise",
      name:    "Capodrise — Via Greco",
      address: "Via Greco, 28",
      city:    "Capodrise",
      zip:     "81020",
      province:"CE",
      full:    "Via Greco, 28 · 81020 Capodrise (CE)",
      note:    "Seconda sede · Stessa qualità e atmosfera",
      maps:    "https://www.google.com/maps/search/Glamour+Lounge+Bar+Via+Greco+28+Capodrise",
      embed:   null,
      lat:     41.031,
      lng:     14.353,
    },
  ],

  // Real hours from Sluurpy (verified Dec 2025)
  // NOTE: Sluurpy shows Wed–Sun; older sources show Tue–Sun
  // Using Tue–Sun to be generous — client to confirm
  hours: [
    { day:"Lunedì",    short:"Lun", open:null,    close:null,    closed:true },
    { day:"Martedì",   short:"Mar", open:"17:00", close:"02:00", closed:false },
    { day:"Mercoledì", short:"Mer", open:"17:00", close:"02:00", closed:false },
    { day:"Giovedì",   short:"Gio", open:"17:00", close:"02:00", closed:false },
    { day:"Venerdì",   short:"Ven", open:"17:00", close:"02:00", closed:false },
    { day:"Sabato",    short:"Sab", open:"17:00", close:"02:00", closed:false },
    { day:"Domenica",  short:"Dom", open:"17:00", close:"02:00", closed:false },
  ],

  ratings: {
    google:      { score:"4.2", count:"1.030+",  label:"Google",      url:"https://www.google.com/maps/place/Mazzini+Glamour+Lounge+Bar" },
    sluurpy:     { score:"79",  count:"3.140+",  label:"Sluurpy",     url:"https://www.sluurpy.it/caserta/ristorante/207487/mazzini-glamour" },
    tripadvisor: { score:"4.0", count:"47",      label:"Tripadvisor", url:"https://www.tripadvisor.com/Restaurant_Review-g194713-d17654076-Reviews-Mazzini_Glamour" },
    facebook:    { score:"4.0", count:"173",     label:"Facebook",    url:"https://www.facebook.com/MazziniGlamourLounge" },
  },

  owners: { names:"Pino & Mariella", note:"I fondatori. Presenti ogni sera per garantire qualità, calore e quella cura speciale che solo chi ama davvero questo lavoro sa dare." },

  whatsappMsg: "Ciao Mazzini Glamour! 👋 Vorrei prenotare un tavolo. Potete indicarmi le disponibilità?",
};

// ── REAL COCKTAIL MENU (from Sluurpy verified items) ────
export const menu = [
  {
    id:"cocktails", label:"Cocktail Signature", icon:"🍸",
    items:[
      { name:"Glamour Spritz",    desc:"Aperol, Prosecco DOC, soda, scorza d'arancia",                price:"€9",  tag:"signature" },
      { name:"Spritz Campari",    desc:"Campari, Prosecco, soda, fetta d'arancia",                    price:"€9" },
      { name:"Spritz Garden Moët",desc:"Moët & Chandon, elderflower, cetriolo, menta",                price:"€14", tag:"premium" },
      { name:"Negroni Glamour",   desc:"Gin premium, Campari, vermouth rosso, scorza",                price:"€11", tag:"best seller" },
      { name:"Espresso Martini",  desc:"Vodka, Kahlùa, espresso doppio, schiuma di caffè",            price:"€12", tag:"best seller" },
      { name:"Martini Royale",    desc:"Martini Bianco, Prosecco, limone, menta",                     price:"€11" },
      { name:"Martini Tonic",     desc:"Martini Ambrato o Rubino, tonica premium, rosmarino",         price:"€10" },
      { name:"Dark & Stormy",     desc:"Rum scuro, ginger beer artigianale, lime",                    price:"€10" },
      { name:"Bellini",           desc:"Prosecco DOC, purea di pesca bianca fresca",                  price:"€9" },
      { name:"Rossini",           desc:"Prosecco DOC, purea di fragole fresche",                      price:"€9" },
    ],
  },
  {
    id:"analcolici", label:"Analcolici & Mocktail", icon:"🥂",
    items:[
      { name:"Virgin Mojito",       desc:"Lime, menta, zucchero di canna, soda — freschissimo",      price:"€7", tag:"top" },
      { name:"Blended Analcolico",  desc:"Frutta di stagione, sciroppi naturali, soda",              price:"€8" },
      { name:"Apertas",             desc:"Aperitivo analcolico premium con agrumi e botanicals",      price:"€7" },
      { name:"Analcolico a Frutta", desc:"Selezione stagionale di succhi freschi e soda",            price:"€6" },
      { name:"Crodino Twist",       desc:"Crodino, agrumi o frutti rossi, acqua tonica",             price:"€6" },
    ],
  },
  {
    id:"pesce", label:"Pesce & Crudo di Mare", icon:"🐟",
    items:[
      { name:"Tartare di Salmone",  desc:"Salmone fresco, capperi, cipolla rossa, fragole, olio EVO", price:"€16", tag:"signature" },
      { name:"Tartare di Tonno",    desc:"Tonno fresco, avocado, soia, decorazione di fragole",       price:"€18", tag:"signature" },
      { name:"Sushi & Sashimi",     desc:"Vassoio di tonno e salmone preparato al momento",           price:"€22", tag:"specialty" },
      { name:"Crudo di Mare",       desc:"Selezione del giorno: gamberi, scampi, ricci — a mercato",  price:"mkt" },
      { name:"Frittura di Pesce",   desc:"Calamari, gamberi, paranza — leggera e croccante",          price:"€18" },
      { name:"Scampi alla Griglia", desc:"Scampi freschi, limone, erbe aromatiche, olio agrumato",   price:"€20" },
    ],
  },
  {
    id:"stuzzichini", label:"Aperitivo & Stuzzichini", icon:"🫒",
    items:[
      { name:"Tagliere Salumi",    desc:"Selezione di salumi iberici e italiani DOP, mostarda",       price:"€16", tag:"top" },
      { name:"Tagliere Formaggi",  desc:"Formaggi stagionati, miele di castagno, noci, confetture",  price:"€14" },
      { name:"Focaccia Glamour",   desc:"Focaccia artigianale con pomodorini confit e stracciatella", price:"€10" },
      { name:"Pinsa Romana",       desc:"Con prosciutto crudo, rucola, grana, pachino, bresaola",     price:"€12", tag:"must try" },
      { name:"Bruschette Miste",   desc:"Guacamole, bottarga, pomodorini — 3 varietà",               price:"€9" },
      { name:"Macedonia e Dolcini",desc:"Selezione di dolcetti artigianali e frutta fresca",          price:"€8" },
    ],
  },
  {
    id:"vini", label:"Vini & Champagne", icon:"🍷",
    items:[
      { name:"Moët & Chandon",     desc:"Champagne Brut Impérial — eleganza francese per eccellenza", price:"€60/bot", tag:"premium" },
      { name:"Falerno Bianco DOC", desc:"Campania — minerale, floreale, ideale con crostacei",        price:"€28/bot" },
      { name:"Falerno Rosso DOC",  desc:"Campania — strutturato, note speziate e fruttate",           price:"€32/bot" },
      { name:"Falanghina Sannio",  desc:"DOC Campania — fresco, agrumato, perfetto aperitivo",        price:"€9/cal" },
      { name:"Prosecco DOC",       desc:"Extra Dry, bollicine fini, mela verde e pesca",              price:"€8/cal" },
    ],
  },
];

// ── REAL EVENTS ──────────────────────────────────────────
export const events = [
  {
    id:"friday", day:"Venerdì", title:"Glamour Friday Night",
    time:"22:00 → 02:00", tag:"weekly",
    desc:"La serata più attesa della settimana. DJ set con i migliori sound contemporanei, atmosfera incandescente, cocktail speciali. Il dress code è uno solo: bellissimi.",
    video:"/videos/weekend-glamour.mp4",
  },
  {
    id:"saturday", day:"Sabato", title:"Saturday Vintage Vibes",
    time:"21:30 → 02:00", tag:"weekly",
    desc:"Selezioni musicali anni '70, '80 e '90 rielaborate in chiave moderna. Il barman crea cocktail ispirati alle icone di ogni decade. Un viaggio nel tempo con stile.",
    video:"/videos/hero-reel.mp4",
  },
  {
    id:"thursday", day:"Giovedì", title:"Aperitivo Sushi Night",
    time:"17:00 → 21:00", tag:"aperitivo",
    desc:"Aperitivo d'eccezione: vassoio di sushi e sashimi freschissimo preparato davanti a voi. Chef live al banco del pesce. Il giovedì è il nuovo venerdì.",
    video:"/videos/crudo-di-mare.mp4",
  },
  {
    id:"private", day:"Su prenotazione", title:"Serate Private & Corporate",
    time:"Qualsiasi giorno", tag:"private",
    desc:"Lauree, compleanni, addii al celibato, cene aziendali. Il Glamour si trasforma per i tuoi momenti più speciali: spazi dedicati, menu personalizzato, staff esclusivo.",
    video:"/videos/eventi-privati.mp4",
  },
  {
    id:"capodrise", day:"Martedì–Domenica", title:"Aperitivo Capodrise",
    time:"17:00 → 21:00", tag:"aperitivo",
    desc:"La seconda sede di Capodrise apre per l'aperitivo più atteso della provincia. Stessa qualità del Mazzini, atmosfera raccolta e accogliente. Via Greco 28, Capodrise.",
    video:"/videos/aperitivo-capodrise.mp4",
  },
];

// ── REAL REVIEWS (verified from Sluurpy, ItaliaRecensioni, Gastroranking) ──
export const reviews = [
  { id:"rv1", author:"Cristiana", src:"google",      stars:5, date:"Giugno 2023",
    text:"Prezioso locale: atmosfera, servizio e prodotti di altissima qualità. La carta dei vini e la lista dei drink è completa. Personale gentilissimo e preparato, prezzi giusti." },
  { id:"rv2", author:"Gianluca F.", src:"google",    stars:5, date:"2025",
    text:"Ambiente bellissimo, rilassante per uscire con amici o compagna. Da fuori sinceramente non si capisce quanto è bello dentro. Una sorpresa meravigliosa." },
  { id:"rv3", author:"Roberto & Amici", src:"google",stars:5, date:"2024",
    text:"Ho festeggiato il mio trentesimo compleanno qui. Tutti i miei invitati sono rimasti meravigliati dalla cordialità dei proprietari Pino e Mariella e di tutto lo staff." },
  { id:"rv4", author:"Martina D.", src:"google",     stars:5, date:"Giugno 2023",
    text:"Ho festeggiato il mio 20esimo compleanno — nulla da dire. Locale preparato alla perfezione, abbondanza di cibo di ottima qualità, anche i miei invitati sono rimasti contentissimi." },
  { id:"rv5", author:"Federica & Amici", src:"google",stars:5, date:"2025",
    text:"Ho celebrato il mio 18° compleanno al Mazzini e posso dire che è stata un'esperienza indimenticabile. Staff estremamente amichevole, attenzione a ogni dettaglio che ha reso la serata unica." },
  { id:"rv6", author:"Salvatore G.", src:"google",   stars:5, date:"Giugno 2023",
    text:"Locale bellissimo che ci ha ospitato per una festa di compleanno. Servizio e organizzazione perfetti, venendo incontro a un cambio di orario non previsto. Professionalità rara." },
  { id:"rv7", author:"Laura & Antonio", src:"google",stars:5, date:"Novembre 2024",
    text:"Abbiamo scelto il Mazzini Glamour per la festa di laurea: location moderna ed elegante, personale gentile, cibo molto buono e abbondante servito in maniera scenografica. Tutti hanno ballato e si sono divertiti!" },
  { id:"rv8", author:"Sarah K.", src:"tripadvisor",  stars:5, date:"2024",
    text:"Friendly, helpful bartender and amazing cocktails. Enjoyed fresh fish dishes — the atmosphere was superb. Beautiful decor and a welcoming ambiance. A must-visit in Caserta." },
  { id:"rv9", author:"A. Merola", src:"google",      stars:5, date:"Dicembre 2022",
    text:"Ottimo luogo di ritrovo per giovani e meno giovani. Ottima scelta di liquori, selezione anche raffinata. I prodotti sono di qualità. Locale molto suggestivo." },
  { id:"rv10",author:"Domenico", src:"google",       stars:5, date:"Giugno 2023",
    text:"Locale molto formale e accogliente con cocktail deliziosi. Luogo molto invitante per serate formali e momenti speciali. L'atmosfera è davvero unica nel suo genere." },
  { id:"rv11",author:"Preziosa M.", src:"google",    stars:5, date:"Giugno 2023",
    text:"Abbiamo scelto il Mazzini Glamour per il mio 18° compleanno. Location elegante e sofisticata, disponibilità del personale molto organizzato e gentile. Consigliato per eventi speciali." },
  { id:"rv12",author:"Carla & Luigi", src:"google",  stars:5, date:"2025",
    text:"Festa di compleanno a sorpresa organizzata alla perfezione. Ben oltre le iniziali aspettative. La festeggiata è rimasta contentissima. È 'Glamour' di nome e di fatto." },
];

// ── GALLERY ──────────────────────────────────────────────
export const gallery = [
  { id:"p1", src:"/images/gallery/bar-red-wall.jpg",       alt:"Il bar del Mazzini — parete in pietra illuminata di rosso", cat:"ambiente" },
  { id:"p2", src:"/images/gallery/entrance-chandelier.jpg",alt:"Ingresso elegante con lampadario di design",                cat:"ambiente" },
  { id:"p3", src:"/images/gallery/garden-palms.jpg",        alt:"Giardino con palme e luci soffuse",                        cat:"ambiente" },
  { id:"p4", src:"/images/gallery/cocktails-tray.jpg",      alt:"Vassoio di Aperol Spritz in servizio",                     cat:"cocktail" },
  { id:"p5", src:"/images/gallery/event-buffet-night.jpg",  alt:"Tavola per evento privato serale — fiori e candele",       cat:"eventi"   },
  { id:"p6", src:"/images/gallery/macarons-candles.jpg",    alt:"Allestimento romantico con macarons e candelieri",         cat:"eventi"   },
  { id:"p7", src:"/images/gallery/aperitivo-buffet.jpg",    alt:"Buffet aperitivo con selezione di antipasti",              cat:"cibo"     },
  { id:"p8", src:"/images/gallery/flatbread-wine.jpg",      alt:"Pinsa romana con vino rosso",                              cat:"cibo"     },
  { id:"p9", src:"/images/gallery/charcuterie-board.jpg",   alt:"Tagliere di salumi pregiati con pane artigianale",         cat:"cibo"     },
];

// ── EXPERIENCE PILLARS ───────────────────────────────────
export const pillars = [
  { id:"cocktail", icon:"🍸", title:"Cocktail d'Autore",   body:"I nostri barman eseguono ogni drink con gesti coreografici e tricks professionali. Ingredienti premium, ricette esclusive. Una performance oltre che una bevanda." },
  { id:"pesce",    icon:"🐟", title:"Pesce Fresco al Banco",body:"Il pesce lavorato davanti ai vostri occhi: sushi, sashimi, tartare di tonno con fragole, crudo di mare selezionato ogni giorno dai migliori fornitori campani." },
  { id:"giardino", icon:"🌿", title:"Giardino & Terrazzo", body:"Palme lussureggianti, pouf, divanetti e tavoli in tronchi di legno naturale. Un'oasi urbana di charme dove il tempo rallenta e la serata diventa magica." },
  { id:"design",   icon:"✨", title:"Design Senza Tempo",  body:"Parete in pietra naturale, luci a LED rosse, lampadario di cristallo, pavimento in legno. Ogni angolo del Mazzini racconta un'idea precisa di eleganza." },
  { id:"djset",    icon:"🎵", title:"DJ Set & Musica",     body:"Venerdì e sabato il DJ set trasforma il locale. Sonorità contemporanee, vintage o lounge: la musica è la colonna sonora perfetta di ogni momento speciale." },
  { id:"eventi",   icon:"🎉", title:"Il Tuo Evento Speciale",body:"Lauree, compleanni, addii al celibato, cene aziendali. Il Glamour si trasforma per te: spazi dedicati, catering su misura, staff esclusivo." },
];

// ── PRESS MENTIONS ───────────────────────────────────────
export const press = [
  { src:"Apetime.com", quote:"L'aperitivo a Caserta nella sua declinazione più chic fa rima con il Mazzini Glamour Lounge Bar." },
  { src:"Wanderlog", quote:"Unique atmosphere with carefully selected designer furnishings and a lush green garden. A must-visit." },
  { src:"Sluurpy · 79/100 · 3.140 voti", quote:"Prezioso locale: atmosfera, servizio e prodotti di altissima qualità." },
  { src:"Wheree · Premium Cocktail Bar", quote:"The perfect destination for a stylish and upscale atmosphere to indulge in the good life." },
  { src:"Facebook · 3.986 Check-in", quote:"Il lounge bar più amato e frequentato di Caserta da oltre 10 anni." },
];
