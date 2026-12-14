/* Immobiliare Timavo – traduzioni dell'interfaccia (inglese, tedesco).
   Le descrizioni degli annunci restano in italiano, come sul sito dell'agenzia.
   Ogni voce: "testo italiano": ["English", "Deutsch"] */
(function () {
"use strict";
const D = {
// barra, navigazione
"Vai al contenuto": ["Skip to content", "Zum Inhalt"],
"Cerca": ["Search", "Suchen"],
"Aggiorna": ["Refresh", "Aktualisieren"],
"Immobili": ["Properties", "Immobilien"],
"Mappa": ["Map", "Karte"],
"Preferiti": ["Saved", "Merkliste"],
"Valuta": ["Valuation", "Bewertung"],
"Agenzia": ["Agency", "Agentur"],
"Contatti": ["Contact", "Kontakt"],
"Immobiliare Timavo, home": ["Immobiliare Timavo, home", "Immobiliare Timavo, Startseite"],
"Cerca per zona, comune o riferimento": ["Search by area, town or reference", "Suche nach Gebiet, Ort oder Referenz"],
"Immobili trovati": ["Properties found", "Gefundene Immobilien"],
"Aggiorna l'app e gli annunci": ["Refresh the app and listings", "App und Anzeigen aktualisieren"],
"Sezioni": ["Sections", "Bereiche"],
"Lingua": ["Language", "Sprache"],
// home
"Da oltre 40 anni la casa giusta a Reggio Emilia": ["The right home in Reggio Emilia for over 40 years", "Seit über 40 Jahren das richtige Zuhause in Reggio Emilia"],
"Compravendite, affitti e valutazioni a Reggio Emilia, Albinea e provincia, con le persone che conoscono il territorio.": ["Sales, rentals and valuations in Reggio Emilia, Albinea and the surrounding province, with people who know the area.", "Verkauf, Vermietung und Bewertung in Reggio Emilia, Albinea und Umgebung – mit Menschen, die die Gegend kennen."],
"anni di attività": ["years in business", "Jahre Erfahrung"],
"immobili": ["properties", "Immobilien"],
"sedi": ["offices", "Büros"],
"Vedi sulla mappa": ["View on map", "Auf der Karte ansehen"],
"La nostra storia": ["Our story", "Unsere Geschichte"],
"Vendita": ["Sale", "Kauf"],
"Affitto": ["Rent", "Miete"],
"Tutti": ["All", "Alle"],
"Ultimi arrivi": ["Just listed", "Neu eingetroffen"],
"Gli immobili inseriti più di recente, prima le case.": ["The most recently listed properties, homes first.", "Die zuletzt eingestellten Immobilien, Wohnungen und Häuser zuerst."],
"In evidenza": ["Featured", "Empfohlen"],
"Gli immobili che l'agenzia mette in primo piano.": ["Properties the agency is highlighting.", "Immobilien, die die Agentur besonders empfiehlt."],
"Nuovo": ["New", "Neu"],
"Precedenti": ["Previous", "Zurück"],
"Successivi": ["Next", "Weiter"],
// elenco e filtri
"Tutti gli immobili": ["All properties", "Alle Immobilien"],
"Filtri": ["Filters", "Filter"],
"Categoria": ["Category", "Kategorie"],
"Tutte": ["All", "Alle"],
"Residenziali": ["Residential", "Wohnen"],
"Commerciali": ["Commercial", "Gewerbe"],
"Terreni": ["Land", "Grundstücke"],
"Comune": ["Town", "Ort"],
"Tutti i comuni": ["All towns", "Alle Orte"],
"Tipologia": ["Type", "Objektart"],
"Ogni tipologia": ["Any type", "Alle Objektarten"],
"Prezzo (€)": ["Price (€)", "Preis (€)"],
"Prezzo minimo": ["Minimum price", "Mindestpreis"],
"Prezzo massimo": ["Maximum price", "Höchstpreis"],
"da, es. 100.000": ["from, e.g. 100,000", "von, z. B. 100.000"],
"a, es. 300.000": ["to, e.g. 300,000", "bis, z. B. 300.000"],
"Camere": ["Bedrooms", "Schlafzimmer"],
"Qualsiasi": ["Any", "Beliebig"],
"1 o più": ["1 or more", "1 oder mehr"],
"2 o più": ["2 or more", "2 oder mehr"],
"3 o più": ["3 or more", "3 oder mehr"],
"4 o più": ["4 or more", "4 oder mehr"],
"Solo con giardino": ["Garden only", "Nur mit Garten"],
"Con giardino": ["With garden", "Mit Garten"],
"con giardino": ["with garden", "mit Garten"],
"🔔 Salva ricerca": ["🔔 Save search", "🔔 Suche speichern"],
"Azzera": ["Reset", "Zurücksetzen"],
"Azzera filtri": ["Clear filters", "Filter löschen"],
"Mostra immobili": ["Show properties", "Immobilien anzeigen"],
"Nessun risultato": ["No results", "Keine Ergebnisse"],
"Ordina": ["Sort", "Sortieren"],
"Più recenti": ["Newest", "Neueste"],
"Prezzo crescente": ["Price: low to high", "Preis aufsteigend"],
"Prezzo decrescente": ["Price: high to low", "Preis absteigend"],
"Superficie maggiore": ["Largest first", "Größte zuerst"],
"Caricamento…": ["Loading…", "Wird geladen…"],
"Nessun immobile con questi filtri": ["No properties match these filters", "Keine Immobilien mit diesen Filtern"],
"Prova ad allargare la ricerca, oppure lasciaci la tua richiesta: ti avvisiamo noi.": ["Try widening your search, or leave us a request and we'll let you know.", "Erweitern Sie die Suche oder hinterlassen Sie uns eine Anfrage – wir melden uns."],
"Lascia una richiesta": ["Leave a request", "Anfrage hinterlassen"],
"Prezzo su richiesta": ["Price on request", "Preis auf Anfrage"],
"/mese": ["/month", "/Monat"],
"Inf. Ns. Uffici": ["Ask our offices", "Preis auf Anfrage"],
"Via Torino, 1 e Via G. Mazzini, 25": ["Via Torino, 1 and Via G. Mazzini, 25", "Via Torino, 1 und Via G. Mazzini, 25"],
"© 2026 Immobiliare Timavo S.r.l. · Viale Timavo, 3 · 42121 Reggio Emilia (RE) · R.E.A. RE-308617 · P. IVA 02733150359 · Capitale sociale € 10.000,00": ["© 2026 Immobiliare Timavo S.r.l. · Viale Timavo, 3 · 42121 Reggio Emilia (RE) · R.E.A. RE-308617 · VAT no. 02733150359 · Share capital €10,000.00", "© 2026 Immobiliare Timavo S.r.l. · Viale Timavo, 3 · 42121 Reggio Emilia (RE) · R.E.A. RE-308617 · USt-IdNr. 02733150359 · Stammkapital 10.000,00 €"],
"Salva nei preferiti": ["Save", "Merken"],
"Foto precedente": ["Previous photo", "Vorheriges Foto"],
"Foto successiva": ["Next photo", "Nächstes Foto"],
"Non è stato possibile caricare gli immobili. Riprova tra poco.": ["Properties could not be loaded. Please try again shortly.", "Die Immobilien konnten nicht geladen werden. Bitte versuchen Sie es gleich noch einmal."],
// mappa
"Mappa degli immobili": ["Property map", "Immobilienkarte"],
"Mappa interattiva degli immobili": ["Interactive property map", "Interaktive Immobilienkarte"],
"Contratto": ["Contract", "Vertrag"],
"In vendita": ["For sale", "Zu verkaufen"],
"In affitto": ["For rent", "Zu vermieten"],
"Tutte le categorie": ["All categories", "Alle Kategorien"],
"Prezzo massimo (€)": ["Maximum price (€)", "Höchstpreis (€)"],
"Mostra": ["Show", "Anzeigen"],
"Disegna zona": ["Draw area", "Gebiet zeichnen"],
"Cancella zona": ["Clear area", "Gebiet löschen"],
"Disegna una zona sulla mappa": ["Draw an area on the map", "Ein Gebiet auf der Karte zeichnen"],
"Cancella la zona disegnata": ["Clear the drawn area", "Gezeichnetes Gebiet löschen"],
"Vicino a me": ["Near me", "In meiner Nähe"],
"Immobili vicino a me": ["Properties near me", "Immobilien in meiner Nähe"],
"Vicino a te": ["Near you", "In Ihrer Nähe"],
"Zona disegnata": ["Drawn area", "Gezeichnetes Gebiet"],
"Traccia col dito il contorno della zona": ["Trace the outline of the area with your finger", "Umriss des Gebiets mit dem Finger nachzeichnen"],
"Disegna un'area più grande": ["Draw a larger area", "Zeichnen Sie ein größeres Gebiet"],
"Nessun immobile in questa zona con i filtri scelti": ["No properties in this area with the chosen filters", "Keine Immobilien in diesem Gebiet mit den gewählten Filtern"],
"Torna a Reggio Emilia": ["Back to Reggio Emilia", "Zurück nach Reggio Emilia"],
"Chiudi elenco": ["Close list", "Liste schließen"],
"Immobili nell'area": ["Properties in this area", "Immobilien im Gebiet"],
"Muovi la mappa o tocca una zona.": ["Move the map or tap an area.", "Karte verschieben oder ein Gebiet antippen."],
"In vendita, dal prezzo più basso.": ["For sale, lowest price first.", "Zu verkaufen, günstigste zuerst."],
"In affitto, dal canone più basso.": ["For rent, lowest rent first.", "Zu vermieten, günstigste zuerst."],
"Fuori dalla mappa di Reggio Emilia": ["Outside the Reggio Emilia map", "Außerhalb der Karte von Reggio Emilia"],
"Mappa non disponibile.": ["Map not available.", "Karte nicht verfügbar."],
"Mappa semplificata. Per la mappa dettagliata serve il consenso.": ["Simplified map. The detailed map needs your consent.", "Vereinfachte Karte. Für die detaillierte Karte ist Ihre Zustimmung nötig."],
"Attiva": ["Enable", "Aktivieren"],
"Posizione non disponibile su questo dispositivo": ["Location is not available on this device", "Standort auf diesem Gerät nicht verfügbar"],
"Per vedere gli immobili vicini consenti l'accesso alla posizione": ["Allow location access to see nearby properties", "Erlauben Sie den Standortzugriff, um Immobilien in der Nähe zu sehen"],
"Posizione non trovata, riprova": ["Location not found, please try again", "Standort nicht gefunden, bitte erneut versuchen"],
// preferiti e ricerche
"I tuoi preferiti": ["Your saved items", "Ihre Merkliste"],
"Gli immobili salvati restano su questo dispositivo.": ["Saved properties stay on this device.", "Gemerkte Immobilien bleiben auf diesem Gerät."],
"Ricerche salvate": ["Saved searches", "Gespeicherte Suchen"],
"Immobili preferiti": ["Saved properties", "Gemerkte Immobilien"],
"Nessun preferito": ["Nothing saved yet", "Noch nichts gemerkt"],
"Tocca il cuore su un immobile per salvarlo qui.": ["Tap the heart on a property to save it here.", "Tippen Sie auf das Herz, um eine Immobilie hier zu merken."],
"Sfoglia gli immobili": ["Browse properties", "Immobilien ansehen"],
"Vedi": ["View", "Ansehen"],
"Elimina": ["Delete", "Löschen"],
"🔔 Ricevi un avviso sul telefono": ["🔔 Get alerts on your phone", "🔔 Benachrichtigungen aufs Handy"],
"Una notifica quando arriva un immobile adatto, anche ad app chiusa.": ["A notification when a matching property comes in, even with the app closed.", "Eine Benachrichtigung, sobald eine passende Immobilie kommt – auch bei geschlossener App."],
"Su iPhone aggiungi prima l'app alla schermata Home.": ["On iPhone, first add the app to your Home Screen.", "Auf dem iPhone fügen Sie die App zuerst zum Home-Bildschirm hinzu."],
"Attiva avvisi": ["Turn on alerts", "Benachrichtigungen aktivieren"],
"🔔 Avvisi attivi su questo dispositivo": ["🔔 Alerts are on for this device", "🔔 Benachrichtigungen auf diesem Gerät aktiv"],
"Ti mandiamo una notifica quando arriva un immobile adatto alle tue ricerche.": ["We'll notify you when a property matching your searches comes in.", "Wir benachrichtigen Sie, sobald eine passende Immobilie eingeht."],
"Disattiva": ["Turn off", "Deaktivieren"],
"Avvisi attivati ✓": ["Alerts turned on ✓", "Benachrichtigungen aktiviert ✓"],
"Avvisi disattivati": ["Alerts turned off", "Benachrichtigungen deaktiviert"],
"Avvisi non attivati: puoi abilitarli dalle impostazioni del browser": ["Alerts not enabled: you can allow them in your browser settings", "Benachrichtigungen nicht aktiviert: Sie können sie in den Browsereinstellungen erlauben"],
"Questo browser non supporta gli avvisi": ["This browser does not support alerts", "Dieser Browser unterstützt keine Benachrichtigungen"],
"Non è stato possibile attivare gli avvisi, riprova": ["Alerts could not be turned on, please try again", "Benachrichtigungen konnten nicht aktiviert werden, bitte erneut versuchen"],
"Su iPhone: aggiungi prima l'app alla schermata Home, poi attiva gli avvisi": ["On iPhone: add the app to your Home Screen first, then turn on alerts", "Auf dem iPhone: App zuerst zum Home-Bildschirm hinzufügen, dann Benachrichtigungen aktivieren"],
"Ricerca già salvata": ["Search already saved", "Suche bereits gespeichert"],
"Ricerca salvata in Preferiti": ["Search saved in Saved", "Suche in der Merkliste gespeichert"],
"Ricerca salvata: ti avvisiamo dei nuovi immobili": ["Search saved: we'll let you know about new properties", "Suche gespeichert: wir melden neue Immobilien"],
"Vuoi un avviso quando arriva un immobile così?": ["Want an alert when a property like this comes in?", "Benachrichtigung bei passenden neuen Immobilien?"],
"Sì, avvisami": ["Yes, notify me", "Ja, benachrichtigen"],
"No grazie": ["No thanks", "Nein danke"],
"Vendita e affitto": ["Sale and rent", "Kauf und Miete"],
// valutazione
"Quanto vale la tua casa?": ["What is your home worth?", "Was ist Ihre Immobilie wert?"],
"Valutazione gratuita: un professionista di Immobiliare Timavo prende in carico la richiesta e in breve tempo ricevi la stima del tuo immobile.": ["Free valuation: an Immobiliare Timavo professional takes on your request and you receive an estimate for your property shortly.", "Kostenlose Bewertung: Ein Experte von Immobiliare Timavo übernimmt Ihre Anfrage und Sie erhalten in Kürze eine Schätzung Ihrer Immobilie."],
"Devi vendere o affittare?": ["Selling or letting?", "Möchten Sie verkaufen oder vermieten?"],
"Affidati a noi: mettiamo a disposizione energie e competenze per proporre il tuo immobile sul mercato nel modo più efficace.": ["Rely on us: we put our energy and expertise into marketing your property as effectively as possible.", "Vertrauen Sie uns: Wir setzen Energie und Erfahrung ein, um Ihre Immobilie bestmöglich zu vermarkten."],
"Tipologia immobile *": ["Property type *", "Objektart *"],
"Appartamento": ["Apartment", "Wohnung"],
"Casa singola": ["Detached house", "Einfamilienhaus"],
"Rustico": ["Farmhouse", "Landhaus"],
"Villetta a schiera/abbinata": ["Terraced / semi-detached house", "Reihen- / Doppelhaus"],
"Villa": ["Villa", "Villa"],
"Altro residenziale": ["Other residential", "Sonstiges Wohnen"],
"Ufficio": ["Office", "Büro"],
"Negozio": ["Shop", "Ladenlokal"],
"Laboratorio": ["Workshop", "Werkstatt"],
"Capannone": ["Warehouse", "Halle"],
"Altro commerciale": ["Other commercial", "Sonstiges Gewerbe"],
"Terreno": ["Land plot", "Grundstück"],
"Comune *": ["Town *", "Ort *"],
"Indirizzo o zona": ["Address or area", "Adresse oder Gebiet"],
"Superficie (m²) *": ["Floor area (m²) *", "Fläche (m²) *"],
"Numero di camere": ["Number of bedrooms", "Anzahl Schlafzimmer"],
"Composizione immobile *": ["Layout of the property *", "Raumaufteilung *"],
"Es. soggiorno, cucina abitabile, 2 camere, bagno, balcone, garage": ["E.g. living room, kitchen, 2 bedrooms, bathroom, balcony, garage", "Z. B. Wohnzimmer, Küche, 2 Schlafzimmer, Bad, Balkon, Garage"],
"Avanti": ["Next", "Weiter"],
"Indietro": ["Back", "Zurück"],
"Nome *": ["First name *", "Vorname *"],
"Cognome *": ["Last name *", "Nachname *"],
"Email *": ["Email *", "E-Mail *"],
"Telefono *": ["Phone *", "Telefon *"],
"Autorizzo il trattamento dei miei dati personali (": ["I consent to the processing of my personal data (", "Ich stimme der Verarbeitung meiner personenbezogenen Daten zu ("],
"informativa privacy": ["privacy notice", "Datenschutzhinweis"],
"Invia richiesta": ["Send request", "Anfrage senden"],
"Compila i campi obbligatori (*).": ["Please fill in the required fields (*).", "Bitte füllen Sie die Pflichtfelder (*) aus."],
// agenzia
"Immobiliare Timavo lavora sul mercato immobiliare da oltre quarant'anni: prima a Reggio Emilia, dalla sede di Viale Timavo, poi anche con gli uffici di Albinea e di Forte dei Marmi. Ci occupiamo di compravendite, locazioni e assistenza tecnica.": ["Immobiliare Timavo has worked in real estate for more than forty years: first in Reggio Emilia, from the Viale Timavo office, then also from offices in Albinea and Forte dei Marmi. We handle sales, rentals and technical assistance.", "Immobiliare Timavo ist seit über vierzig Jahren auf dem Immobilienmarkt tätig: zuerst in Reggio Emilia vom Büro in der Viale Timavo aus, später auch mit Büros in Albinea und Forte dei Marmi. Wir kümmern uns um Verkauf, Vermietung und technische Beratung."],
"Le radici a Reggio Emilia": ["Roots in Reggio Emilia", "Wurzeln in Reggio Emilia"],
"La sede storica in Viale Timavo 3, a due passi dal centro, da cui l'agenzia prende il nome.": ["The original office at Viale Timavo 3, a short walk from the centre, which gives the agency its name.", "Das Stammhaus in der Viale Timavo 3, nur wenige Schritte vom Zentrum, nach dem die Agentur benannt ist."],
"Albinea e le colline": ["Albinea and the hills", "Albinea und die Hügel"],
"L'ufficio di Via Crocioni segue ville, case indipendenti e nuove costruzioni sulle prime colline.": ["The Via Crocioni office handles villas, detached houses and new builds in the foothills.", "Das Büro in der Via Crocioni betreut Villen, freistehende Häuser und Neubauten in den Hügeln."],
"Con Immobiliare Timavo Forte dei Marmi, in Via Torino, il gruppo arriva in Versilia.": ["With Immobiliare Timavo Forte dei Marmi, in Via Torino, the group reaches Versilia.", "Mit Immobiliare Timavo Forte dei Marmi in der Via Torino ist die Gruppe auch in der Versilia vertreten."],
"Oggi": ["Today", "Heute"],
"Un gruppo di agenzie tra Emilia-Romagna e Toscana, associato FIAIP, che segue anche nuove costruzioni e progetti di ristrutturazione.": ["A group of agencies in Emilia-Romagna and Tuscany, a FIAIP member, also handling new builds and renovation projects.", "Eine Gruppe von Agenturen in der Emilia-Romagna und der Toskana, FIAIP-Mitglied, die auch Neubauten und Sanierungsprojekte betreut."],
"Chi siamo": ["About us", "Über uns"],
"Immobiliare Timavo fa parte di un gruppo di agenzie immobiliari presenti in Emilia Romagna e Toscana, che da sempre offrono un servizio che unisce una perfetta conoscenza del mercato immobiliare e un'elevata professionalità.": ["Immobiliare Timavo is part of a group of real-estate agencies in Emilia-Romagna and Tuscany that have always combined in-depth knowledge of the property market with a high level of professionalism.", "Immobiliare Timavo gehört zu einer Gruppe von Immobilienagenturen in der Emilia-Romagna und der Toskana, die seit jeher fundierte Marktkenntnis mit hoher Professionalität verbinden."],
"A Reggio Emilia proponiamo immobili importanti: appartamenti, ville prestigiose, bifamiliari o case singole, sia in vendita che in affitto. Seguiamo i clienti con una consulenza completa, anche tecnica, finanziaria e notarile, fino alla firma del contratto.": ["In Reggio Emilia we offer fine properties: apartments, prestigious villas, two-family and detached houses, for sale and for rent. We support clients with complete advice – technical, financial and notarial – right up to signing the contract.", "In Reggio Emilia bieten wir hochwertige Immobilien an: Wohnungen, exklusive Villen, Zweifamilien- und Einfamilienhäuser, zum Kauf und zur Miete. Wir begleiten unsere Kunden mit umfassender technischer, finanzieller und notarieller Beratung bis zur Vertragsunterzeichnung."],
"Top Agency su Wikicasa": ["Top Agency on Wikicasa", "Top-Agentur auf Wikicasa"],
"Servizi": ["Services", "Leistungen"],
"Compravendita residenziali e commerciali": ["Residential and commercial sales", "Verkauf von Wohn- und Gewerbeimmobilien"],
"Compravendita di terreni": ["Land sales", "Verkauf von Grundstücken"],
"Affitti residenziali e commerciali": ["Residential and commercial lettings", "Vermietung von Wohn- und Gewerbeimmobilien"],
"Valutazione immobili": ["Property valuations", "Immobilienbewertung"],
"Consulenza tecnica per ristrutturazioni e nuovi progetti": ["Technical advice for renovations and new projects", "Technische Beratung für Sanierungen und Neubauprojekte"],
"Gestione permute": ["Property exchanges", "Tauschgeschäfte"],
"Assistenza legale e fiscale": ["Legal and tax assistance", "Rechts- und Steuerberatung"],
"Consulenza mutui bancari": ["Mortgage advice", "Finanzierungsberatung"],
"Le nostre sedi": ["Our offices", "Unsere Büros"],
"Da lunedì a venerdì 9:30–12:30 e 15:30–19:30, sabato 9:30–12:30.": ["Monday to Friday 9:30–12:30 and 15:30–19:30, Saturday 9:30–12:30.", "Montag bis Freitag 9:30–12:30 und 15:30–19:30, Samstag 9:30–12:30."],
"Lun–ven": ["Mon–Fri", "Mo–Fr"],
"Sabato": ["Saturday", "Samstag"],
"Chiama": ["Call", "Anrufen"],
"Email": ["Email", "E-Mail"],
// contatti
"Scrivici": ["Write to us", "Schreiben Sie uns"],
"Nome": ["Name", "Name"],
"Telefono": ["Phone", "Telefon"],
"Messaggio": ["Message", "Nachricht"],
"Ho un immobile da vendere o permutare": ["I have a property to sell or exchange", "Ich habe eine Immobilie zu verkaufen oder zu tauschen"],
"Autorizzo il trattamento dei miei dati personali. *": ["I consent to the processing of my personal data. *", "Ich stimme der Verarbeitung meiner personenbezogenen Daten zu. *"],
"Invia": ["Send", "Senden"],
"Informativa privacy": ["Privacy notice", "Datenschutzhinweis"],
"Titolare del trattamento è Immobiliare Timavo S.r.l., Viale Timavo 3, 42121 Reggio Emilia (RE). I dati inviati tramite i moduli (nome, telefono, email, messaggio) sono usati solo per rispondere alla richiesta e conservati per il tempo necessario. Il sito è ospitato da Netlify Inc. e i moduli sono recapitati via email tramite il servizio FormSubmit: entrambi agiscono come fornitori tecnici. I preferiti restano salvati solo sul tuo dispositivo; il sito non usa cookie di profilazione né statistiche. Dettagli nella": ["The data controller is Immobiliare Timavo S.r.l., Viale Timavo 3, 42121 Reggio Emilia (RE). Data sent through the forms (name, phone, email, message) is used only to answer your request and kept for as long as necessary. The site is hosted by Netlify Inc. and forms are delivered by email through the FormSubmit service: both act as technical providers. Saved items stay only on your device; the site uses no profiling or analytics cookies. Details in the", "Verantwortlicher ist Immobiliare Timavo S.r.l., Viale Timavo 3, 42121 Reggio Emilia (RE). Über die Formulare gesendete Daten (Name, Telefon, E-Mail, Nachricht) werden nur zur Beantwortung Ihrer Anfrage verwendet und so lange wie nötig gespeichert. Die Website wird von Netlify Inc. gehostet, Formulare werden über den Dienst FormSubmit per E-Mail zugestellt; beide sind technische Dienstleister. Die Merkliste bleibt nur auf Ihrem Gerät; die Website verwendet keine Profiling- oder Statistik-Cookies. Details in der"],
"cookie policy": ["cookie policy", "Cookie-Richtlinie"],
". Puoi chiedere accesso, rettifica o cancellazione dei dati scrivendo a info@immobiliaretimavo.com.": [". You can request access to, correction or deletion of your data by writing to info@immobiliaretimavo.com.", ". Auskunft, Berichtigung oder Löschung Ihrer Daten können Sie unter info@immobiliaretimavo.com beantragen."],
"Invio in corso…": ["Sending…", "Wird gesendet…"],
"Richiesta inviata.": ["Request sent.", "Anfrage gesendet."],
"Invio non riuscito.": ["Sending failed.", "Senden fehlgeschlagen."],
"Ti ricontattiamo al più presto. Per urgenze chiama il": ["We'll get back to you as soon as possible. For urgent matters call", "Wir melden uns so bald wie möglich. In dringenden Fällen rufen Sie an:"],
"Riprova tra poco oppure chiamaci al": ["Please try again shortly or call us on", "Bitte versuchen Sie es gleich erneut oder rufen Sie uns an:"],
// piè di pagina
"Note legali": ["Legal", "Rechtliches"],
"Cookie policy": ["Cookie policy", "Cookie-Richtlinie"],
"Preferenze cookie": ["Cookie preferences", "Cookie-Einstellungen"],
// cookie
"Rispettiamo la tua privacy": ["We respect your privacy", "Wir respektieren Ihre Privatsphäre"],
"Usiamo solo strumenti tecnici necessari al funzionamento dell'app (preferiti, ricerche salvate, lingua). Con il tuo consenso carichiamo anche la": ["We only use technical tools the app needs to work (saved items, saved searches, language). With your consent we also load the", "Wir verwenden nur technisch notwendige Mittel für die App (Merkliste, gespeicherte Suchen, Sprache). Mit Ihrer Zustimmung laden wir außerdem die"],
"mappa dettagliata": ["detailed map", "detaillierte Karte"],
"da un servizio esterno (OpenFreeMap), che riceve il tuo indirizzo IP. Nessun cookie di profilazione o pubblicità.": ["from an external service (OpenFreeMap), which receives your IP address. No profiling or advertising cookies.", "von einem externen Dienst (OpenFreeMap), der Ihre IP-Adresse erhält. Keine Profiling- oder Werbe-Cookies."],
"Necessari": ["Necessary", "Notwendig"],
"Sempre attivi: memorizzano sul dispositivo preferiti, ricerche salvate, lingua e la tua scelta sui cookie.": ["Always on: they store saved items, saved searches, language and your cookie choice on the device.", "Immer aktiv: speichern Merkliste, gespeicherte Suchen, Sprache und Ihre Cookie-Wahl auf dem Gerät."],
"Mappa e contenuti esterni": ["Map and external content", "Karte und externe Inhalte"],
"Mappa stradale dettagliata fornita da OpenFreeMap / OpenStreetMap. Se rifiuti, vedi comunque una mappa semplificata.": ["Detailed street map provided by OpenFreeMap / OpenStreetMap. If you decline, you still see a simplified map.", "Detaillierte Straßenkarte von OpenFreeMap / OpenStreetMap. Wenn Sie ablehnen, sehen Sie trotzdem eine vereinfachte Karte."],
"Rifiuta": ["Decline", "Ablehnen"],
"Accetta": ["Accept", "Akzeptieren"],
"Personalizza": ["Customise", "Anpassen"],
"Salva le scelte": ["Save choices", "Auswahl speichern"],
"Accetta tutto": ["Accept all", "Alle akzeptieren"],
"Chiudi e rifiuta": ["Close and decline", "Schließen und ablehnen"],
"Ultimo aggiornamento: dicembre 2026. Titolare: Immobiliare Timavo S.r.l., Viale Timavo 3, 42121 Reggio Emilia (RE), P. IVA 02733150359 – info@immobiliaretimavo.com.": ["Last updated: December 2026. Controller: Immobiliare Timavo S.r.l., Viale Timavo 3, 42121 Reggio Emilia (RE), VAT no. 02733150359 – info@immobiliaretimavo.com.", "Letzte Aktualisierung: Dezember 2026. Verantwortlicher: Immobiliare Timavo S.r.l., Viale Timavo 3, 42121 Reggio Emilia (RE), USt-IdNr. 02733150359 – info@immobiliaretimavo.com."],
"Cosa usiamo": ["What we use", "Was wir verwenden"],
"L'app non usa cookie di profilazione, pubblicitari o statistici. Usa la memoria locale del browser (localStorage) e la cache dell'app solo per funzioni tecniche richieste da te, per cui non serve il consenso.": ["The app uses no profiling, advertising or analytics cookies. It uses the browser's local storage (localStorage) and the app cache only for technical functions you request, which do not require consent.", "Die App verwendet keine Profiling-, Werbe- oder Statistik-Cookies. Sie nutzt den lokalen Speicher des Browsers (localStorage) und den App-Cache nur für von Ihnen angeforderte technische Funktionen, die keine Zustimmung erfordern."],
"Tipo": ["Type", "Art"],
"Finalità": ["Purpose", "Zweck"],
"Durata": ["Duration", "Dauer"],
"Tecnico": ["Technical", "Technisch"],
"Ricorda la tua scelta sui cookie": ["Remembers your cookie choice", "Speichert Ihre Cookie-Wahl"],
"6 mesi": ["6 months", "6 Monate"],
"Preferiti e ricerche salvate": ["Saved items and saved searches", "Merkliste und gespeicherte Suchen"],
"Finché non li cancelli": ["Until you delete them", "Bis Sie sie löschen"],
"Lingua e aspetto scelti": ["Chosen language and appearance", "Gewählte Sprache und Darstellung"],
"Copia temporanea degli annunci per aprire l'app più velocemente": ["Temporary copy of listings so the app opens faster", "Temporäre Kopie der Anzeigen, damit die App schneller startet"],
"20 minuti": ["20 minutes", "20 Minuten"],
"Cache dell'app (service worker)": ["App cache (service worker)", "App-Cache (Service Worker)"],
"Funzionamento offline e aggiornamenti": ["Offline use and updates", "Offline-Nutzung und Updates"],
"Fino al prossimo aggiornamento": ["Until the next update", "Bis zum nächsten Update"],
"Servizi di terze parti": ["Third-party services", "Dienste von Drittanbietern"],
"Servizio": ["Service", "Dienst"],
"Quando": ["When", "Wann"],
"Dati": ["Data", "Daten"],
"OpenFreeMap / OpenStreetMap (mappa dettagliata)": ["OpenFreeMap / OpenStreetMap (detailed map)", "OpenFreeMap / OpenStreetMap (detaillierte Karte)"],
"Solo con il tuo consenso": ["Only with your consent", "Nur mit Ihrer Zustimmung"],
"Indirizzo IP e area di mappa visualizzata": ["IP address and map area viewed", "IP-Adresse und angezeigter Kartenausschnitt"],
"Sempre, per far funzionare il sito": ["Always, to run the site", "Immer, für den Betrieb der Website"],
"Dati tecnici di navigazione (log)": ["Technical browsing data (logs)", "Technische Nutzungsdaten (Logs)"],
"FormSubmit (invio moduli)": ["FormSubmit (form delivery)", "FormSubmit (Formularversand)"],
"Solo quando invii una richiesta": ["Only when you send a request", "Nur wenn Sie eine Anfrage senden"],
"I dati che scrivi nel modulo": ["The data you enter in the form", "Die Daten, die Sie im Formular eingeben"],
"Notifiche push (Google, Apple, Mozilla)": ["Push notifications (Google, Apple, Mozilla)", "Push-Benachrichtigungen (Google, Apple, Mozilla)"],
"Solo se attivi gli avvisi": ["Only if you turn on alerts", "Nur wenn Sie Benachrichtigungen aktivieren"],
"Identificativo anonimo del dispositivo e i criteri della ricerca salvata": ["An anonymous device identifier and your saved search criteria", "Eine anonyme Gerätekennung und die Kriterien Ihrer gespeicherten Suche"],
"Le tue scelte": ["Your choices", "Ihre Wahl"],
"Puoi cambiare idea in qualsiasi momento con \"Preferenze cookie\" in fondo alla pagina. Puoi anche cancellare i dati salvati dalle impostazioni del browser. Per esercitare i diritti previsti dal GDPR (artt. 15-22) scrivi a info@immobiliaretimavo.com; puoi proporre reclamo al Garante per la protezione dei dati personali.": ["You can change your mind at any time with \"Cookie preferences\" at the bottom of the page. You can also delete stored data in your browser settings. To exercise your GDPR rights (Arts. 15-22) write to info@immobiliaretimavo.com; you may lodge a complaint with the Italian Data Protection Authority (Garante).", "Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ unten auf der Seite ändern. Gespeicherte Daten können Sie auch in den Browsereinstellungen löschen. Zur Ausübung Ihrer Rechte nach der DSGVO (Art. 15-22) schreiben Sie an info@immobiliaretimavo.com; Sie können sich bei der italienischen Datenschutzbehörde (Garante) beschweren."],
"Chiudi": ["Close", "Schließen"],
// scheda immobile
"Scheda immobile": ["Property details", "Objektdetails"],
"Superficie": ["Floor area", "Fläche"],
"Piano": ["Floor", "Etage"],
"Ascensore": ["Lift", "Aufzug"],
"Bagni": ["Bathrooms", "Bäder"],
"Garage": ["Garage", "Garage"],
"Cantina": ["Cellar", "Keller"],
"Riscaldamento": ["Heating", "Heizung"],
"Giardino": ["Garden", "Garten"],
"Spese cond.": ["Service charges", "Nebenkosten"],
"Classe energetica": ["Energy class", "Energieklasse"],
"I.P.E.": ["Energy index (I.P.E.)", "Energieindex (I.P.E.)"],
"Descrizione": ["Description (in Italian)", "Beschreibung (auf Italienisch)"],
"Descrizione disponibile in agenzia.": ["Description available at the agency.", "Beschreibung in der Agentur erhältlich."],
"Ti interessa?": ["Interested?", "Interessiert?"],
"Prenota una visita": ["Book a viewing", "Besichtigung buchen"],
"Scrivi una email": ["Send an email", "E-Mail schreiben"],
"Richiedi informazioni": ["Request information", "Informationen anfordern"],
"Condividi immobile": ["Share property", "Immobilie teilen"],
"Scheda pubblicata su immobiliaretimavo.com": ["Listing published on immobiliaretimavo.com", "Anzeige veröffentlicht auf immobiliaretimavo.com"],
"Apri la scheda originale": ["Open the original listing", "Originalanzeige öffnen"],
"Foto a tutto schermo": ["Full-screen photos", "Fotos im Vollbild"],
"Galleria foto": ["Photo gallery", "Fotogalerie"],
"Chiudi galleria": ["Close gallery", "Galerie schließen"],
"Pizzica o tocca due volte per ingrandire": ["Pinch or double-tap to zoom", "Zum Vergrößern zoomen oder doppelt tippen"],
"Foto disponibili in agenzia": ["Photos available at the agency", "Fotos in der Agentur erhältlich"],
"Condividi questo immobile": ["Share this property", "Diese Immobilie teilen"],
"Link dell'immobile": ["Property link", "Link zur Immobilie"],
"Copia link": ["Copy link", "Link kopieren"],
"Copia il riferimento": ["Copy the reference", "Referenz kopieren"],
"Copiato ✓": ["Copied ✓", "Kopiert ✓"],
// mutuo
"Calcola la rata del mutuo": ["Mortgage calculator", "Finanzierungsrechner"],
"Anticipo (€)": ["Deposit (€)", "Eigenkapital (€)"],
"Tasso annuo (%)": ["Annual rate (%)", "Jahreszins (%)"],
"Rata mensile stimata": ["Estimated monthly payment", "Geschätzte Monatsrate"],
"Calcolo indicativo con tasso fisso, escluse spese, imposte e assicurazioni. Il tasso è modificabile. Per una proposta reale chiedi la nostra consulenza mutui.": ["Indicative fixed-rate calculation, excluding fees, taxes and insurance. You can change the rate. For a real offer, ask for our mortgage advice.", "Unverbindliche Berechnung mit festem Zins, ohne Gebühren, Steuern und Versicherungen. Der Zins ist änderbar. Für ein echtes Angebot fragen Sie unsere Finanzierungsberatung."],
// visita
"Scegli il giorno": ["Choose a day", "Tag wählen"],
"Orario preferito": ["Preferred time", "Bevorzugte Uhrzeit"],
"Qualsiasi orario": ["Any time", "Beliebige Uhrzeit"],
"Giorno": ["Day", "Tag"],
"Orario": ["Time", "Uhrzeit"],
"Nome e cognome *": ["Full name *", "Vor- und Nachname *"],
"Note": ["Notes", "Anmerkungen"],
"Es. preferisco essere richiamato dopo le 18": ["E.g. please call me after 6 pm", "Z. B. bitte erst nach 18 Uhr anrufen"],
"Autorizzo il trattamento dei miei dati personali per essere ricontattato. *": ["I consent to the processing of my personal data so you can contact me. *", "Ich stimme der Verarbeitung meiner Daten zur Kontaktaufnahme zu. *"],
"Invia la richiesta di visita": ["Send viewing request", "Besichtigungsanfrage senden"],
"il nome": ["your name", "Ihr Name"],
"un telefono valido": ["a valid phone number", "eine gültige Telefonnummer"],
"un orario": ["a time", "eine Uhrzeit"],
"il consenso al trattamento dei dati": ["consent to data processing", "die Einwilligung zur Datenverarbeitung"],
// installa, aggiornamenti
"Installa l'app Timavo": ["Install the Timavo app", "Timavo-App installieren"],
"Installa l'app": ["Install the app", "App installieren"],
"Si apre come un'app dalla schermata Home, più veloce e con gli avvisi.": ["Opens like an app from your Home Screen, faster and with alerts.", "Öffnet sich wie eine App vom Home-Bildschirm, schneller und mit Benachrichtigungen."],
"Installa": ["Install", "Installieren"],
"Non ora": ["Not now", "Nicht jetzt"],
"1. Tocca": ["1. Tap", "1. Tippen Sie auf"],
"Condividi": ["Share", "Teilen"],
"nella barra di Safari": ["in the Safari toolbar", "in der Safari-Leiste"],
"2. Scegli": ["2. Choose", "2. Wählen Sie"],
"Aggiungi alla schermata Home": ["Add to Home Screen", "Zum Home-Bildschirm"],
"È disponibile una nuova versione dell'app.": ["A new version of the app is available.", "Eine neue Version der App ist verfügbar."],
"Aggiorna ora": ["Update now", "Jetzt aktualisieren"],
"App e annunci aggiornati": ["App and listings updated", "App und Anzeigen aktualisiert"],
"Richiesta dal sito": ["Request from the website", "Anfrage über die Website"],
// tipologie degli annunci
"1 camera": ["1-bedroom apartment", "2-Zimmer-Wohnung"],
"1 camera giardino": ["1-bedroom apartment with garden", "2-Zimmer-Wohnung mit Garten"],
"1,5 camere": ["1.5-bedroom apartment", "2,5-Zimmer-Wohnung"],
"1,5 camere giardino": ["1.5-bedroom apartment with garden", "2,5-Zimmer-Wohnung mit Garten"],
"2 camere": ["2-bedroom apartment", "3-Zimmer-Wohnung"],
"2 camere giardino": ["2-bedroom apartment with garden", "3-Zimmer-Wohnung mit Garten"],
"3 camere": ["3-bedroom apartment", "4-Zimmer-Wohnung"],
"3 camere giardino": ["3-bedroom apartment with garden", "4-Zimmer-Wohnung mit Garten"],
"4 camere": ["4-bedroom apartment", "5-Zimmer-Wohnung"],
"Abbinata": ["Semi-detached house", "Doppelhaushälfte"],
"Abbinata con piu' unita'": ["Semi-detached house with several units", "Doppelhaus mit mehreren Einheiten"],
"Attico": ["Penthouse", "Penthouse"],
"Attico 2 camere": ["2-bedroom penthouse", "Penthouse mit 2 Schlafzimmern"],
"Attico 3 camere": ["3-bedroom penthouse", "Penthouse mit 3 Schlafzimmern"],
"Capannone in vendita/affitto": ["Warehouse for sale/rent", "Halle zu verkaufen/vermieten"],
"Casa con piu' unita'": ["House with several units", "Haus mit mehreren Einheiten"],
"Maisonette 2 camere giardino": ["2-bedroom maisonette with garden", "Maisonette mit 2 Schlafzimmern und Garten"],
"Maisonette 3 camere": ["3-bedroom maisonette", "Maisonette mit 3 Schlafzimmern"],
"Maisonette giardino": ["Maisonette with garden", "Maisonette mit Garten"],
"Monolocale": ["Studio apartment", "1-Zimmer-Wohnung"],
"Negozio in vendita/affitto": ["Shop for sale/rent", "Ladenlokal zu verkaufen/vermieten"],
"Porzioni": ["Part of a house", "Hausteil"],
"Terreni residenziali": ["Residential land", "Wohnbaugrundstücke"],
"Terreno commerciale,industriale": ["Commercial/industrial land", "Gewerbe-/Industriegrundstück"],
"Terreno residenziale": ["Residential land", "Wohnbaugrundstück"],
"Ufficio in vendita/affitto": ["Office for sale/rent", "Büro zu verkaufen/vermieten"],
"Villa schiera": ["Terraced house", "Reihenhaus"],
"Villa schiera angolo": ["End-of-terrace house", "Reiheneckhaus"],
"Villa schiera centrale": ["Mid-terrace house", "Reihenmittelhaus"],
// valori caratteristiche
"autonomo": ["independent", "eigene Heizung"],
"autonomo a pavimento": ["independent, underfloor", "eigene Fußbodenheizung"],
"autonomo pavimento": ["independent, underfloor", "eigene Fußbodenheizung"],
"a pavimento": ["underfloor", "Fußbodenheizung"],
"centralizzato": ["central", "Zentralheizung"],
"centralizzato termovalvole": ["central with thermostatic valves", "Zentralheizung mit Thermostatventilen"],
"teleriscaldamento": ["district heating", "Fernwärme"],
"teleriscaldamento autonomo": ["district heating, independent", "Fernwärme, eigene Regelung"],
"pompe di calore": ["heat pumps", "Wärmepumpen"],
"singolo": ["single", "Einzelgarage"],
"doppio": ["double", "Doppelgarage"],
"car port": ["carport", "Carport"],
"sì": ["yes", "ja"], "si": ["yes", "ja"], "no": ["no", "nein"],
"possibilita'": ["possible", "möglich"], "possibilita": ["possible", "möglich"],
"piano terra": ["ground floor", "Erdgeschoss"], "p.terra": ["ground floor", "Erdgeschoss"], "pt": ["ground floor", "Erdgeschoss"], "p.t": ["ground floor", "Erdgeschoss"], "pt.": ["ground floor", "Erdgeschoss"], "terra": ["ground floor", "Erdgeschoss"],
"incluse": ["included", "inbegriffen"]
};
// regole per i testi con numeri o nomi
const L = () => LANG === "en" ? 0 : 1;
const pl = (n, one, many) => (+String(n).replace(",", ".") === 1 ? one : many);
const R = [
  [/^(\d+) immobili$/, m => [`${m[1]} properties`, `${m[1]} Immobilien`]],
  [/^1 immobile$/, () => ["1 property", "1 Immobilie"]],
  [/^Mostra (\d+) immobili$/, m => [`Show ${m[1]} properties`, `${m[1]} Immobilien anzeigen`]],
  [/^Mostra altri (\d+) immobili$/, m => [`Show ${m[1]} more`, `${m[1]} weitere anzeigen`]],
  [/^Vedi tutti i (\d+) risultati$/, m => [`See all ${m[1]} results`, `Alle ${m[1]} Ergebnisse ansehen`]],
  [/^Nessun immobile trovato per "(.*)"\.$/, m => [`No properties found for "${m[1]}".`, `Keine Immobilien für „${m[1]}“ gefunden.`]],
  [/^(\d+) immobili nell'area$/, m => [`${m[1]} properties in this area`, `${m[1]} Immobilien im Gebiet`]],
  [/^1 immobile nell'area$/, () => ["1 property in this area", "1 Immobilie im Gebiet"]],
  [/^(\d+) immobili in questa zona$/, m => [`${m[1]} properties here`, `${m[1]} Immobilien hier`]],
  [/^1 immobile in questa zona$/, () => ["1 property here", "1 Immobilie hier"]],
  [/^(\d+) immobili nella zona$/, m => [`${m[1]} properties in the area`, `${m[1]} Immobilien im Gebiet`]],
  [/^1 immobile nella zona$/, () => ["1 property in the area", "1 Immobilie im Gebiet"]],
  [/^(\d+) entro 5 km, dal più vicino$/, m => [`${m[1]} within 5 km, nearest first`, `${m[1]} im Umkreis von 5 km, nächste zuerst`]],
  [/^Nessun immobile entro 5 km: i più vicini, il primo a (.+)$/, m => [`Nothing within 5 km: the nearest ones, the first ${m[1]} away`, `Nichts im Umkreis von 5 km: die nächsten, die erste in ${m[1]}`]],
  [/^(\d+) immobili oggi$/, m => [`${m[1]} properties today`, `${m[1]} Immobilien heute`]],
  [/^1 immobile oggi$/, () => ["1 property today", "1 Immobilie heute"]],
  [/^(\d+) nuovi$/, m => [`${m[1]} new`, `${m[1]} neu`]],
  [/^1 nuovo$/, () => ["1 new", "1 neu"]],
  [/^(\d+) nuovi immobili per le tue ricerche$/, m => [`${m[1]} new properties for your searches`, `${m[1]} neue Immobilien für Ihre Suchen`]],
  [/^1 nuovo immobile per le tue ricerche$/, () => ["1 new property for your searches", "1 neue Immobilie für Ihre Suchen"]],
  [/^Annunci aggiornati in tempo reale dal catalogo di immobiliaretimavo\.com \((\d+) immobili\)\.$/, m => [`Listings updated live from the immobiliaretimavo.com catalogue (${m[1]} properties).`, `Anzeigen live aus dem Katalog von immobiliaretimavo.com aktualisiert (${m[1]} Immobilien).`]],
  [/^(\d+) anni$/, m => [`${m[1]} years`, `${m[1]} Jahre`]],
  [/^Mutuo di (€ [\d.]+) per (\d+) anni$/, m => [`Loan of ${m[1]} over ${m[2]} years`, `Darlehen von ${m[1]} über ${m[2]} Jahre`]],
  [/^interessi totali circa (€ [\d.]+)$/, m => [`total interest about ${m[1]}`, `Zinsen insgesamt ca. ${m[1]}`]],
  [/^Stai finanziando il (\d+)% del prezzo: oltre l'80% le banche chiedono di solito garanzie aggiuntive\.$/, m => [`You are financing ${m[1]}% of the price: above 80% banks usually ask for extra guarantees.`, `Sie finanzieren ${m[1]} % des Preises: Über 80 % verlangen Banken meist zusätzliche Sicherheiten.`]],
  [/^(\d+) di (\d+)$/, m => [`${m[1]} of ${m[2]}`, `${m[1]} von ${m[2]}`]],
  [/^Riferimento copiato: (.+)$/, m => [`Reference copied: ${m[1]}`, `Referenz kopiert: ${m[1]}`]],
  [/^Foto (\d+)$/, m => [`Photo ${m[1]}`, `Foto ${m[1]}`]],
  [/^Rif\. (.+)$/, m => [`Ref. ${m[1]}`, `Ref. ${m[1]}`]],
  [/^Chiama (.+)$/, m => [`Call ${m[1]}`, `${m[1]} anrufen`]],
  [/^Ufficio di (.+)$/, m => [`${m[1]} office`, `Büro ${m[1]}`]],
  [/^L'orario è una preferenza: ti chiamiamo noi per confermare l'appuntamento con l'ufficio di (.+)\.$/, m => [`The time is a preference: we'll call you to confirm the appointment with our ${m[1]} office.`, `Die Uhrzeit ist ein Wunsch: Wir rufen Sie an, um den Termin mit unserem Büro in ${m[1]} zu bestätigen.`]],
  [/^Manca (.+)\.$/, m => [`Missing: ${T(m[1]) || m[1]}.`, `Es fehlt: ${T(m[1]) || m[1]}.`]],
  [/^(.+) in vendita$/, m => [`${T(m[1]) || m[1]} for sale`, `${T(m[1]) || m[1]} zu verkaufen`]],
  [/^(.+) in affitto$/, m => [`${T(m[1]) || m[1]} for rent`, `${T(m[1]) || m[1]} zu vermieten`]],
  [/^Apri (.+) a (.+)$/, m => [`Open ${T(m[1]) || m[1]} in ${m[2]}`, `${T(m[1]) || m[1]} in ${m[2]} öffnen`]],
  [/^(.+) a (.+), foto (\d+)$/, m => [`${T(m[1]) || m[1]} in ${m[2]}, photo ${m[3]}`, `${T(m[1]) || m[1]} in ${m[2]}, Foto ${m[3]}`]],
  [/^(\d+(?:,\d+)?)\+ camere$/, m => [`${m[1]}+ bedrooms`, `${m[1]}+ Schlafzimmer`]],
  [/^€ ([\d.]+) – ([\d.]+)$/, m => [`€${m[1].replace(/\./g, ",")} – ${m[2].replace(/\./g, ",")}`, `€ ${m[1]} – ${m[2]}`]],
  [/^[Dd]a € ([\d.]+)$/, m => [`From €${m[1].replace(/\./g, ",")}`, `Ab € ${m[1]}`]],
  [/^[Ff]ino a € ([\d.]+)$/, m => [`Up to €${m[1].replace(/\./g, ",")}`, `Bis € ${m[1]}`]],
  [/^Rimuovi filtro (.+)$/, m => [`Remove filter ${T(m[1]) || m[1]}`, `Filter ${T(m[1]) || m[1]} entfernen`]],
  [/^Elimina ricerca (.+)$/, m => [`Delete search ${T(m[1]) || m[1]}`, `Suche ${T(m[1]) || m[1]} löschen`]],
  [/^Richiesta visita rif\. (.+)$/, () => null],
  [/^(.+) ✕$/, m => { const t = T(m[1]); return t ? [t + " ✕", t + " ✕"] : null; }],
  [/^"(.+)"$/, () => null]
];
const FACTS = [
  [/^(\d+(?:,\d+)?) (camera|camere)$/, m => [`${m[1]} ${pl(m[1], "bedroom", "bedrooms")}`, `${m[1]} ${pl(m[1], "Schlafzimmer", "Schlafzimmer")}`]],
  [/^(\d+) (bagno|bagni)$/, m => [`${m[1]} ${pl(m[1], "bathroom", "bathrooms")}`, `${m[1]} ${pl(m[1], "Bad", "Bäder")}`]],
  [/^(\d+(?:,\d+)?) cam\.$/, m => [`${m[1]} bed.`, `${m[1]} Schlafz.`]]
];
Object.assign(D, window.TMVfesteDict || {});
const LOW = {}; Object.keys(D).forEach(k => { LOW[k.toLowerCase()] = D[k]; });
let LANG = "it";
const SKIP = ".desc,.leaflet-pane,.leaflet-control-attribution,script,style,[data-noi18n],.sgi em";
function T(s, el) {
  if (!s || LANG === "it") return null;
  const i = L();
  if (el && el.closest && el.closest(".facts,.mi span:last-child")) { for (const [re, f] of FACTS) { const m = s.match(re); if (m) return f(m)[i]; } }
  if (D[s]) return D[s][i];
  const lo = LOW[s.toLowerCase()]; if (lo) return lo[i];
  for (const [re, f] of R) { const m = s.match(re); if (m) { const r = f(m); if (r) return r[i]; return null; } }
  for (const [re, f] of FACTS) { const m = s.match(re); if (m) return f(m)[i]; }
  if (s.includes(" · ")) { let ch = false; const out = s.split(" · ").map(p => { const t = T(p, el); if (t) { ch = true; return t; } return p; }); if (ch) return out.join(" · "); }
  return null;
}
function tr(raw, el) {
  const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/); if (!m[2] || !/\p{L}/u.test(m[2])) return null;
  const t = T(m[2].replace(/\s+/g, " "), el); return t == null ? null : m[1] + t + m[3];
}
const ATTRS = ["placeholder", "aria-label", "title"];
function doText(n) {
  const p = n.parentElement; if (!p || p.closest(SKIP)) return;
  if (n.__tr !== undefined && n.data === n.__tr) return;
  n.__it = n.data;
  if (LANG === "it") { n.__tr = undefined; return; }
  const t = tr(n.data, p); if (t != null && t !== n.data) { n.__tr = t; n.data = t; } else n.__tr = undefined;
}
function doAttrs(el) {
  if (el.closest(SKIP)) return;
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue; const v = el.getAttribute(a); el.__ia = el.__ia || {}; el.__ta = el.__ta || {};
    if (el.__ta[a] !== undefined && v === el.__ta[a]) continue;
    el.__ia[a] = v; if (LANG === "it") { el.__ta[a] = undefined; continue; }
    const t = tr(v, el); if (t != null && t !== v) { el.__ta[a] = t; el.setAttribute(a, t); } else el.__ta[a] = undefined;
  }
}
function walk(root) {
  if (root.nodeType === 3) { doText(root); return; }
  if (root.nodeType !== 1) return;
  if (root.closest && root.closest(SKIP)) return;
  doAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: n => n.nodeType === 1 && n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  let n; while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
}
function restore(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n; while ((n = w.nextNode())) {
    if (n.nodeType === 3) { if (n.__it !== undefined && n.__tr !== undefined && n.data === n.__tr) n.data = n.__it; n.__tr = undefined; }
    else if (n.__ia) { for (const a in n.__ia) if (n.__ta && n.__ta[a] !== undefined && n.getAttribute(a) === n.__ta[a]) n.setAttribute(a, n.__ia[a]); n.__ta = {}; }
  }
}
const mo = new MutationObserver(list => {
  if (LANG === "it") return;
  for (const r of list) {
    if (r.type === "childList") r.addedNodes.forEach(walk);
    else if (r.type === "characterData") doText(r.target);
    else if (r.type === "attributes" && ATTRS.includes(r.attributeName)) doAttrs(r.target);
  }
});
function setLang(l, save) {
  l = ["it", "en", "de"].includes(l) ? l : "it";
  const was = LANG; LANG = l;
  document.documentElement.lang = l;
  if (save) try { localStorage.setItem("tmv-lang", l); } catch (e) {}
  mo.disconnect();
  if (was !== "it") restore(document.body);
  if (l !== "it") { walk(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
  document.querySelectorAll("[data-lng]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lng === l));
  const lb = document.getElementById("lngNow"); if (lb) lb.textContent = l.toUpperCase();
  document.dispatchEvent(new CustomEvent("tmv-lang", { detail: { lang: l } }));
}
window.TMVi18n = { setLang, t: s => T(s) || s, get lang() { return LANG; } };
// selettore lingua
const btn = document.getElementById("lngBtn"), menu = document.getElementById("lngMenu");
if (btn && menu) {
  btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", !menu.hidden); };
  menu.onclick = e => { const b = e.target.closest("[data-lng]"); if (!b) return; setLang(b.dataset.lng, true); menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  document.addEventListener("click", e => { if (!menu.hidden && !e.target.closest(".lng")) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
}
let first = null; try { first = localStorage.getItem("tmv-lang"); } catch (e) {}
if (!first) { const n = (navigator.languages && navigator.languages[0] || navigator.language || "it").toLowerCase(); first = n.startsWith("it") ? "it" : n.startsWith("de") ? "de" : "en"; }
setLang(first, false);
})();
