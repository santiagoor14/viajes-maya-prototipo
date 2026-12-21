/* =========================================================
   Viajes Maya — catálogo de datos del prototipo
   En producción (WordPress) esto sale de los Custom Post Types
   "planes" y "receptivos". Un solo origen alimenta: tarjetas,
   fichas, tablero de salidas y el PDF automático.
   ⚠ Valores marcados sample:true son DE EJEMPLO (pendientes del cliente).
   ========================================================= */
window.MAYA = {
  whatsapp: "573102018820",
  phone: "+57 310 201 8820",
  email: "reservas@viajesmaya.com.co", // propuesta: buzón con dominio propio
  rnt: "10788",
  years: 20,
  social: {
    instagram: "https://www.instagram.com/viajesmaya/",
    facebook: "https://www.facebook.com/ViajesMayaSAS/"
  },
  // Tasas referenciales — en WordPress se editan desde el panel (o API diaria)
  rates: { USD: 1, COP: 3950, EUR: 0.92 },


  /* Coordenadas (lat, lon) para el mapa de ruta del PDF y de la ficha */
  geo: {
    "Bogotá": [4.711, -74.072], "Chía": [4.861, -74.058], "Zipaquirá": [5.026, -74.004], "Nemocón": [5.067, -73.877],
    "Guatavita": [4.977, -73.776], "Villa de Leyva": [5.633, -73.524], "Ráquira": [5.538, -73.632], "Chiquinquirá": [5.617, -73.819], "Ubaté": [5.307, -73.814],
    "Seúl": [37.57, 126.98], "Suwon": [37.26, 127.03], "Jeonju": [35.82, 127.15], "Damyang": [35.32, 126.99], "Haeinsa": [35.80, 128.10],
    "Busan": [35.18, 129.08], "Fukuoka": [33.59, 130.40], "Iwakuni": [34.17, 132.22], "Miyajima": [34.30, 132.32], "Hiroshima": [34.39, 132.46],
    "Kioto": [35.01, 135.77], "Hakone": [35.23, 139.11], "Tokio": [35.68, 139.69],
    "Praga": [50.08, 14.44], "Český Krumlov": [48.81, 14.32], "Viena": [48.21, 16.37], "Budapest": [47.50, 19.04],
    "Sarria": [42.78, -7.41], "Portomarín": [42.81, -7.62], "Palas de Rei": [42.87, -7.87], "Arzúa": [42.93, -8.16], "Santiago": [42.88, -8.54],
    "Ponferrada": [42.55, -6.60], "O Cebreiro": [42.71, -7.04], "Lugo": [43.01, -7.56], "Melide": [42.91, -8.01],
    "Hanói": [21.03, 105.85], "Ha Long": [20.95, 107.08], "Siem Reap": [13.36, 103.86], "Bangkok": [13.76, 100.50]
  },
  // Destino de cada receptivo (para el mapa del catálogo)
  tourGeo: { "city-tour": "Bogotá", "zipaquira": "Zipaquirá", "guatavita-zipaquira": "Guatavita", "nemocon": "Nemocón", "villa-de-leyva": "Villa de Leyva", "andres-chia": "Chía", "compras": "Bogotá", "gastronomica": "Bogotá" },

  /* ---------------- RECEPTIVOS (producto propio) ---------------- */
  tours: [
    {
      id: "city-tour", city: "bogota", img: "candelaria", alt: "Calle de Bogotá con murales y taxis amarillos",
      name: { es: "City Tour por Bogotá", en: "Bogotá City Tour" },
      short: { es: "La Candelaria, Plaza de Bolívar, Museo Botero, Museo del Oro y Monserrate en un día.", en: "La Candelaria, Bolívar Square, Botero Museum, Gold Museum and Monserrate in one day." },
      hours: 8, type: "full",
      modes: [
        { key: "bilingue", label: { es: "Con guía bilingüe", en: "With bilingual guide" }, prices: [230, 115, 80, 60] },
        { key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [160, 80, 60, 40] }
      ],
      highlights: { es: ["Chorro de Quevedo, donde nació la ciudad", "Museo Botero y Museo del Oro", "Subida a Monserrate (3.152 m)", "Plaza de los Artesanos y asesoría en esmeraldas"], en: ["Chorro de Quevedo, where the city was born", "Botero Museum and Gold Museum", "Ride up Monserrate (3,152 m)", "Artisans' market and trusted emerald advice"] },
      steps: [
        { t: "08:00", es: "Recogida en su hotel", en: "Hotel pick-up" },
        { t: "09:00", es: "La Candelaria a pie: Chorro de Quevedo y arquitectura colonial", en: "La Candelaria on foot: Chorro de Quevedo and colonial streets" },
        { t: "10:30", es: "Plaza de Bolívar: Capitolio, Catedral Primada, Palacio de Justicia", en: "Bolívar Square: Capitol, Cathedral, Palace of Justice" },
        { t: "11:30", es: "Museo Botero y Museo del Oro", en: "Botero Museum and Gold Museum" },
        { t: "14:00", es: "Almuerzo típico (no incluido) y subida a Monserrate", en: "Local lunch (not included) and ride up Monserrate" },
        { t: "16:00", es: "Compras opcionales y regreso al hotel", en: "Optional shopping and return to hotel" }
      ],
      includes: { es: ["Transporte privado en Van", "Guía según modalidad", "Recogida y regreso al hotel"], en: ["Private van transport", "Guide per selected option", "Hotel pick-up and drop-off"] },
      excludes: { es: ["Almuerzo", "Entradas a museos y funicular", "Propinas"], en: ["Lunch", "Museum and cable-car tickets", "Tips"] }
    },
    {
      id: "zipaquira", city: "bogota", img: "zipaquira", alt: "Cruz iluminada dentro de la Catedral de Sal de Zipaquirá",
      name: { es: "Catedral de Sal de Zipaquirá", en: "Zipaquirá Salt Cathedral" },
      short: { es: "Una catedral tallada 180 m bajo tierra y el pueblo colonial de Zipaquirá.", en: "A cathedral carved 180 m underground plus the colonial town of Zipaquirá." },
      hours: 7, type: "full",
      modes: [{ key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [250, 130, 100, 80] }],
      highlights: { es: ["Entrada básica incluida", "Viacrucis de 14 estaciones tallado en sal", "La cruz tallada más grande del mundo", "Recorrido por el pueblo y almuerzo típico"], en: ["Basic entrance included", "14 Stations of the Cross carved in salt", "The world's largest carved cross", "Town walk and traditional lunch stop"] },
      steps: [
        { t: "08:00", es: "Recogida en el hotel y salida hacia Zipaquirá (29 km)", en: "Hotel pick-up, drive to Zipaquirá (29 km)" },
        { t: "10:00", es: "Ingreso con entradas listas y guía local de la Catedral", en: "Entry with tickets ready and local cathedral guide" },
        { t: "12:30", es: "Centro histórico: plaza principal y casas coloniales", en: "Historic centre: main square and colonial houses" },
        { t: "13:30", es: "Almuerzo en restaurante típico (no incluido)", en: "Lunch at a traditional restaurant (not included)" },
        { t: "15:00", es: "Regreso a Bogotá", en: "Return to Bogotá" }
      ],
      tip: { es: "Recomendamos ir de lunes a viernes: los fines de semana el trayecto puede tomar 3 horas.", en: "Go Monday to Friday: on weekends the drive can take up to 3 hours." },
      includes: { es: ["Transporte privado", "Conductor guía", "Entrada básica a la Catedral"], en: ["Private transport", "Driver-guide", "Basic cathedral entrance"] },
      excludes: { es: ["Almuerzo", "Audioguía", "Propinas"], en: ["Lunch", "Audio guide", "Tips"] }
    },
    {
      id: "guatavita-zipaquira", city: "bogota", img: "guatavita", alt: "Laguna de Guatavita rodeada de bosque",
      name: { es: "Laguna de Guatavita + Catedral de Sal", en: "Guatavita Lagoon + Salt Cathedral" },
      short: { es: "El origen de la leyenda de El Dorado y la Catedral de Sal en un full day.", en: "The birthplace of the El Dorado legend and the Salt Cathedral in one full day." },
      hours: 8, type: "full",
      modes: [{ key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [300, 160, 120, 90] }],
      highlights: { es: ["Entradas a la Laguna y a la Catedral incluidas", "Parada en la Casa al Revés", "Caminata de 1 hora por la laguna sagrada muisca", "City tour por Zipaquirá"], en: ["Lagoon and cathedral tickets included", "Stop at the Upside-Down House", "1-hour walk around the sacred Muisca lagoon", "Zipaquirá town tour"] },
      steps: [
        { t: "08:00", es: "Recogida y ruta por La Calera, entre valles y montañas", en: "Pick-up and scenic drive through La Calera" },
        { t: "09:30", es: "Parada en la Casa al Revés (entrada opcional)", en: "Stop at the Upside-Down House (optional entry)" },
        { t: "10:30", es: "Laguna de Guatavita: la leyenda de El Dorado", en: "Guatavita Lagoon: the legend of El Dorado" },
        { t: "13:30", es: "Catedral de Sal de Zipaquirá con guía local", en: "Zipaquirá Salt Cathedral with local guide" },
        { t: "16:00", es: "Almuerzo (no incluido), city tour y regreso", en: "Lunch (not included), town tour and return" }
      ],
      includes: { es: ["Transporte privado", "Conductor guía", "Entradas básicas a Laguna y Catedral"], en: ["Private transport", "Driver-guide", "Basic lagoon and cathedral tickets"] },
      excludes: { es: ["Almuerzo", "Entrada a la Casa al Revés"], en: ["Lunch", "Upside-Down House ticket"] }
    },
    {
      id: "nemocon", city: "bogota", img: "nemocon", alt: "Capilla iluminada dentro de una mina de sal",
      name: { es: "Mina de Sal de Nemocón + Andrés de Chía", en: "Nemocón Salt Mine + Andrés de Chía" },
      short: { es: "Espejos de salmuera, la locación de la película Los 33 y almuerzo en Andrés.", en: "Brine mirrors, the set of the film The 33, and lunch at Andrés." },
      hours: 7, type: "full",
      modes: [{ key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [280, 150, 110, 80] }],
      highlights: { es: ["Entrada a la Mina incluida", "Espejos de salmuera y cascada de sal", "La halita más grande del mundo", "Parada en Guatavita pueblo"], en: ["Mine entrance included", "Brine mirrors and salt waterfall", "The world's largest halite", "Stop in Guatavita village"] },
      steps: [
        { t: "08:00", es: "Recogida y parada en Guatavita: postre típico y Museo Muisca", en: "Pick-up, stop in Guatavita: local dessert and Muisca museum" },
        { t: "10:30", es: "Mina de Sal de Nemocón con casco y guía", en: "Nemocón Salt Mine with helmet and guide" },
        { t: "13:30", es: "Almuerzo en Andrés Carne de Res, Chía (no incluido)", en: "Lunch at Andrés Carne de Res, Chía (not included)" },
        { t: "16:00", es: "Regreso al hotel", en: "Return to hotel" }
      ],
      includes: { es: ["Transporte privado", "Conductor guía", "Entrada a la Mina"], en: ["Private transport", "Driver-guide", "Mine entrance"] },
      excludes: { es: ["Almuerzo", "Propinas"], en: ["Lunch", "Tips"] }
    },
    {
      id: "villa-de-leyva", city: "bogota", img: "villa-de-leyva", alt: "Calle empedrada y casas blancas en Villa de Leyva",
      name: { es: "Villa de Leyva y pueblos boyacenses", en: "Villa de Leyva & Boyacá villages" },
      short: { es: "Dos días por Puente de Boyacá, Ráquira, Sutamarchán, Chiquinquirá y Ubaté.", en: "Two days through Boyacá Bridge, Ráquira, Sutamarchán, Chiquinquirá and Ubaté." },
      hours: 48, type: "multi",
      modes: [{ key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [400, 220, 150, 120] }],
      highlights: { es: ["Pueblo Patrimonio fundado en 1572", "Artesanías de Ráquira", "Parrilla boyacense en Sutamarchán", "Café incluido en Chiquinquirá"], en: ["Heritage town founded in 1572", "Ráquira handicrafts", "Boyacá-style grill in Sutamarchán", "Coffee included in Chiquinquirá"] },
      steps: [
        { t: "Día 1", es: "Bogotá – Puente de Boyacá – Villa de Leyva – Ráquira – Sutamarchán", en: "Bogotá – Boyacá Bridge – Villa de Leyva – Ráquira – Sutamarchán" },
        { t: "Día 2", es: "Villa de Leyva – Chiquinquirá – Ubaté (almojábanas) – Bogotá", en: "Villa de Leyva – Chiquinquirá – Ubaté (almojábanas) – Bogotá" }
      ],
      includes: { es: ["Transporte privado 2 días", "Conductor guía", "Café en Chiquinquirá"], en: ["Private transport for 2 days", "Driver-guide", "Coffee in Chiquinquirá"] },
      excludes: { es: ["Hotel en Villa de Leyva (lo cotizamos)", "Comidas"], en: ["Hotel in Villa de Leyva (we can quote it)", "Meals"] }
    },
    {
      id: "andres-chia", city: "bogota", img: "bogota-noche", alt: "Bogotá iluminada de noche",
      name: { es: "Noche de rumba en Andrés de Chía", en: "Party night at Andrés de Chía" },
      short: { es: "Cena y rumba en el restaurante más famoso de Colombia, con transporte puerta a puerta.", en: "Dinner and party at Colombia's most famous restaurant, door-to-door transport." },
      hours: 6, type: "night",
      modes: [{ key: "transporte", label: { es: "Solo transporte", en: "Transport only" }, prices: [90, 50, 35, 25] }],
      highlights: { es: ["Recogida a las 6:00 p. m.", "Regreso a la hora que usted decida", "Conductor esperando durante la noche"], en: ["Pick-up at 6:00 p.m.", "Return whenever you decide", "Driver on call all night"] },
      steps: [
        { t: "18:00", es: "Recogida en el hotel", en: "Hotel pick-up" },
        { t: "19:00", es: "Llegada a Andrés Carne de Res, Chía", en: "Arrival at Andrés Carne de Res, Chía" },
        { t: "00:00", es: "Avísenos 30 minutos antes y lo llevamos de vuelta", en: "Text us 30 minutes ahead and we drive you back" }
      ],
      includes: { es: ["Transporte ida y regreso"], en: ["Round-trip transport"] },
      excludes: { es: ["Cena y bebidas", "Cover"], en: ["Dinner and drinks", "Cover charge"] }
    },
    {
      id: "compras", city: "bogota", img: "compras", alt: "Personas con bolsas de compras",
      name: { es: "Tour de compras", en: "Shopping tour" },
      short: { es: "Andino, El Retiro, Atlantis, Unicentro u outlets de cuero y calzado.", en: "Andino, El Retiro, Atlantis, Unicentro or leather and shoe outlets." },
      hours: 4, type: "half",
      modes: [{ key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [50, 30, 20, 15] }],
      highlights: { es: ["Centros comerciales o outlets, usted elige", "Asesoría para cuero y esmeraldas", "Van Mercedes Vito o similar"], en: ["Malls or outlets, your choice", "Advice on leather and emeralds", "Mercedes Vito van or similar"] },
      steps: [
        { t: "14:00", es: "Recogida en el hotel", en: "Hotel pick-up" },
        { t: "14:30", es: "Recorrido por los centros comerciales u outlets elegidos", en: "Visit to the chosen malls or outlets" },
        { t: "18:00", es: "Regreso al hotel", en: "Return to hotel" }
      ],
      includes: { es: ["Transporte privado", "Conductor guía"], en: ["Private transport", "Driver-guide"] },
      excludes: { es: ["Compras", "Alimentación"], en: ["Purchases", "Food"] }
    },
    {
      id: "gastronomica", city: "bogota", img: "arepas", alt: "Arepa colombiana con queso",
      name: { es: "Bogotá gastronómica", en: "Bogotá food tour" },
      short: { es: "De la cocina típica a los restaurantes de moda: armamos la ruta a su gusto.", en: "From traditional dishes to the city's trendiest tables: a route built around you." },
      hours: 5, type: "night", quote: true,
      modes: [],
      highlights: { es: ["Cocina colombiana, peruana, asiática, vegana", "Zonas G, T y Usaquén", "Ruta personalizada"], en: ["Colombian, Peruvian, Asian and vegan cuisine", "Zona G, Zona T and Usaquén", "Tailor-made route"] },
      steps: [],
      includes: { es: ["Transporte y ruta a medida"], en: ["Transport and tailor-made route"] },
      excludes: { es: ["Consumos"], en: ["Food and drinks"] }
    }
  ],

  cities: [
    { id: "bogota", name: "Bogotá & alrededores", img: "monserrate", active: true },
    { id: "cartagena", name: "Cartagena", img: "cartagena" },
    { id: "eje", name: "Eje Cafetero", img: "cocora" },
    { id: "medellin", name: "Medellín", img: "medellin" }
  ],

  /* ---------------- PLANES MAYORISTAS (marca blanca) ---------------- */
  plans: [
    {
      id: "corea-japon", type: "grupal", region: "asia", img: "seul", gallery: ["seul", "miyajima", "kioto"],
      name: { es: "Corea y Japón, el alma de Oriente", en: "Korea & Japan, the soul of the East" },
      days: 14, nights: 11, depart: "2027-06-18", ret: "2027-07-01", from: "Bogotá",
      price: 6490, sample: true, seats: 12, sampleSeats: true,
      airline: "Turkish Airlines",
      countries: ["Corea del Sur", "Japón"],
      cities: ["Seúl", "Suwon", "Jeonju", "Damyang", "Haeinsa", "Busan", "Fukuoka", "Iwakuni", "Miyajima", "Hiroshima", "Kioto", "Hakone", "Tokio"],
      facts: { meals: "Desayunos + 5 almuerzos + 2 cenas", guide: "Guía acompañante en español", insurance: "Seguro médico hasta USD 60.000", trains: "Tren bala Hiroshima–Kioto–Odawara" },
      highlights: ["Zona desmilitarizada (DMZ) y telesilla", "Palacios de Gyeongbokgung y Changdeokgung", "Santuario flotante de Itsukushima", "Memorial de la Paz de Hiroshima", "Crucero por el lago Ashi con vista al Fuji", "Tokyo Skytree"],
      itinerary: [
        ["Bogotá – Estambul", "Vuelo Turkish TK800 con destino a Estambul. Noche a bordo."],
        ["Estambul – Seúl", "Conexión en Estambul y vuelo nocturno TK90 hacia Seúl."],
        ["Seúl", "Llegada, traslado al hotel y tiempo libre."],
        ["Seúl – DMZ – Seúl", "Observatorio Aegibong, Zona Desmilitarizada con telesilla, Puente de la Libertad. Noche en Myeongdong con cena incluida y regreso en metro."],
        ["Seúl", "Palacio Changdeokgung, Bukchon Hanok Village, Memorial de la Guerra, Gangnam y Lotte World Tower. Almuerzo incluido."],
        ["Seúl – Suwon – Jeonju", "Palacio Gyeongbokgung y cambio de guardia, murallas de Suwon (UNESCO) y casco histórico hanok de Jeonju."],
        ["Jeonju – Damyang – Haeinsa – Busan", "Taller de gochujang, bosque de bambú de Juknokwon, templo de Haeinsa con el Tripitaka Coreana."],
        ["Busan – Fukuoka", "Templo Haedong Yonggung junto al mar, Memorial de Naciones Unidas, mercado de Nampo y vuelo a Fukuoka."],
        ["Fukuoka – Miyajima – Hiroshima", "Puente Kintai-kyo, ferry al santuario de Itsukushima y Museo de la Paz. Cena incluida."],
        ["Hiroshima – Kioto", "Tren de alta velocidad a Kioto y tarde libre entre templos y jardines."],
        ["Kioto – Hakone – Tokio", "Tren a Odawara, crucero por el lago Ashi y teleférico al monte Komagatake."],
        ["Tokio", "Visita de siete horas: Zojoji, cruce de Shibuya, Templo Meiji y Tokyo Skytree."],
        ["Tokio", "Día libre para compras o excursiones opcionales."],
        ["Tokio – Bogotá", "Traslado al aeropuerto y vuelo de regreso. Fin de nuestros servicios."]
      ],
      includes: ["Tiquete aéreo Turkish desde Bogotá con impuestos", "1 maleta de 23 kg + equipaje de mano", "Traslados de llegada y salida", "Desayuno buffet diario", "5 almuerzos y 2 cenas", "Vuelo Busan – Fukuoka", "Trenes de alta velocidad", "Entradas según itinerario", "Seguro médico hasta USD 60.000"],
      excludes: ["Gastos personales", "Suplemento de seguro para mayores de 70 años (USD 35)", "Visado de Japón (COP 160.000)", "Registro Visit Japan"],
      docs: ["Pasaporte con vigencia mínima de 6 meses", "Visa de Japón", "Menores: registro civil y permiso de salida autenticado"]
    },
    {
      id: "capitales-imperiales", type: "grupal", region: "europa", img: "praga", gallery: ["praga"],
      name: { es: "Capitales Imperiales: Praga, Viena y Budapest", en: "Imperial Capitals: Prague, Vienna & Budapest" },
      days: 7, nights: 6, depart: "2027-05-10", sampleDate: true, price: 2890, sample: true, seats: 8, sampleSeats: true,
      countries: ["Rep. Checa", "Austria", "Hungría"], cities: ["Praga", "Český Krumlov", "Viena", "Budapest"],
      highlights: ["Cena de bienvenida con coches Old-Timer", "Palacio de Schönbrunn", "Barco privado por el Danubio"],
      itinerary: [["Praga", "Llegada y cena de bienvenida."], ["Praga", "Puente de Carlos y Ciudad Vieja."], ["Praga – Viena", "Vía Český Krumlov."], ["Viena", "Schönbrunn y concierto."], ["Viena – Budapest", "Bodega Scheiblhofer."], ["Budapest", "Cena en barco por el Danubio."], ["Budapest", "Traslado al aeropuerto."]],
      includes: ["Alojamiento", "Traslados", "Cenas especiales"], excludes: ["Vuelos internacionales"], docs: ["Pasaporte"]
    },
    {
      id: "navidad-roma", type: "grupal", region: "europa", img: "roma-navidad", gallery: ["roma-navidad"],
      name: { es: "Navidad en Roma y Año Nuevo", en: "Christmas in Rome & New Year" },
      days: 9, nights: 8, depart: "2026-12-22", sampleDate: true, price: 3150, sample: true, seats: 3, sampleSeats: true,
      countries: ["Italia"], cities: ["Roma", "Vaticano"], highlights: ["Misa de Gallo en el Vaticano", "Cena de Fin de Año"],
      itinerary: [["Bogotá – Roma", "Vuelo nocturno."]], includes: ["Hotel", "Traslados"], excludes: ["Comidas no indicadas"], docs: ["Pasaporte"]
    },
    {
      id: "baltico-tallin", type: "grupal", region: "europa", img: "tallin", gallery: ["tallin"],
      name: { es: "Shorex Báltico: Tallin medieval", en: "Baltic Shorex: medieval Tallinn" },
      days: 1, nights: 0, depart: "2027-07-05", sampleDate: true, price: 89, sample: true, seats: 20, sampleSeats: true,
      countries: ["Estonia"], cities: ["Tallin"], highlights: ["Casco medieval a pie"],
      itinerary: [["Tallin", "Recorrido a pie de 3 a 4 horas."]], includes: ["Guía en español"], excludes: ["Entradas"], docs: ["Pasaporte"]
    },
    {
      id: "vietnam", type: "grupal", region: "asia", img: "halong", gallery: ["halong"],
      name: { es: "Vietnam, Camboya, Tailandia y Estambul", en: "Vietnam, Cambodia, Thailand & Istanbul" },
      days: 20, nights: 17, depart: "2027-03-08", sampleDate: true, price: 5790, sample: true, seats: 6, sampleSeats: true,
      countries: ["Vietnam", "Camboya", "Tailandia", "Turquía"], cities: ["Hanói", "Ha Long", "Siem Reap", "Bangkok", "Estambul"], highlights: ["Crucero en Ha Long", "Templos de Angkor"],
      itinerary: [["Bogotá – Estambul", "Vuelo."]], includes: ["Tiquete aéreo"], excludes: ["Visas"], docs: ["Pasaporte"]
    },
    {
      id: "camino-sarria", type: "especial", region: "camino", img: "camino-santiago", gallery: ["camino-santiago", "camino-concha"],
      name: { es: "Camino Francés: de Sarria a Santiago", en: "French Way: Sarria to Santiago" },
      days: 8, nights: 7, price: 690, sample: true, countries: ["España"], cities: ["Sarria", "Portomarín", "Palas de Rei", "Arzúa", "Santiago"],
      highlights: ["Los últimos 100 km para la Compostela", "Traslado de maletas"], itinerary: [["Sarria", "Llegada."]], includes: ["Alojamiento", "Traslado de maletas"], excludes: ["Vuelos"], docs: ["Pasaporte"]
    },
    {
      id: "camino-bici", type: "especial", region: "camino", img: "camino-bici", gallery: ["camino-bici"],
      name: { es: "Camino Francés en bicicleta: Ponferrada a Santiago", en: "French Way by bike: Ponferrada to Santiago" },
      days: 8, nights: 7, price: 980, sample: true, countries: ["España"], cities: ["Ponferrada", "O Cebreiro", "Santiago"],
      highlights: ["Bicicleta incluida"], itinerary: [["Ponferrada", "Llegada."]], includes: ["Bicicleta", "Alojamiento"], excludes: ["Vuelos"], docs: ["Pasaporte"]
    },
    {
      id: "camino-primitivo", type: "especial", region: "camino", img: "camino-concha", gallery: ["camino-concha"],
      name: { es: "Camino Primitivo: de Lugo a Santiago", en: "Primitive Way: Lugo to Santiago" },
      days: 7, nights: 6, price: 524, countries: ["España"], cities: ["Lugo", "Melide", "Santiago"],
      highlights: ["Muralla romana de Lugo"], itinerary: [["Lugo", "Llegada."]], includes: ["Alojamiento"], excludes: ["Vuelos"], docs: ["Pasaporte"]
    },
    {
      id: "kioto-express", type: "especial", region: "asia", img: "kioto", gallery: ["kioto"],
      name: { es: "Japón esencial: Tokio, Hakone y Kioto", en: "Essential Japan: Tokyo, Hakone & Kyoto" },
      days: 10, nights: 9, price: 3990, sample: true, countries: ["Japón"], cities: ["Tokio", "Hakone", "Kioto"],
      highlights: ["Japan Rail Pass"], itinerary: [["Tokio", "Llegada."]], includes: ["Hoteles"], excludes: ["Vuelos"], docs: ["Pasaporte", "Visa de Japón"]
    }
  ],

  regions: [
    { id: "europa", es: "Europa", en: "Europe", img: "praga" },
    { id: "asia", es: "Asia", en: "Asia", img: "kioto" },
    { id: "camino", es: "Camino de Santiago", en: "Camino de Santiago", img: "camino-santiago" },
    { id: "colombia", es: "Colombia", en: "Colombia", img: "cartagena", href: "colombia.html" }
  ]
};
