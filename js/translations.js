/* =============================================
   DD Lanka Tours — translations.js  v2
   7 Languages: en, si, hi, fr, it, de, ar
   ============================================= */

const LANG_META = {
  en: { flag: '🇬🇧', label: 'English', dir: 'ltr' },
  si: { flag: '🇱🇰', label: 'සිංහල', dir: 'ltr' },
  hi: { flag: '🇮🇳', label: 'हिन्दी', dir: 'ltr' },
  fr: { flag: '🇫🇷', label: 'Français', dir: 'ltr' },
  it: { flag: '🇮🇹', label: 'Italiano', dir: 'ltr' },
  de: { flag: '🇩🇪', label: 'Deutsch', dir: 'ltr' },
  ar: { flag: '🇸🇦', label: 'العربية', dir: 'rtl' },
};

const translations = {

  /* ── ENGLISH ── */
  en: {
    nav_home: "Home", nav_tours: "Tours", nav_destinations: "Destinations",
    nav_about: "About Us", nav_contact: "Contact", nav_bookings: "Bookings",
    hero_headline: "Join Us and Explore Sri Lanka",
    hero_subtext: "Day Tours • Safari Tours • Adventure Tours • Taxi Service",
    btn_book_now: "Book Now", btn_whatsapp: "WhatsApp Us",
    tours_title: "Our Main Tours", tour_day: "Day Tours", tour_round: "Round Tours",
    tour_city: "City Tours", tour_safari: "Safari Tours",
    tour_adventure: "Adventure Tours", tour_taxi: "Taxi Service",
    destinations_title: "Popular Destinations",
    transport_title: "Our Fleet",
    transport_subtitle: "Air-Conditioned • Comfortable • Professional Drivers",
    veh_cars: "Cars", veh_cars_desc: "Economy, Sedan & Luxury",
    veh_vans: "A/C Van", veh_vans_desc: "Comfortable & Spacious",
    veh_scooty: "Scooty", veh_scooty_desc: "Easy City Riding",
    veh_bus: "Rosa Bus & Coaches", veh_bus_desc: "Mini & Luxury Coaches",
    veh_tuk: "Tuk Tuk", veh_tuk_desc: "Fun Local Rides",
    veh_bike: "Motorbike", veh_bike_desc: "Freedom on Two Wheels",
    form_title: "Book Your Journey",
    name: "Full Name", phone: "Phone Number", email: "Email Address",
    travel_date: "Travel Date", travel_time: "Travel Time",
    num_travelers: "Number of Travelers", vehicle_type: "Vehicle Type",
    pickup_loc: "Pickup Location", drop_loc: "Drop Location",
    btn_send_message: "Send Message",
    about_title: "About D D Lanka Tour's & Adventures",
    about_text: "D D Lanka Tour's & Adventures is a Sri Lanka–based travel and transport service providing unforgettable journeys across the island — cultural heritage, wildlife safaris, beach holidays, and adventure tours.",
    why_choose_us: "Why Choose Us",
    reason_1: "Friendly & experienced drivers", reason_2: "Clean and modern vehicles",
    reason_3: "Affordable pricing", reason_4: "Island-wide service",
    reason_5: "24/7 customer support",
    contact_title: "Get In Touch", contact_phone: "Phone",
    contact_email: "Email", address: "Location",
    footer_rights: "© D D Lanka Tour's & Adventures – All Rights Reserved",
    gallery_title: "Sri Lanka Gallery",
    tours_page_title: "Explore Our Tours",
    book_title: "Book Your Trip",
    testimonials_title: "What Our Guests Say",
    about_page_title: "About Us",
    why_title: "Why Travel With Us",
  },

  /* ── SINHALA ── */
  si: {
    nav_home: "මුල් පිටුව", nav_tours: "සංචාර", nav_destinations: "ගමනාන්ත",
    nav_about: "අප ගැන", nav_contact: "සම්බන්ධ වන්න", nav_bookings: "වෙන් කිරීම්",
    hero_headline: "අප සමග එක්වන්න ශ්‍රී ලංකාව ගවේෂණය කරන්න",
    hero_subtext: "දින සංචාර • සෆාරි සංචාර • ත්‍රාසජනක සංචාර • කුලී රථ සේවා",
    btn_book_now: "දැන් වෙන්කරන්න", btn_whatsapp: "WhatsApp මගින් කතා කරන්න",
    tours_title: "අපගේ ප්‍රධාන සංචාර", tour_day: "දින සංචාර", tour_round: "වට සංචාර",
    tour_city: "නගර සංචාර", tour_safari: "සෆාරි සංචාර",
    tour_adventure: "ත්‍රාසජනක සංචාර", tour_taxi: "කුලී රථ සේවා",
    destinations_title: "ජනප්‍රිය ගමනාන්ත",
    transport_title: "අපගේ වාහන",
    transport_subtitle: "වායු සමීකරණය • පහසුකම් සහිත • පළපුරුදු රියදුරන්",
    veh_cars: "කාර්", veh_cars_desc: "සාමාන්‍ය, සෙඩාන් සහ සුඛෝපභෝගී",
    veh_vans: "A/C කාර්", veh_vans_desc: "පහසු සහ넓ool",
    veh_scooty: "ස්කූටර්", veh_scooty_desc: "නගර සවාරි",
    veh_bus: "රෝසා බස් සහ කෝච්", veh_bus_desc: "මිනි සහ සුඛෝපභෝගී කෝච්",
    veh_tuk: "ත්‍රිරෝද රථ", veh_tuk_desc: "ප්‍රාදේශීය සවාරි",
    veh_bike: "මෝටර් බයිසිකල්", veh_bike_desc: "නිදහස් සවාරි",
    form_title: "ඔබේ ගමන වෙන්කරවා ගන්න",
    name: "සම්පූර්ණ නම", phone: "දුරකථන අංකය", email: "විද්‍යුත් තැපෑල",
    travel_date: "ගමන් දිනය", travel_time: "ගමන් වේලාව",
    num_travelers: "මගීන් ගණන", vehicle_type: "වාහනයේ වර්ගය",
    pickup_loc: "පිටත්වෙන ස්ථානය", drop_loc: "ගමනාන්තය",
    btn_send_message: "පණිවිඩය යවන්න",
    about_title: "D D Lanka Tour's & Adventures ගැන",
    about_text: "D D Lanka Tour's & Adventures යනු දිවයින පුරා අමතක නොවන ගමන් සපයන ශ්‍රී ලංකාව පදනම් කරගත් සංචාරක සේවාවකි.",
    why_choose_us: "ඔබ අපව තෝරාගත යුත්තේ ඇයි",
    reason_1: "මිත්‍රශීලී සහ පළපුරුදු රියදුරන්", reason_2: "පිරිසිදු සහ නවීන වාහන",
    reason_3: "සාධාරණ මිල ගණන්", reason_4: "දිවයින පුරා සේවාව",
    reason_5: "පැය 24 පාරිභෝගික සහාය",
    contact_title: "අප හා සම්බන්ධ වන්න", contact_phone: "දුරකථන",
    contact_email: "විද්‍යුත් තැපෑල", address: "ස්ථානය",
    footer_rights: "© D D Lanka Tour's & Adventures – සියලුම හිමිකම් ඇවිරිණි",
    gallery_title: "ශ්‍රී ලංකා ගැලරිය",
    tours_page_title: "අපගේ සංචාර ගවේෂණය කරන්න",
    book_title: "ඔබේ ගමන වෙන්කරග",
    testimonials_title: "අපගේ ගමන්කරුවන් කියන දේ",
    about_page_title: "අප ගැන",
    why_title: "අප සමඟ ගමන් කළ යුත්තේ ඇයි",
  },

  /* ── HINDI ── */
  hi: {
    nav_home: "होम", nav_tours: "टूर", nav_destinations: "गंतव्य",
    nav_about: "हमारे बारे में", nav_contact: "संपर्क", nav_bookings: "बुकिंग",
    hero_headline: "हमारे साथ जुड़ें और श्रीलंका की सैर करें",
    hero_subtext: "दिन के दौरे • सफारी दौरे • साहसिक दौरे • टैक्सी सेवा",
    btn_book_now: "अभी बुक करें", btn_whatsapp: "WhatsApp करें",
    tours_title: "हमारे मुख्य दौरे", tour_day: "दिन के दौरे", tour_round: "राउंड दौरे",
    tour_city: "शहर के दौरे", tour_safari: "सफारी दौरे",
    tour_adventure: "साहसिक दौरे", tour_taxi: "टैक्सी सेवा",
    destinations_title: "लोकप्रिय गंतव्य",
    transport_title: "हमारी गाड़ियाँ",
    transport_subtitle: "वातानुकूलित • आरामदायक • पेशेवर चालक",
    veh_cars: "कारें", veh_cars_desc: "इकोनॉमी, सेडान और लक्ज़री",
    veh_vans: "A/C वैन", veh_vans_desc: "आरामदायक और विशाल",
    veh_scooty: "स्कूटर", veh_scooty_desc: "शहर में आसान सवारी",
    veh_bus: "रोज़ा बस और कोच", veh_bus_desc: "मिनी और लक्ज़री कोच",
    veh_tuk: "टुक टुक", veh_tuk_desc: "मज़ेदार स्थानीय सवारी",
    veh_bike: "मोटरबाइक", veh_bike_desc: "दो पहियों पर आज़ादी",
    form_title: "अपनी यात्रा बुक करें",
    name: "पूरा नाम", phone: "फ़ोन नंबर", email: "ईमेल पता",
    travel_date: "यात्रा तिथि", travel_time: "यात्रा का समय",
    num_travelers: "यात्रियों की संख्या", vehicle_type: "वाहन का प्रकार",
    pickup_loc: "पिकअप स्थान", drop_loc: "ड्रॉप स्थान",
    btn_send_message: "संदेश भेजें",
    about_title: "D D Lanka Tour's & Adventures के बारे में",
    about_text: "D D Lanka Tour's & Adventures श्रीलंका आधारित एक यात्रा और परिवहन सेवा है जो पूरे द्वीप में अविस्मरणीय यात्राएँ प्रदान करती है।",
    why_choose_us: "हमें क्यों चुनें",
    reason_1: "मिलनसार और अनुभवी चालक", reason_2: "स्वच्छ और आधुनिक वाहन",
    reason_3: "किफ़ायती मूल्य", reason_4: "पूरे द्वीप में सेवा",
    reason_5: "24/7 ग्राहक सहायता",
    contact_title: "संपर्क करें", contact_phone: "फ़ोन",
    contact_email: "ईमेल", address: "स्थान",
    footer_rights: "© D D Lanka Tour's & Adventures – सर्वाधिकार सुरक्षित",
    gallery_title: "श्रीलंका गैलरी",
    tours_page_title: "हमारे टूर देखें",
    book_title: "अपनी यात्रा बुक करें",
    testimonials_title: "हमारे मेहमान क्या कहते हैं",
    about_page_title: "हमारे बारे में",
    why_title: "हमारे साथ यात्रा क्यों करें",
  },

  /* ── FRENCH ── */
  fr: {
    nav_home: "Accueil", nav_tours: "Circuits", nav_destinations: "Destinations",
    nav_about: "À propos", nav_contact: "Contact", nav_bookings: "Réservations",
    hero_headline: "Rejoignez-nous et explorez le Sri Lanka",
    hero_subtext: "Excursions • Safari • Aventure • Service de taxi",
    btn_book_now: "Réserver", btn_whatsapp: "WhatsApp",
    tours_title: "Nos circuits", tour_day: "Excursions à la journée",
    tour_round: "Circuits complets", tour_city: "Visites de villes",
    tour_safari: "Safaris", tour_adventure: "Tours d'aventure",
    tour_taxi: "Service de taxi",
    destinations_title: "Destinations populaires",
    transport_title: "Notre flotte",
    transport_subtitle: "Climatisé • Confortable • Chauffeurs professionnels",
    veh_cars: "Voitures", veh_cars_desc: "Économique, Berline & Luxe",
    veh_vans: "Van A/C", veh_vans_desc: "Confortable et spacieux",
    veh_scooty: "Scooter", veh_scooty_desc: "Déplacements en ville",
    veh_bus: "Bus Rosa & Cars", veh_bus_desc: "Minibus & Cars de luxe",
    veh_tuk: "Tuk Tuk", veh_tuk_desc: "Trajets locaux amusants",
    veh_bike: "Moto", veh_bike_desc: "Liberté sur deux roues",
    form_title: "Réservez votre voyage",
    name: "Nom complet", phone: "Numéro de téléphone", email: "Adresse e-mail",
    travel_date: "Date de voyage", travel_time: "Heure de départ",
    num_travelers: "Nombre de voyageurs", vehicle_type: "Type de véhicule",
    pickup_loc: "Lieu de prise en charge", drop_loc: "Lieu de dépose",
    btn_send_message: "Envoyer",
    about_title: "À propos de D D Lanka Tour's & Adventures",
    about_text: "D D Lanka Tour's & Adventures est une agence de voyage et transport basée au Sri Lanka, offrant des voyages inoubliables — patrimoine culturel, safaris, plages et aventures.",
    why_choose_us: "Pourquoi nous choisir",
    reason_1: "Chauffeurs sympathiques et expérimentés", reason_2: "Véhicules propres et modernes",
    reason_3: "Tarifs abordables", reason_4: "Service sur toute l'île",
    reason_5: "Assistance 24h/24",
    contact_title: "Nous contacter", contact_phone: "Téléphone",
    contact_email: "E-mail", address: "Localisation",
    footer_rights: "© D D Lanka Tour's & Adventures – Tous droits réservés",
    gallery_title: "Galerie Sri Lanka",
    tours_page_title: "Explorez nos circuits",
    book_title: "Réservez votre aventure",
    testimonials_title: "Avis de nos voyageurs",
    about_page_title: "À propos de nous",
    why_title: "Pourquoi voyager avec nous",
  },

  /* ── ITALIAN ── */
  it: {
    nav_home: "Home", nav_tours: "Tour", nav_destinations: "Destinazioni",
    nav_about: "Chi siamo", nav_contact: "Contatti", nav_bookings: "Prenotazioni",
    hero_headline: "Unisciti a noi ed esplora lo Sri Lanka",
    hero_subtext: "Tour giornalieri • Safari • Avventure • Servizio taxi",
    btn_book_now: "Prenota", btn_whatsapp: "WhatsApp",
    tours_title: "I nostri tour", tour_day: "Tour giornalieri",
    tour_round: "Tour circolari", tour_city: "Tour cittadini",
    tour_safari: "Safari", tour_adventure: "Tour avventura",
    tour_taxi: "Servizio taxi",
    destinations_title: "Destinazioni popolari",
    transport_title: "La nostra flotta",
    transport_subtitle: "Aria condizionata • Confortevole • Autisti professionisti",
    veh_cars: "Auto", veh_cars_desc: "Economica, Berlina e Lusso",
    veh_vans: "Van A/C", veh_vans_desc: "Comodo e spazioso",
    veh_scooty: "Scooter", veh_scooty_desc: "Mobilità urbana",
    veh_bus: "Bus Rosa & Pullman", veh_bus_desc: "Minibus e Pullman di lusso",
    veh_tuk: "Tuk Tuk", veh_tuk_desc: "Gite locali divertenti",
    veh_bike: "Moto", veh_bike_desc: "Libertà su due ruote",
    form_title: "Prenota il tuo viaggio",
    name: "Nome completo", phone: "Numero di telefono", email: "Indirizzo e-mail",
    travel_date: "Data del viaggio", travel_time: "Orario di partenza",
    num_travelers: "Numero di viaggiatori", vehicle_type: "Tipo di veicolo",
    pickup_loc: "Luogo di partenza", drop_loc: "Destinazione",
    btn_send_message: "Invia messaggio",
    about_title: "Chi è D D Lanka Tour's & Adventures",
    about_text: "D D Lanka Tour's & Adventures è un'agenzia di viaggi e trasporti con sede in Sri Lanka che offre viaggi indimenticabili.",
    why_choose_us: "Perché sceglierci",
    reason_1: "Autisti cordiali ed esperti", reason_2: "Veicoli puliti e moderni",
    reason_3: "Prezzi accessibili", reason_4: "Servizio in tutta l'isola",
    reason_5: "Assistenza clienti 24/7",
    contact_title: "Contattaci", contact_phone: "Telefono",
    contact_email: "E-mail", address: "Posizione",
    footer_rights: "© D D Lanka Tour's & Adventures – Tutti i diritti riservati",
    gallery_title: "Galleria Sri Lanka",
    tours_page_title: "Esplora i nostri tour",
    book_title: "Prenota la tua avventura",
    testimonials_title: "Cosa dicono i nostri ospiti",
    about_page_title: "Chi siamo",
    why_title: "Perché viaggiare con noi",
  },

  /* ── GERMAN ── */
  de: {
    nav_home: "Startseite", nav_tours: "Touren", nav_destinations: "Reiseziele",
    nav_about: "Über uns", nav_contact: "Kontakt", nav_bookings: "Buchungen",
    hero_headline: "Entdecken Sie Sri Lanka mit uns",
    hero_subtext: "Tagestouren • Safarireisen • Abenteuertouren • Taxiservice",
    btn_book_now: "Jetzt buchen", btn_whatsapp: "WhatsApp",
    tours_title: "Unsere Haupttouren", tour_day: "Tagestouren",
    tour_round: "Rundreisen", tour_city: "Stadttouren",
    tour_safari: "Safaritouren", tour_adventure: "Abenteuertouren",
    tour_taxi: "Taxiservice",
    destinations_title: "Beliebte Reiseziele",
    transport_title: "Unsere Fahrzeugflotte",
    transport_subtitle: "Klimatisiert • Komfortabel • Professionelle Fahrer",
    veh_cars: "PKW", veh_cars_desc: "Economy, Limousine & Luxus",
    veh_vans: "A/C Van", veh_vans_desc: "Komfortabel und geräumig",
    veh_scooty: "Scooter", veh_scooty_desc: "Stadttransport",
    veh_bus: "Rosa Bus & Reisebusse", veh_bus_desc: "Mini- & Luxus-Reisebusse",
    veh_tuk: "Tuk Tuk", veh_tuk_desc: "Spaßige Lokalfahrten",
    veh_bike: "Motorrad", veh_bike_desc: "Freiheit auf zwei Rädern",
    form_title: "Ihre Reise buchen",
    name: "Vollständiger Name", phone: "Telefonnummer", email: "E-Mail-Adresse",
    travel_date: "Reisedatum", travel_time: "Abfahrtszeit",
    num_travelers: "Anzahl der Reisenden", vehicle_type: "Fahrzeugtyp",
    pickup_loc: "Abholort", drop_loc: "Zielort",
    btn_send_message: "Nachricht senden",
    about_title: "Über D D Lanka Tour's & Adventures",
    about_text: "D D Lanka Tour's & Adventures ist ein auf Sri Lanka basierendes Reise- und Transportunternehmen, das unvergessliche Reisen anbietet — Kulturerbe, Wildlife-Safaris, Strandurlaube und Abenteuertouren.",
    why_choose_us: "Warum uns wählen",
    reason_1: "Freundliche und erfahrene Fahrer", reason_2: "Saubere und moderne Fahrzeuge",
    reason_3: "Erschwingliche Preise", reason_4: "Inselweiter Service",
    reason_5: "24/7 Kundensupport",
    contact_title: "Kontakt aufnehmen", contact_phone: "Telefon",
    contact_email: "E-Mail", address: "Standort",
    footer_rights: "© D D Lanka Tour's & Adventures – Alle Rechte vorbehalten",
    gallery_title: "Sri Lanka Galerie",
    tours_page_title: "Entdecken Sie unsere Touren",
    book_title: "Ihre Reise buchen",
    testimonials_title: "Was unsere Gäste sagen",
    about_page_title: "Über uns",
    why_title: "Warum mit uns reisen",
  },

  /* ── ARABIC ── */
  ar: {
    nav_home: "الرئيسية", nav_tours: "الجولات", nav_destinations: "الوجهات",
    nav_about: "من نحن", nav_contact: "تواصل معنا", nav_bookings: "الحجوزات",
    hero_headline: "انضم إلينا واستكشف سريلانكا",
    hero_subtext: "جولات يومية • سافاري • مغامرات • خدمة تاكسي",
    btn_book_now: "احجز الآن", btn_whatsapp: "واتساب",
    tours_title: "جولاتنا الرئيسية", tour_day: "جولات يومية",
    tour_round: "جولات شاملة", tour_city: "جولات المدن",
    tour_safari: "جولات سافاري", tour_adventure: "جولات المغامرة",
    tour_taxi: "خدمة التاكسي",
    destinations_title: "الوجهات الشهيرة",
    transport_title: "أسطول مركباتنا",
    transport_subtitle: "مكيف • مريح • سائقون محترفون",
    veh_cars: "سيارات", veh_cars_desc: "اقتصادية وسيدان وفاخرة",
    veh_vans: "فان مكيف", veh_vans_desc: "مريح وفسيح",
    veh_scooty: "سكوتر", veh_scooty_desc: "التنقل في المدينة",
    veh_bus: "حافلة روزا والحافلات السياحية", veh_bus_desc: "حافلات ميني وفاخرة",
    veh_tuk: "توك توك", veh_tuk_desc: "رحلات محلية ممتعة",
    veh_bike: "دراجة نارية", veh_bike_desc: "الحرية على عجلتين",
    form_title: "احجز رحلتك",
    name: "الاسم الكامل", phone: "رقم الهاتف", email: "البريد الإلكتروني",
    travel_date: "تاريخ السفر", travel_time: "وقت السفر",
    num_travelers: "عدد المسافرين", vehicle_type: "نوع المركبة",
    pickup_loc: "موقع الاستلام", drop_loc: "موقع التوصيل",
    btn_send_message: "إرسال رسالة",
    about_title: "عن D D Lanka Tour's & Adventures",
    about_text: "D D Lanka Tour's & Adventures هي شركة سياحة ونقل مقرها سريلانكا توفر رحلات لا تُنسى عبر الجزيرة.",
    why_choose_us: "لماذا تختارنا",
    reason_1: "سائقون ودودون وذوو خبرة", reason_2: "مركبات نظيفة وحديثة",
    reason_3: "أسعار معقولة", reason_4: "خدمة في جميع أنحاء الجزيرة",
    reason_5: "دعم عملاء على مدار الساعة",
    contact_title: "تواصل معنا", contact_phone: "الهاتف",
    contact_email: "البريد الإلكتروني", address: "الموقع",
    footer_rights: "© D D Lanka Tour's & Adventures – جميع الحقوق محفوظة",
    gallery_title: "معرض سريلانكا",
    tours_page_title: "استكشف جولاتنا",
    book_title: "احجز مغامرتك",
    testimonials_title: "ماذا يقول ضيوفنا",
    about_page_title: "من نحن",
    why_title: "لماذا السفر معنا",
  }
};

/* =============================================
   Core: apply translations to all [data-i18n] elements
   ============================================= */
function changeLang(lang) {
  if (!translations[lang]) lang = 'en';
  const t = translations[lang];
  const meta = LANG_META[lang];

  // Apply all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t[key];
    if (val == null) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.setAttribute('placeholder', val);
    } else if (el.tagName === 'OPTION') {
      el.textContent = val;
    } else {
      el.textContent = val;
    }
  });

  // RTL toggle
  document.documentElement.dir = meta.dir;
  document.documentElement.lang = lang;

  // Update all custom language picker buttons
  document.querySelectorAll('.lp-btn-flag').forEach(f => f.textContent = meta.flag);
  document.querySelectorAll('.lp-btn-label').forEach(l => l.textContent = meta.label);

  // Sync any plain <select> fallbacks
  document.querySelectorAll('.lang-select').forEach(sel => { sel.value = lang; });

  // Mark active in dropdown
  document.querySelectorAll('.lp-option').forEach(opt => {
    opt.classList.toggle('lp-active', opt.dataset.lang === lang);
  });

  // Close all dropdowns
  document.querySelectorAll('.lang-picker').forEach(p => p.classList.remove('lp-open'));

  localStorage.setItem('selectedLang', lang);

  // ── TRIGGER GOOGLE TRANSLATE FOR FULL PAGE (Rich text) ──
  // The custom dropdown now delegates the heavy lifting to Google Translate
  try {
    const gtCombo = document.querySelector('.goog-te-combo');
    if (gtCombo) {
      gtCombo.value = lang;
      gtCombo.dispatchEvent(new Event('change'));
    }
  } catch (e) { }
}

/* =============================================
   Inject premium Language Picker UI
   Replaces every .lang-switcher with a custom dropdown
   ============================================= */
function buildLangPicker(container) {
  const saved = localStorage.getItem('selectedLang') || 'en';
  const meta = LANG_META[saved] || LANG_META.en;

  container.innerHTML = `
    <div class="lang-picker">
      <button class="lp-btn" type="button" aria-label="Select Language">
        <span class="lp-btn-flag">${meta.flag}</span>
        <span class="lp-btn-label">${meta.label}</span>
        <svg class="lp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="lp-dropdown">
        ${Object.entries(LANG_META).map(([code, m]) => `
          <div class="lp-option ${code === saved ? 'lp-active' : ''}" data-lang="${code}">
            <span class="lp-opt-flag">${m.flag}</span>
            <span class="lp-opt-label">${m.label}</span>
          </div>`).join('')}
      </div>
    </div>`;

  const picker = container.querySelector('.lang-picker');
  const btn = container.querySelector('.lp-btn');
  const dropdown = container.querySelector('.lp-dropdown');

  btn.addEventListener('click', e => {
    e.stopPropagation();
    picker.classList.toggle('lp-open');
  });

  dropdown.querySelectorAll('.lp-option').forEach(opt => {
    opt.addEventListener('click', () => changeLang(opt.dataset.lang));
  });

  document.addEventListener('click', () => picker.classList.remove('lp-open'));
}

/* ── Inject CSS for the custom picker ── */
const lpStyle = document.createElement('style');
lpStyle.textContent = `
  .lang-picker { position: relative; display: inline-block; }

  .lp-btn {
    display: flex; align-items: center; gap: 6px;
    background: rgba(255,255,255,0.08);
    border: 1.5px solid rgba(255,255,255,0.18);
    border-radius: 50px;
    padding: 6px 14px 6px 10px;
    cursor: pointer; color: #fff;
    font-family: inherit; font-size: 0.85rem; font-weight: 500;
    backdrop-filter: blur(8px);
    transition: background 0.2s, border-color 0.2s, transform 0.15s;
    white-space: nowrap;
    min-width: 120px;
  }
  .lp-btn:hover {
    background: rgba(255,255,255,0.16);
    border-color: rgba(255,255,255,0.4);
    transform: translateY(-1px);
  }
  .lp-btn-flag { font-size: 1.1rem; line-height: 1; }
  .lp-btn-label { flex: 1; text-align: left; }
  .lp-chevron {
    width: 14px; height: 14px; stroke: rgba(255,255,255,0.7);
    transition: transform 0.25s;
    flex-shrink: 0;
  }
  .lang-picker.lp-open .lp-chevron { transform: rotate(180deg); }

  .lp-dropdown {
    position: absolute; top: calc(100% + 8px); left: 0;
    background: rgba(15,20,35,0.97);
    border: 1.5px solid rgba(255,255,255,0.12);
    border-radius: 14px;
    padding: 6px;
    min-width: 155px;
    box-shadow: 0 16px 40px rgba(0,0,0,0.5);
    backdrop-filter: blur(20px);
    opacity: 0; transform: translateY(-8px) scale(0.97);
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
    z-index: 9999;
  }
  .lang-picker.lp-open .lp-dropdown {
    opacity: 1; transform: translateY(0) scale(1); pointer-events: all;
  }

  .lp-option {
    display: flex; align-items: center; gap: 9px;
    padding: 9px 12px; border-radius: 9px; cursor: pointer;
    transition: background 0.15s;
    color: rgba(255,255,255,0.82); font-size: 0.87rem; font-weight: 500;
  }
  .lp-option:hover { background: rgba(255,255,255,0.1); color: #fff; }
  .lp-option.lp-active {
    background: linear-gradient(135deg, #1e6f50, #2e9e70);
    color: #fff;
  }
  .lp-opt-flag { font-size: 1.15rem; line-height: 1; }
  .lp-opt-label { flex: 1; }

  /* Dark header context */
  .header-top .lp-btn { color: #fff; }

  /* RTL adjustments */
  [dir="rtl"] .lp-btn-label { text-align: right; }
  [dir="rtl"] .lp-dropdown  { left: auto; right: 0; }
`;
document.head.appendChild(lpStyle);

/* ── Bootstrap on DOMContentLoaded ── */
document.addEventListener('DOMContentLoaded', () => {
  // Build picker in every .lang-switcher container
  document.querySelectorAll('.lang-switcher').forEach(buildLangPicker);

  // Apply saved language
  const saved = localStorage.getItem('selectedLang') || 'en';
  changeLang(saved);
});
