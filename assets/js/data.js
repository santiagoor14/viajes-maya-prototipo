/* =========================================================
   Viajes Maya — datos del sitio
   Este archivo alimenta tarjetas, fichas, tablero de salidas y
   folletos PDF. Las tarifas de transporte y hoteles están en tarifas.js.
   Para cambiar un precio, una fecha o un texto, se edita aquí una
   sola vez y se actualiza en todo el sitio.
   ========================================================= */
window.MAYA = {
  whatsapp: "573102018820",
  phone: "+57 310 201 8820",
  email: "gerencia@viajesmaya.com.co",
  rnt: "10788",
  years: 22,
  social: {
    instagram: "https://www.instagram.com/viajesmaya/",
    facebook: "https://www.facebook.com/ViajesMayaSAS/",
    googleReviews: ""            // PENDIENTE: enlace para dejar reseña en Google. Vacío = el bloque no se muestra
  },

  /* PAGOS · hoy: transferencia o link de pago que envía el asesor.
     PENDIENTE: cuando Wompi esté configurado, pegar aquí el link de pago.
     Al llenarlo, el botón y el código QR apuntan a Wompi automáticamente. */
  payment: { wompiLink: "", deposit: 0.30 },

  /* FORMULARIOS · vacío = el visitante envía su solicitud por WhatsApp o por su correo.
     Si el sitio final tiene un servicio de formularios (Formspree, webhook, WordPress…),
     pegar aquí la URL que recibe el POST en JSON y el envío será directo. */
  formEndpoint: "",

  /* Tasas de referencia para mostrar precios en pesos y euros. Base: 1 USD.
     PENDIENTE: actualizar con la TRM vigente. */
  rates: { USD: 1, COP: 3950, EUR: 0.92 },

  /* Coordenadas (lat, lon) para el mapa de ruta de las fichas y el PDF */
  geo: {
    "Bogotá": [4.711, -74.072], "Chía": [4.861, -74.058], "Zipaquirá": [5.026, -74.004], "Nemocón": [5.067, -73.877],
    "Guatavita": [4.977, -73.776], "Villa de Leyva": [5.633, -73.524],
    "Medellín": [6.244, -75.581], "Jericó": [5.791, -75.786], "Armenia": [4.535, -75.681], "Salento": [4.637, -75.570], "Parque del Café": [4.540, -75.771], "Quimbaya": [4.623, -75.763], "Filandia": [4.674, -75.658],
    "Estambul": [41.01, 28.98], "Ankara": [39.93, 32.86], "Capadocia": [38.64, 34.83], "Konya": [37.87, 32.48], "Pamukkale": [37.92, 29.12], "Éfeso": [37.94, 27.34], "Esmirna": [38.42, 27.14], "Troya": [39.96, 26.24], "Çanakkale": [40.15, 26.41], "Bursa": [40.18, 29.07],
    "Osaka": [34.69, 135.50], "Nara": [34.69, 135.80], "Kioto": [35.01, 135.77], "Nagoya": [35.18, 136.91], "Takayama": [36.15, 137.25], "Shirakawago": [36.26, 136.91], "Hakone": [35.23, 139.11], "Tokio": [35.68, 139.69], "Nikko": [36.76, 139.60], "Kawaguchiko": [35.50, 138.76],
    "Bangkok": [13.76, 100.50], "Ayutthaya": [14.35, 100.57], "Sukhothai": [17.01, 99.82], "Chiang Rai": [19.91, 99.84], "Chiang Mai": [18.79, 98.98],
    "Juliaca": [-15.50, -70.13], "Puno": [-15.84, -70.02], "Copacabana": [-16.17, -69.09], "La Paz": [-16.49, -68.12], "Uyuni": [-20.46, -66.83],
    "Vilnius": [54.69, 25.28], "Kaunas": [54.90, 23.90], "Colina de las Cruces": [56.02, 23.42], "Riga": [56.95, 24.11], "Sigulda": [57.15, 24.85], "Pärnu": [58.39, 24.50], "Tallin": [59.44, 24.75], "Helsinki": [60.17, 24.94],
    "Varsovia": [52.23, 21.01], "Kazimierz Dolny": [51.32, 21.95], "Zamość": [50.72, 23.25], "Cracovia": [50.06, 19.94], "Częstochowa": [50.81, 19.12], "Ryn": [53.94, 21.55]
  },
  // Nombres de lugares en inglés (se reemplazan en rutas e itinerarios)
  placesEn: { "Estambul": "Istanbul", "Capadocia": "Cappadocia", "Éfeso": "Ephesus", "Esmirna": "Izmir", "Pérgamo": "Pergamon", "Troya": "Troy", "Kioto": "Kyoto", "Tokio": "Tokyo", "Monte Fuji": "Mount Fuji", "Tallin": "Tallinn", "Colina de las Cruces": "Hill of Crosses", "Varsovia": "Warsaw", "Cracovia": "Kraków", "Guarida del Lobo": "Wolf's Lair", "Estocolmo": "Stockholm", "Copenhague": "Copenhagen", "Curonia": "Curonian Spit", "Salar de Uyuni": "Uyuni salt flats", "Parque del Café": "Coffee Park", "Eje Cafetero": "Coffee Region", " y ": " & " },
  // Destino de cada tour (para el mapa del catálogo)
  tourGeo: { "city-tour": "Bogotá", "zipaquira": "Zipaquirá", "guatavita-zipaquira": "Guatavita", "nemocon": "Nemocón", "villa-de-leyva": "Villa de Leyva", "andres-chia": "Chía", "compras": "Bogotá", "gastronomica": "Bogotá" },

  /* ---------------- TOURS PROPIOS ----------------
     Precios en USD por persona para 1, 2, 3 y 4 viajeros.
     Desde 5 viajeros aplica tarifa especial (se cotiza). */
  tours: [
    {
      id: "city-tour", city: "bogota", img: "plaza-bolivar", gallery: ["candelaria-calle", "chorro-quevedo", "palacio-lievano"], alt: "Plaza de Bolívar y Catedral Primada de Bogotá",
      name: { es: "City Tour por Bogotá", en: "Bogotá City Tour" },
      short: { es: "La Candelaria, Plaza de Bolívar, Museo Botero, Museo del Oro y Monserrate.", en: "La Candelaria, Bolívar Square, Botero Museum, Gold Museum and Monserrate." },
      about: { es: "Bogotá está a 2.640 metros sobre el nivel del mar y guarda su historia en La Candelaria, el barrio colonial donde nació la ciudad. El recorrido une plazas, museos y el cerro más famoso de la capital.", en: "Bogotá sits 2,640 metres above sea level and keeps its history in La Candelaria, the colonial quarter where the city was born. The tour links its squares, its museums and the capital's best-known hill." },
      hours: 5, type: "half",
      modes: [
        { key: "bilingue", label: { es: "Con guía bilingüe", en: "With bilingual guide" }, prices: [180, 110, 80, 40] },
        { key: "conductor", label: { es: "Conductor guía", en: "Driver-guide" }, prices: [110, 70, 50, 30] }
      ],
      highlights: { es: ["Chorro de Quevedo, donde nació la ciudad", "Museo Botero: 123 obras del maestro y 87 de artistas internacionales", "Museo del Oro: más de 30.000 piezas y la balsa muisca", "Monserrate, a 3.152 metros de altura"], en: ["Chorro de Quevedo, where the city was born", "Botero Museum: 123 works by the master and 87 by international artists", "Gold Museum: over 30,000 pieces and the Muisca raft", "Monserrate, 3,152 metres above sea level"] },
      steps: [
        { es: "Recogida en tu hotel y traslado al centro histórico", en: "Hotel pick-up and transfer to the historic centre" },
        { es: "La Candelaria: Chorro de Quevedo, calles y arquitectura colonial", en: "La Candelaria: Chorro de Quevedo, its streets and colonial architecture" },
        { es: "Plaza de Bolívar: Capitolio Nacional, Palacio Presidencial, Catedral Primada y Palacio de Justicia", en: "Bolívar Square: National Capitol, Presidential Palace, Cathedral and Palace of Justice" },
        { es: "Museo Botero y Museo del Oro", en: "Botero Museum and Gold Museum" },
        { es: "Monserrate, en funicular o teleférico. Según el clima, se visita al inicio o al final", en: "Monserrate, by funicular or cable car. Visited first or last, depending on the weather" },
        { es: "Opcional: Plaza de los Artesanos y asesoría para comprar esmeraldas. Regreso al hotel", en: "Optional: artisans' market and advice on buying emeralds. Return to your hotel" }
      ],
      tip: { es: "En Monserrate hay dos restaurantes con vista a la ciudad. Lleva abrigo: arriba hace más frío que en el centro.", en: "Monserrate has two restaurants with city views. Bring a jacket: it is colder up there than downtown." },
      includes: { es: ["Transporte privado en Van Mercedes Vito o similar", "Guía según la modalidad elegida", "Recogida y regreso al hotel"], en: ["Private transport in a Mercedes Vito van or similar", "Guide according to the option you choose", "Hotel pick-up and drop-off"] },
      excludes: { es: ["Almuerzo", "Gastos no especificados"], en: ["Lunch", "Anything not listed"] }
    },
    {
      id: "zipaquira", city: "bogota", img: "zipaquira", alt: "Cruz iluminada dentro de la Catedral de Sal de Zipaquirá",
      name: { es: "Catedral de Sal de Zipaquirá", en: "Zipaquirá Salt Cathedral" },
      short: { es: "Una catedral tallada en la sal, a 180 metros bajo tierra, y un pueblo colonial.", en: "A cathedral carved into salt 180 metres underground, plus a colonial town." },
      about: { es: "A 29 kilómetros de Bogotá, la Catedral de Sal se recorre por un viacrucis de 14 estaciones a lo largo de 386 metros, hasta la cúpula, el coro y el nártex. Después visitamos el centro de Zipaquirá.", en: "Just 29 kilometres from Bogotá, the Salt Cathedral is reached along 14 Stations of the Cross over 386 metres, down to the dome, the choir and the narthex. Afterwards we visit the centre of Zipaquirá." },
      hours: 7, type: "full",
      modes: [{ key: "privado", label: { es: "Van privada con entrada básica", en: "Private van with basic entry" }, prices: [200, 120, 90, 80] }],
      highlights: { es: ["14 estaciones talladas en roca de sal", "Cúpula, coro y nártex a 180 metros de profundidad", "Centro histórico de Zipaquirá", "Entrada básica a la Catedral incluida"], en: ["14 stations carved in rock salt", "Dome, choir and narthex 180 metres underground", "Zipaquirá's historic centre", "Basic Cathedral entry included"] },
      steps: [
        { t: "8:00", es: "Recogida en tu hotel. El trayecto puede tomar hasta 2 horas según el tráfico", en: "Hotel pick-up. The drive can take up to 2 hours depending on traffic" },
        { es: "Recorrido por la Catedral de Sal con el guía del lugar (servicio compartido)", en: "Visit to the Salt Cathedral with the on-site guide (shared service)" },
        { es: "Paseo por el pueblo de Zipaquirá y tiempo para almorzar (no incluido)", en: "Walk around the town of Zipaquirá and time for lunch (not included)" },
        { es: "Regreso a tu hotel en Bogotá", en: "Return to your hotel in Bogotá" }
      ],
      tip: { es: "Te recomendamos ir de lunes a viernes: los fines de semana el trayecto puede tomar hasta 3 horas.", en: "We recommend going Monday to Friday: at weekends the drive can take up to 3 hours." },
      includes: { es: ["Transporte privado en Van Mercedes Vito o similar", "Entrada básica a la Catedral de Sal", "Guía compartido de la Catedral", "Recogida y regreso al hotel"], en: ["Private transport in a Mercedes Vito van or similar", "Basic entry to the Salt Cathedral", "Shared Cathedral guide", "Hotel pick-up and drop-off"] },
      excludes: { es: ["Almuerzo", "Atracciones adicionales de la Catedral"], en: ["Lunch", "Extra attractions at the Cathedral"] }
    },
    {
      id: "guatavita-zipaquira", city: "bogota", img: "guatavita", alt: "Laguna de Guatavita rodeada de bosque",
      name: { es: "Laguna de Guatavita y Catedral de Sal", en: "Lake Guatavita & Salt Cathedral" },
      short: { es: "La leyenda de El Dorado y la Catedral de Sal en un solo día.", en: "The legend of El Dorado and the Salt Cathedral in a single day." },
      about: { es: "Salimos por La Calera hacia la laguna sagrada de los muiscas, origen de la leyenda de El Dorado, y por la tarde bajamos a la Catedral de Sal de Zipaquirá.", en: "We leave through La Calera to the sacred lake of the Muisca, source of the legend of El Dorado, and in the afternoon we go down into the Zipaquirá Salt Cathedral." },
      hours: 8, type: "full",
      modes: [{ key: "privado", label: { es: "Van privada con entradas básicas", en: "Private van with basic entries" }, prices: [300, 200, 180, 130] }],
      highlights: { es: ["Laguna de Guatavita, origen de El Dorado", "Catedral de Sal de Zipaquirá", "Paisajes de La Calera y la sabana", "Entradas básicas incluidas"], en: ["Lake Guatavita, birthplace of El Dorado", "Zipaquirá Salt Cathedral", "La Calera and savanna landscapes", "Basic entries included"] },
      steps: [
        { t: "8:00", es: "Recogida en tu hotel y salida por La Calera", en: "Hotel pick-up and departure through La Calera" },
        { es: "Caminata de cerca de una hora por la reserva hasta la laguna de Guatavita", en: "Walk of about one hour through the reserve up to Lake Guatavita" },
        { es: "Tiempo para almorzar (no incluido). Parada opcional en la Casa al Revés (entrada no incluida)", en: "Time for lunch (not included). Optional stop at the Upside-Down House (entry not included)" },
        { es: "Catedral de Sal de Zipaquirá, cerca de dos horas", en: "Zipaquirá Salt Cathedral, about two hours" },
        { es: "Recorrido de 45 minutos por el pueblo y regreso a Bogotá", en: "45-minute town tour and return to Bogotá" }
      ],
      tip: { es: "Lleva zapatos cómodos y chaqueta impermeable: la caminata a la laguna es en subida.", en: "Bring comfortable shoes and a rain jacket: the walk to the lake is uphill." },
      includes: { es: ["Transporte privado en Van Mercedes Vito o similar", "Entrada básica a la Laguna de Guatavita", "Entrada básica a la Catedral de Sal", "Recogida y regreso al hotel"], en: ["Private transport in a Mercedes Vito van or similar", "Basic entry to Lake Guatavita", "Basic entry to the Salt Cathedral", "Hotel pick-up and drop-off"] },
      excludes: { es: ["Almuerzo", "Entrada a la Casa al Revés"], en: ["Lunch", "Entry to the Upside-Down House"] }
    },
    {
      id: "nemocon", city: "bogota", img: "nemocon", alt: "Interior de la Mina de Sal de Nemocón",
      name: { es: "Mina de Sal de Nemocón y Andrés Carne de Res", en: "Nemocón Salt Mine & Andrés Carne de Res" },
      short: { es: "Espejos de salmuera, una cascada de sal y parada en Andrés de Chía.", en: "Brine mirrors, a salt waterfall and a stop at Andrés in Chía." },
      about: { es: "Una mina con espejos de salmuera y una cascada de sal, donde se rodó la película Los 33. En el camino pasamos por el pueblo de Guatavita y cerramos en Andrés Carne de Res, en Chía.", en: "A mine with brine mirrors and a salt waterfall, where the film The 33 was shot. On the way we stop in the town of Guatavita, and we finish at Andrés Carne de Res in Chía." },
      hours: 7, type: "full",
      modes: [{ key: "privado", label: { es: "Van privada con entrada a la mina", en: "Private van with mine entry" }, prices: [280, 150, 110, 80] }],
      highlights: { es: ["Espejos de salmuera y cascada de sal", "Cámara del Pálpito y su gran cristal de halita", "Set de la película Los 33", "Pueblo de Guatavita y su plaza de artesanos"], en: ["Brine mirrors and salt waterfall", "Heartbeat Chamber and its giant halite crystal", "Film set of The 33", "Town of Guatavita and its artisans' square"] },
      steps: [
        { t: "8:00", es: "Recogida en tu hotel", en: "Hotel pick-up" },
        { es: "Pueblo de Guatavita: postres, plaza de artesanos y museo muisca", en: "Town of Guatavita: local desserts, artisans' square and Muisca museum" },
        { es: "Museo de Historia Natural de la Sabana y entrada a la mina", en: "Natural History Museum of the Savanna and entry to the mine" },
        { es: "Espejos de salmuera, cascada de sal, capilla de la Virgen del Carmen (1968), Cámara del Pálpito y Tanque Santa Bárbara", en: "Brine mirrors, salt waterfall, chapel of the Virgin of Carmen (1968), Heartbeat Chamber and Santa Bárbara Tank" },
        { es: "Almuerzo en Andrés Carne de Res, en Chía (no incluido), y regreso al hotel", en: "Lunch at Andrés Carne de Res in Chía (not included) and return to your hotel" }
      ],
      includes: { es: ["Transporte privado en Van Mercedes Vito o similar", "Entrada a la Mina de Sal de Nemocón", "Recogida y regreso al hotel"], en: ["Private transport in a Mercedes Vito van or similar", "Entry to the Nemocón Salt Mine", "Hotel pick-up and drop-off"] },
      excludes: { es: ["Almuerzo en Andrés Carne de Res", "Gastos no especificados"], en: ["Lunch at Andrés Carne de Res", "Anything not listed"] }
    },
    {
      id: "villa-de-leyva", city: "bogota", img: "villa-de-leyva", gallery: ["villa-de-leyva-puerta", "villa-de-leyva-caballos", "ubate"], alt: "Plaza Mayor de Villa de Leyva reflejada en el agua",
      name: { es: "Villa de Leyva, 2 días y 1 noche", en: "Villa de Leyva, 2 days / 1 night" },
      short: { es: "Puente de Boyacá, Ráquira, Sutamarchán, Chiquinquirá y Ubaté.", en: "Boyacá Bridge, Ráquira, Sutamarchán, Chiquinquirá and Ubaté." },
      about: { es: "A 165 kilómetros de Bogotá, Villa de Leyva se fundó en 1572 y es monumento nacional desde 1954. Dos días para caminar su plaza y conocer los pueblos artesanos de Boyacá.", en: "165 kilometres from Bogotá, Villa de Leyva was founded in 1572 and has been a national monument since 1954. Two days to walk its square and visit Boyacá's craft towns." },
      hours: 48, type: "multi",
      modes: [{ key: "privado", label: { es: "Van privada, 2 días", en: "Private van, 2 days" }, prices: [380, 200, 140, 110] }],
      highlights: { es: ["Puente de Boyacá", "Plaza Mayor de Villa de Leyva", "Ráquira, pueblo de la cerámica", "Basílica de Chiquinquirá y Ubaté"], en: ["Boyacá Bridge", "Villa de Leyva's main square", "Ráquira, the pottery town", "Chiquinquirá Basilica and Ubaté"] },
      steps: [
        { t: "Día 1", ten: "Day 1", es: "Recogida a las 9:00, Puente de Boyacá, Ráquira y Sutamarchán (almuerzo no incluido). Llegada a Villa de Leyva y noche en el hotel que elijas (no incluido)", en: "Pick-up at 9:00, Boyacá Bridge, Ráquira and Sutamarchán (lunch not included). Arrival in Villa de Leyva and night at the hotel of your choice (not included)" },
        { t: "Día 2", ten: "Day 2", es: "Recogida a las 10:00, Chiquinquirá con café incluido, Ubaté y sus almojábanas, y regreso a Bogotá", en: "Pick-up at 10:00, Chiquinquirá with coffee included, Ubaté and its cheese breads, and return to Bogotá" }
      ],
      tip: { es: "El hotel no está en el precio. Te ayudamos a elegirlo y reservarlo según tu presupuesto.", en: "The hotel is not in the price. We help you choose and book it to suit your budget." },
      includes: { es: ["Transporte privado los dos días en Van Mercedes Vito o similar", "Café en Chiquinquirá", "Recogida y regreso al hotel en Bogotá"], en: ["Private transport on both days in a Mercedes Vito van or similar", "Coffee in Chiquinquirá", "Pick-up and drop-off at your Bogotá hotel"] },
      excludes: { es: ["Hotel en Villa de Leyva", "Almuerzos y cenas", "Entradas"], en: ["Hotel in Villa de Leyva", "Lunches and dinners", "Entry tickets"] }
    },
    {
      id: "andres-chia", city: "bogota", img: "andres", alt: "Fachada de Andrés Carne de Res en Chía",
      name: { es: "Noche en Andrés Carne de Res, Chía", en: "Evening at Andrés Carne de Res, Chía" },
      short: { es: "Te llevamos a la rumba más famosa de Colombia y te devolvemos a tu hotel.", en: "We take you to Colombia's most famous night out and back to your hotel." },
      about: { es: "Comida, música y fiesta en un restaurante que hay que ver para creer. Tú disfrutas; el conductor te espera y te lleva de vuelta.", en: "Food, music and dancing in a restaurant you have to see to believe. You enjoy the night; the driver waits and takes you back." },
      hours: 6, noHours: true, type: "night",
      modes: [{ key: "transporte", label: { es: "Solo transporte, ida y regreso", en: "Return transport only" }, prices: [110, 60, 50, 40] }],
      highlights: { es: ["Recogida en tu hotel a las 6:00 p. m.", "Conductor disponible para el regreso", "Cocina colombiana, música y baile", "Van privada para tu grupo"], en: ["Hotel pick-up at 6:00 p.m.", "Driver available for the return", "Colombian food, music and dancing", "Private van for your group"] },
      steps: [
        { t: "18:00", es: "Recogida en tu hotel y salida hacia Chía", en: "Hotel pick-up and drive to Chía" },
        { es: "Noche libre en Andrés Carne de Res (consumo no incluido)", en: "Free evening at Andrés Carne de Res (food and drinks not included)" },
        { es: "Avísale al conductor 30 minutos antes de salir. El restaurante suele cerrar entre las 12 y la 1 a. m.", en: "Tell the driver 30 minutes before you want to leave. The restaurant usually closes between midnight and 1 a.m." }
      ],
      includes: { es: ["Transporte privado ida y regreso en Van Mercedes Vito o similar"], en: ["Private return transport in a Mercedes Vito van or similar"] },
      excludes: { es: ["Entrada, comida y bebidas en el restaurante"], en: ["Cover charge, food and drinks at the restaurant"] }
    },
    {
      id: "compras", city: "bogota", img: "compras", alt: "Personas con bolsas de compras",
      name: { es: "Tour de compras en Bogotá", en: "Bogotá Shopping Tour" },
      short: { es: "Cuero, ropa y calzado en los mejores centros comerciales u outlets.", en: "Leather, clothing and shoes at the best malls or outlets." },
      about: { es: "Cuéntanos qué buscas y armamos la ruta: El Retiro, Andino, Atlantis, Unicentro o los outlets de la ciudad.", en: "Tell us what you're after and we plan the route: El Retiro, Andino, Atlantis, Unicentro or the city's outlets." },
      hours: 4, type: "half",
      modes: [{ key: "privado", label: { es: "Van privada", en: "Private van" }, prices: [50, 30, 25, 20] }],
      highlights: { es: ["El Retiro, Andino y Atlantis", "Unicentro o zona de outlets", "Cuero, ropa y calzado colombiano", "Ruta a tu medida"], en: ["El Retiro, Andino and Atlantis", "Unicentro or the outlet district", "Colombian leather, clothing and shoes", "A route made to measure"] },
      steps: [
        { es: "Recogida en tu hotel", en: "Hotel pick-up" },
        { es: "Recorrido por los centros comerciales u outlets que elijas", en: "Visit the malls or outlets of your choice" },
        { es: "Regreso al hotel con tus compras", en: "Return to your hotel with your shopping" }
      ],
      includes: { es: ["Transporte privado en Van Mercedes Vito o similar", "Recogida y regreso al hotel"], en: ["Private transport in a Mercedes Vito van or similar", "Hotel pick-up and drop-off"] },
      excludes: { es: ["Compras, alimentación y gastos personales"], en: ["Shopping, meals and personal expenses"] }
    },
    {
      id: "gastronomica", city: "bogota", img: "gastronomia", alt: "Mesa con platos para compartir",
      name: { es: "Bogotá gastronómica", en: "Bogotá food experience" },
      short: { es: "Elige el restaurante y nosotros te llevamos y te traemos.", en: "Choose the restaurant; we take you there and back." },
      about: { es: "Bogotá es una de las grandes mesas de Latinoamérica. Te ayudamos a escoger entre cocina de autor, parrilla, cocina peruana, italiana o colombiana.", en: "Bogotá is one of Latin America's great food cities. We help you choose between signature cuisine, grills, Peruvian, Italian or Colombian cooking." },
      hours: 4, noHours: true, type: "night", quote: true, fromCop: 180000,
      modes: [],
      highlights: { es: ["Andrés D.C. y Doña Elvira", "El Cielo y Harry Sasson", "Osaka, Cuzco y Cacio & Pepe", "69 Gauchos y Santafé Restaurante"], en: ["Andrés D.C. and Doña Elvira", "El Cielo and Harry Sasson", "Osaka, Cuzco and Cacio & Pepe", "69 Gauchos and Santafé Restaurante"] },
      steps: [],
      includes: { es: ["Traslado privado hotel – restaurante – hotel"], en: ["Private transfer hotel – restaurant – hotel"] },
      excludes: { es: ["Consumo en el restaurante", "Reserva sujeta a disponibilidad del restaurante"], en: ["Food and drinks", "Booking subject to restaurant availability"] }
    }
  ],

  /* ---------------- PROGRAMAS POR EL MUNDO Y COLOMBIA ----------------
     price: USD por persona (null = "a cotizar").
     departures: lista de [salida, regreso]; la página muestra la próxima.
     itinerary: [título, texto {es,en}, etiqueta opcional]. */
  plans: [
    {
      id: "turquia-clasica", type: "grupal", region: "europa", img: "capadocia", gallery: ["capadocia", "santa-sofia"], alt: "Globos sobre los valles de Capadocia",
      name: { es: "Turquía Clásica", en: "Classic Turkey" },
      days: 10, nights: 9, departures: [["2027-08-28", "2027-09-06"]], price: 1900,
      prices: [{ label: { es: "Hoteles 4★", en: "4★ hotels" }, usd: 1900 }, { label: { es: "Hoteles 5★", en: "5★ hotels" }, usd: 2050 }],
      priceNote: { es: "en acomodación doble o triple", en: "double or triple room" },
      countries: { es: ["Turquía"], en: ["Turkey"] }, cities: ["Estambul", "Ankara", "Capadocia", "Konya", "Pamukkale", "Éfeso", "Esmirna", "Troya", "Çanakkale", "Bursa"],
      meals: { es: "Desayunos, 6 almuerzos y 5 cenas", en: "Breakfasts, 6 lunches and 5 dinners" }, guide: { es: "En español", en: "Spanish-speaking" },
      highlights: { es: ["Dos días privados en Estambul: Topkapi, Santa Sofía y la Mezquita Azul", "Paseo en barco por el Bósforo", "Capadocia: Göreme, Uçhisar y Paşabağ", "Travertinos de Pamukkale y Hierápolis", "Casa de la Virgen María, en Éfeso", "Pérgamo, Troya y Bursa"], en: ["Two private days in Istanbul: Topkapi, Hagia Sophia and the Blue Mosque", "Boat trip on the Bosphorus", "Cappadocia: Göreme, Uçhisar and Paşabağ", "Pamukkale travertines and Hierapolis", "House of the Virgin Mary, Ephesus", "Pergamon, Troy and Bursa"] },
      itinerary: [
        ["Estambul", { es: "Llegada a Estambul y traslado al hotel.", en: "Arrival in Istanbul and transfer to your hotel." }],
        ["Estambul", { es: "Día privado: Cisterna de Yerebatan, Bazar de las Especias, paseo en barco regular por el Bósforo y barrios de Pera y Gálata.", en: "Private day: Basilica Cistern, Spice Bazaar, shared boat trip on the Bosphorus and the Pera and Galata districts." }],
        ["Estambul", { es: "Día privado: Palacio de Topkapi, Santa Sofía, Mezquita Azul y Gran Bazar.", en: "Private day: Topkapi Palace, Hagia Sophia, Blue Mosque and Grand Bazaar." }],
        ["Ankara – Capadocia", { es: "En Ankara, Museo de las Civilizaciones de Anatolia y Mausoleo de Atatürk. Continuación a Capadocia.", en: "In Ankara, Museum of Anatolian Civilisations and Atatürk's Mausoleum. On to Cappadocia." }],
        ["Capadocia", { es: "Ciudad subterránea de Özkonak, Uçhisar, museo al aire libre de Göreme, Paşabağ y Avanos. Paseo en globo opcional.", en: "Özkonak underground city, Uçhisar, Göreme open-air museum, Paşabağ and Avanos. Optional balloon flight." }],
        ["Konya – Pamukkale", { es: "Caravasar de Sultanhan, visita de Konya y llegada a Pamukkale.", en: "Sultanhan caravanserai, visit to Konya and arrival in Pamukkale." }],
        ["Pamukkale – Éfeso – Esmirna", { es: "Hierápolis, la Necrópolis y los travertinos. Por la tarde, Éfeso y la Casa de la Virgen María. Noche en Esmirna.", en: "Hierapolis, the Necropolis and the travertines. In the afternoon, Ephesus and the House of the Virgin Mary. Night in Izmir." }],
        ["Pérgamo – Troya – Çanakkale", { es: "Pérgamo y el Asclepeion, y las ruinas de Troya. Noche en Çanakkale.", en: "Pergamon and the Asclepeion, then the ruins of Troy. Night in Çanakkale." }],
        ["Bursa – Estambul", { es: "Gran Mezquita, Mezquita Verde, Mausoleo Verde y bazar de la seda. Regreso a Estambul.", en: "Great Mosque, Green Mosque, Green Mausoleum and silk bazaar. Return to Istanbul." }],
        ["Estambul", { es: "Traslado al aeropuerto y fin de los servicios.", en: "Transfer to the airport and end of services." }]
      ],
      hotels: ["Estambul: Occidental Taksim (4★) · Barceló Istanbul (5★)", "Capadocia: Perissia (4★) · Perissia Suite (5★)", "Pamukkale: Colossae (4★ y 5★)", "Esmirna: Kaya Prestige (4★) · Mövenpick (5★)", "Çanakkale: MD Barbaros (4★) · Kolin (5★)"],
      includes: { es: ["Hoteles con desayuno diario", "6 almuerzos y 5 cenas", "Guía en español", "Entradas a los museos del programa", "Vehículos con aire acondicionado", "Traslados aeropuerto – hotel – aeropuerto"], en: ["Hotels with daily breakfast", "6 lunches and 5 dinners", "Spanish-speaking guide", "Museum entries listed in the program", "Air-conditioned vehicles", "Airport – hotel – airport transfers"] },
      excludes: { es: ["Tiquetes aéreos internacionales", "Vuelo interno Estambul – Ankara", "Bebidas", "Paseo en globo", "Gastos personales y propinas"], en: ["International flights", "Domestic flight Istanbul – Ankara", "Drinks", "Balloon flight", "Personal expenses and tips"] },
      docs: { es: ["Pasaporte con vigencia mínima de 6 meses"], en: ["Passport valid for at least 6 months"] }
    },
    {
      id: "japon-clasico", type: "grupal", region: "asia", img: "kioto", gallery: ["kioto", "miyajima"], alt: "Pabellón Dorado de Kioto",
      name: { es: "Japón Clásico", en: "Classic Japan" },
      days: 13, nights: 12, departures: [["2027-10-22", "2027-11-03"]], price: 6350,
      prices: [{ label: { es: "Habitación doble", en: "Double room" }, usd: 6890 }, { label: { es: "Habitación triple", en: "Triple room" }, usd: 6350 }],
      priceNote: { es: "en acomodación triple", en: "triple room" },
      countries: { es: ["Japón"], en: ["Japan"] }, cities: ["Osaka", "Nara", "Kioto", "Nagoya", "Takayama", "Shirakawago", "Hakone", "Tokio", "Nikko"],
      meals: { es: "Desayunos, 5 almuerzos y 2 cenas", en: "Breakfasts, 5 lunches and 2 dinners" }, guide: { es: "En español", en: "Spanish-speaking" },
      highlights: { es: ["Castillo de Osaka y ciervos de Nara", "Fushimi Inari y el Pabellón Dorado de Kioto", "Tren bala a Nagoya", "Aldeas de Takayama y Shirakawago", "Lago Ashi y teleférico en Hakone", "Tokio y los santuarios de Nikko"], en: ["Osaka Castle and the deer of Nara", "Fushimi Inari and Kyoto's Golden Pavilion", "Bullet train to Nagoya", "The villages of Takayama and Shirakawago", "Lake Ashi and cable car in Hakone", "Tokyo and the shrines of Nikko"] },
      itinerary: [
        ["Osaka", { es: "Llegada, recepción con asistente en español y traslado al hotel.", en: "Arrival, welcome by a Spanish-speaking assistant and transfer to your hotel." }],
        ["Osaka", { es: "Día libre.", en: "Free day." }],
        ["Osaka – Nara – Kioto", { es: "Castillo de Osaka, templo Todaiji y parque de los ciervos en Nara, y santuario Fushimi Inari. Almuerzo incluido.", en: "Osaka Castle, Todaiji temple and the deer park in Nara, and Fushimi Inari shrine. Lunch included." }],
        ["Kioto", { es: "Castillo de Nijo, Pabellón Dorado (Kinkakuji) y santuario Heian. Almuerzo incluido.", en: "Nijo Castle, Golden Pavilion (Kinkakuji) and Heian shrine. Lunch included." }],
        ["Kioto", { es: "Día libre. Excursión opcional a Hiroshima y Miyajima.", en: "Free day. Optional trip to Hiroshima and Miyajima." }],
        ["Nagoya – Magome – Tsumago – Takayama", { es: "Tren bala Nozomi a Nagoya, pueblos de posta de Magome y Tsumago, y noche en Takayama. Cena incluida.", en: "Nozomi bullet train to Nagoya, the post towns of Magome and Tsumago, and night in Takayama. Dinner included." }],
        ["Shirakawago – Nagoya – Hakone", { es: "Aldea de Shirakawago y viaje a Hakone. Almuerzo y cena incluidos.", en: "Shirakawago village and journey to Hakone. Lunch and dinner included." }],
        ["Hakone – Tokio", { es: "Paseo por el lago Ashi, teleférico y llegada a Tokio con visita a la Torre de Tokio. Almuerzo incluido.", en: "Lake Ashi, cable car and arrival in Tokyo with a visit to Tokyo Tower. Lunch included." }],
        ["Tokio", { es: "Asakusa y la calle Nakamise, santuario Meiji y Ginza. Almuerzo incluido.", en: "Asakusa and Nakamise street, Meiji shrine and Ginza. Lunch included." }],
        ["Nikko", { es: "Puente Shinkyo, santuario Toshogu, cascada Kegon y lago Chuzenji.", en: "Shinkyo bridge, Toshogu shrine, Kegon waterfall and Lake Chuzenji." }],
        ["Tokio", { es: "Día libre.", en: "Free day." }],
        ["Tokio", { es: "Día libre.", en: "Free day." }],
        ["Tokio", { es: "Traslado al aeropuerto y fin de los servicios.", en: "Transfer to the airport and end of services." }]
      ],
      hotels: ["Osaka: Shinmachi", "Kioto: Miyako Kyoto Hachijo", "Takayama: Takayama Green", "Hakone: Yumoto Fujiya", "Tokio: Tokyo Dome"],
      includes: { es: ["12 noches de hotel con desayuno diario", "5 almuerzos y 2 cenas", "Traslados con asistente en español", "Guía en español en las visitas", "Traslado de una maleta de hasta 23 kg por persona", "Tarjeta de asistencia médica hasta los 70 años"], en: ["12 hotel nights with daily breakfast", "5 lunches and 2 dinners", "Transfers with a Spanish-speaking assistant", "Spanish-speaking guide on tours", "Transfer of one suitcase of up to 23 kg per person", "Travel medical card up to age 70"] },
      excludes: { es: ["Tiquetes aéreos", "Propinas", "Resort fee", "Visa de Japón"], en: ["Flights", "Tips", "Resort fee", "Japan visa"] },
      notes: { es: ["Lleva equipaje de mano para las noches de Takayama y Hakone: la maleta viaja aparte.", "El registro en los hoteles es a partir de las 15:00.", "Con menos de 10 pasajeros, las visitas se hacen en transporte público."], en: ["Pack hand luggage for Takayama and Hakone: your suitcase travels separately.", "Hotel check-in is from 3 p.m.", "With fewer than 10 travellers, tours use public transport."] },
      docs: { es: ["Pasaporte con vigencia mínima de 6 meses", "Visa de Japón"], en: ["Passport valid for at least 6 months", "Japan visa"] }
    },
    {
      id: "tailandia-japon", type: "grupal", region: "asia", img: "chiang-rai", gallery: ["chiang-rai", "miyajima"], alt: "Templo Blanco de Chiang Rai",
      name: { es: "Tailandia y Japón", en: "Thailand & Japan" },
      days: 14, nights: 13, departures: [["2027-04-22", "2027-05-05"]], price: 3995,
      prices: [{ label: { es: "Habitación doble", en: "Double room" }, usd: 3995 }],
      priceNote: { es: "en acomodación doble, más 2 % de gastos bancarios", en: "double room, plus 2% bank charges" },
      countries: { es: ["Tailandia", "Japón"], en: ["Thailand", "Japan"] }, cities: ["Bangkok", "Ayutthaya", "Sukhothai", "Chiang Rai", "Chiang Mai", "Tokio", "Kawaguchiko", "Kioto", "Nara", "Osaka"],
      mapGroups: [["Bangkok", "Ayutthaya", "Sukhothai", "Chiang Rai", "Chiang Mai"], ["Tokio", "Kawaguchiko", "Kioto", "Nara", "Osaka"]],
      meals: { es: "Desayunos y comidas según itinerario", en: "Breakfasts and meals as per itinerary" }, guide: { es: "En español", en: "Spanish-speaking" },
      highlights: { es: ["Gran Palacio y templos de Bangkok", "Templo Blanco y Templo Azul de Chiang Rai", "Santuario de elefantes en Chiang Mai", "Noche en un ryokan frente al Monte Fuji", "Bosque de bambú de Arashiyama y barrio de Gion", "Nara y Osaka"], en: ["Grand Palace and temples of Bangkok", "White Temple and Blue Temple in Chiang Rai", "Elephant sanctuary in Chiang Mai", "Night in a ryokan by Mount Fuji", "Arashiyama bamboo grove and Gion district", "Nara and Osaka"] },
      itinerary: [
        ["Bangkok", { es: "Llegada y traslado al hotel.", en: "Arrival and transfer to your hotel." }],
        ["Bangkok", { es: "Templos Wat Traimit y Wat Pho, Gran Palacio y Buda Esmeralda.", en: "Wat Traimit and Wat Pho temples, Grand Palace and Emerald Buddha." }],
        ["Ayutthaya – Lopburi – Sukhothai", { es: "Ruinas de Ayutthaya y Lopburi, y llegada a Sukhothai. Almuerzo y cena incluidos.", en: "Ruins of Ayutthaya and Lopburi, and arrival in Sukhothai. Lunch and dinner included." }],
        ["Sukhothai – Chiang Rai", { es: "Parque histórico en bicicleta, Wat Sri Chum y lago Payao. Almuerzo y cena incluidos.", en: "Historical park by bike, Wat Sri Chum and Lake Phayao. Lunch and dinner included." }],
        ["Chiang Rai", { es: "Mae Chan, aldea Karen, paseo en barca por el Mekong y Casa del Opio. Almuerzo y cena incluidos.", en: "Mae Chan, Karen village, boat trip on the Mekong and Opium House. Lunch and dinner included." }],
        ["Chiang Rai – Chiang Mai", { es: "Río Kok, Templo Azul, Templo Blanco y Doi Suthep. Almuerzo y cena incluidos.", en: "Kok River, Blue Temple, White Temple and Doi Suthep. Lunch and dinner included." }],
        ["Chiang Mai", { es: "Talleres artesanales, orquídeas, santuario de elefantes y cena Khantoke. Almuerzo incluido.", en: "Craft workshops, orchids, elephant sanctuary and Khantoke dinner. Lunch included." }],
        ["Chiang Mai – Tokio", { es: "Vuelo a Tokio (no incluido) y traslado al hotel.", en: "Flight to Tokyo (not included) and transfer to your hotel." }],
        ["Tokio", { es: "Templo Zojoji, Shibuya, santuario Meiji, Omotesando, puente Nijubashi, Akihabara, Skytree y Asakusa. Cena en Shinjuku.", en: "Zojoji temple, Shibuya, Meiji shrine, Omotesando, Nijubashi bridge, Akihabara, Skytree and Asakusa. Dinner in Shinjuku." }],
        ["Kawaguchiko – Monte Fuji", { es: "Mirador de Arakurayama Sengen, paseo en barco por el lago Kawaguchi y quinta estación del Fuji. Cena y noche en ryokan.", en: "Arakurayama Sengen viewpoint, boat trip on Lake Kawaguchi and Fuji's fifth station. Dinner and night in a ryokan." }],
        ["Monte Fuji – Kioto", { es: "Aldea Iyashi no Sato, cascada Shiraito, Museo Toyota y llegada a Kioto.", en: "Iyashi no Sato village, Shiraito falls, Toyota Museum and arrival in Kyoto." }],
        ["Kioto", { es: "Arashiyama, templo Tenryuji, bosque de bambú, Fushimi Inari, Palacio Imperial, Pabellón Dorado y Gion.", en: "Arashiyama, Tenryuji temple, bamboo grove, Fushimi Inari, Imperial Palace, Golden Pavilion and Gion." }],
        ["Nara – Osaka", { es: "Templos Todaiji y Horyuji, y Dotonbori en Osaka. Almuerzo incluido.", en: "Todaiji and Horyuji temples, and Dotonbori in Osaka. Lunch included." }],
        ["Osaka", { es: "Traslado al aeropuerto y fin de los servicios.", en: "Transfer to the airport and end of services." }]
      ],
      hotels: ["Bangkok: SO Bangkok", "Sukhothai: Sriwilai Sukhothai", "Chiang Rai: Le Méridien", "Chiang Mai: Shangri-La"],
      includes: { es: ["13 noches de alojamiento con desayuno", "Comidas mencionadas en el itinerario", "Guía en español", "Transporte y visitas del programa", "Traslados de llegada y salida"], en: ["13 nights' accommodation with breakfast", "Meals listed in the itinerary", "Spanish-speaking guide", "Transport and tours in the program", "Arrival and departure transfers"] },
      excludes: { es: ["Tiquetes aéreos, incluido Chiang Mai – Tokio", "Bebidas", "Propinas", "Visa de Japón", "2 % de gastos bancarios"], en: ["Flights, including Chiang Mai – Tokyo", "Drinks", "Tips", "Japan visa", "2% bank charges"] },
      balance: { es: "45 días antes de la salida, con copia del pasaporte", en: "45 days before departure, with a passport copy" },
      cancel: { es: "Sin costo con más de 45 días · 30 % entre 45 y 25 días · 50 % entre 24 y 10 días · 100 % desde 9 días antes o si no te presentas", en: "Free more than 45 days before · 30% from 45 to 25 days · 50% from 24 to 10 days · 100% from 9 days before or no-show" },
      docs: { es: ["Pasaporte con vigencia mínima de 6 meses", "Vacuna contra la fiebre amarilla", "Visa de Japón", "Permiso de entrada a Tailandia"], en: ["Passport valid for at least 6 months", "Yellow fever vaccination", "Japan visa", "Thailand entry permit"] }
    },
    {
      id: "puno-uyuni", type: "grupal", region: "america", img: "uyuni", gallery: ["uyuni"], alt: "Salar de Uyuni al amanecer",
      name: { es: "Puno, La Paz y Salar de Uyuni", en: "Puno, La Paz & Uyuni Salt Flats" },
      days: 8, nights: 7, departures: [["2027-04-16", "2027-04-23"]], price: null,
      countries: { es: ["Perú", "Bolivia"], en: ["Peru", "Bolivia"] }, cities: ["Juliaca", "Puno", "Copacabana", "La Paz", "Uyuni"],
      meals: { es: "Desayunos y comidas según itinerario", en: "Breakfasts and meals as per itinerary" },
      highlights: { es: ["Islas flotantes de los Uros y Taquile", "Isla del Sol en catamarán", "La Paz desde el teleférico y Valle de la Luna", "Salar de Uyuni al atardecer"], en: ["Uros floating islands and Taquile", "Isla del Sol by catamaran", "La Paz from the cable car and Moon Valley", "Uyuni salt flats at sunset"] },
      itinerary: [
        ["Juliaca – Puno", { es: "Llegada a Juliaca y traslado a Puno.", en: "Arrival in Juliaca and transfer to Puno." }],
        ["Uros y Taquile", { es: "Navegación por el lago Titicaca a las islas flotantes de los Uros y a Taquile. Almuerzo incluido.", en: "Boat trip on Lake Titicaca to the Uros floating islands and Taquile. Lunch included." }],
        ["Copacabana – Isla del Sol – La Paz", { es: "Copacabana, catamarán a la Isla del Sol, complejo Inti Wata y llegada a La Paz. Almuerzo incluido.", en: "Copacabana, catamaran to Isla del Sol, Inti Wata complex and arrival in La Paz. Lunch included." }],
        ["La Paz", { es: "Plaza Murillo, Mercado de las Brujas, Mercado Rodríguez, teleférico y Valle de la Luna.", en: "Murillo Square, Witches' Market, Rodríguez Market, cable car and Moon Valley." }],
        ["Uyuni", { es: "Cementerio de Trenes, pueblo de Colchani y Salar de Uyuni. Almuerzo tipo picnic.", en: "Train Cemetery, Colchani village and Uyuni salt flats. Picnic lunch." }],
        ["Salar de Uyuni", { es: "Esculturas de sal y atardecer en el salar. Almuerzo tipo picnic.", en: "Salt sculptures and sunset on the flats. Picnic lunch." }],
        ["Uyuni – La Paz", { es: "Traslados al aeropuerto de Uyuni y al hotel en La Paz.", en: "Transfers to Uyuni airport and to your hotel in La Paz." }],
        ["La Paz", { es: "Traslado al aeropuerto y fin de los servicios.", en: "Transfer to the airport and end of services." }]
      ],
      includes: { es: ["7 noches de alojamiento con desayuno", "Comidas mencionadas en el itinerario", "Traslados y visitas del programa"], en: ["7 nights' accommodation with breakfast", "Meals listed in the itinerary", "Transfers and tours in the program"] },
      excludes: { es: ["Tiquetes aéreos, incluido La Paz – Uyuni – La Paz", "Propinas y gastos personales"], en: ["Flights, including La Paz – Uyuni – La Paz", "Tips and personal expenses"] },
      docs: { es: ["Consulta con tu asesor los documentos vigentes para Perú y Bolivia"], en: ["Ask your advisor for current entry requirements for Peru and Bolivia"] }
    },
    {
      id: "balticos", type: "grupal", region: "europa", img: "tallin", gallery: ["tallin", "riga", "trakai"], alt: "Casco antiguo de Tallin nevado al anochecer",
      name: { es: "Países Bálticos: Vilnius, Riga y Tallin", en: "The Baltics: Vilnius, Riga & Tallinn" },
      days: 8, nights: 7, price: null,
      departures: [["2027-05-23", "2027-05-30"], ["2027-06-06", "2027-06-13"], ["2027-06-20", "2027-06-27"], ["2027-07-04", "2027-07-11"], ["2027-07-18", "2027-07-25"], ["2027-08-01", "2027-08-08"], ["2027-08-08", "2027-08-15"], ["2027-08-22", "2027-08-29"], ["2027-09-05", "2027-09-12"], ["2027-09-12", "2027-09-19"], ["2027-12-05", "2027-12-12"]],
      options: [{ es: "Básico: 7 desayunos y 2 almuerzos", en: "Basic: 7 breakfasts and 2 lunches" }, { es: "Todo incluido: suma almuerzos, cenas, Trakai, Jurmala y Rocca al Mare", en: "All inclusive: adds lunches, dinners, Trakai, Jurmala and Rocca al Mare" }],
      countries: { es: ["Lituania", "Letonia", "Estonia"], en: ["Lithuania", "Latvia", "Estonia"] }, cities: ["Vilnius", "Kaunas", "Colina de las Cruces", "Riga", "Sigulda", "Pärnu", "Tallin"],
      meals: { es: "Básico o todo incluido", en: "Basic or all inclusive" }, guide: { es: "En español, días 2 a 6", en: "Spanish-speaking, days 2 to 6" },
      highlights: { es: ["Tres capitales con casco antiguo Patrimonio de la Humanidad", "Colina de las Cruces", "Barrio Art Nouveau y Mercado Central de Riga", "Castillo de Turaida y valle del Gauja", "Colina de Toompea y catedral Alexander Nevsky", "Salidas de mayo a septiembre y una en diciembre"], en: ["Three capitals with World Heritage old towns", "Hill of Crosses", "Riga's Art Nouveau district and Central Market", "Turaida Castle and the Gauja valley", "Toompea Hill and Alexander Nevsky Cathedral", "Departures from May to September, plus one in December"] },
      itinerary: [
        ["Vilnius", { es: "Llegada y traslado al hotel.", en: "Arrival and transfer to your hotel." }],
        ["Vilnius", { es: "Visita del casco antiguo: iglesias de Santa Ana y de San Pedro y San Pablo, patios de la Universidad, torre de Gediminas y Puerta de la Aurora. Por la tarde, castillo de Trakai con paseo en barco (opcional en el plan básico, incluido en todo incluido).", en: "Old town tour: churches of St Anne and of Sts Peter and Paul, University courtyards, Gediminas tower and Gate of Dawn. In the afternoon, Trakai Castle with a boat trip (optional in Basic, included in All inclusive)." }],
        ["Kaunas – Colina de las Cruces – Riga", { es: "Casco antiguo de Kaunas, almuerzo y visita a la Colina de las Cruces. Llegada a Riga.", en: "Kaunas old town, lunch and visit to the Hill of Crosses. Arrival in Riga." }],
        ["Riga", { es: "Mercado Central, catedral del Domo, casco antiguo y barrio Art Nouveau. Por la tarde, Jurmala y paseo en barco por el Daugava (opcional en el plan básico, incluido en todo incluido).", en: "Central Market, Dome Cathedral, old town and Art Nouveau district. In the afternoon, Jurmala and a boat trip on the Daugava (optional in Basic, included in All inclusive)." }],
        ["Sigulda – Pärnu – Tallin", { es: "Valle del Gauja, castillo de Turaida y cueva de Gutmanis. Almuerzo en Sigulda, parada en Pärnu y llegada a Tallin.", en: "Gauja valley, Turaida Castle and Gutmanis cave. Lunch in Sigulda, stop in Pärnu and arrival in Tallinn." }],
        ["Tallin", { es: "Plaza del Ayuntamiento, colina de Toompea y catedral Alexander Nevsky. Por la tarde, museo al aire libre Rocca al Mare (opcional en el plan básico, incluido en todo incluido).", en: "Town Hall Square, Toompea Hill and Alexander Nevsky Cathedral. In the afternoon, Rocca al Mare open-air museum (optional in Basic, included in All inclusive)." }],
        ["Tallin", { es: "Día libre. Excursión opcional a Helsinki en ferry, de 6:15 a 23:00.", en: "Free day. Optional ferry trip to Helsinki, 6:15 to 23:00." }],
        ["Tallin", { es: "Traslado al aeropuerto y fin de los servicios.", en: "Transfer to the airport and end of services." }]
      ],
      includes: { es: ["7 noches de alojamiento con impuesto de ciudad", "7 desayunos y 2 almuerzos", "Transporte climatizado", "Guía en español del día 2 al 6", "Entradas mencionadas en el programa", "Traslados de llegada y salida"], en: ["7 nights' accommodation including city tax", "7 breakfasts and 2 lunches", "Air-conditioned transport", "Spanish-speaking guide from day 2 to day 6", "Entries listed in the program", "Arrival and departure transfers"] },
      excludes: { es: ["Tiquetes aéreos", "Excursiones opcionales en el plan básico", "Propinas y maleteros"], en: ["Flights", "Optional excursions in the Basic plan", "Tips and porters"] },
      notes: { es: ["Mínimo 2 pasajeros para cotizar.", "Una maleta de hasta 23 kg y un bolso de mano por persona.", "Los paseos en barco dependen del clima y no operan en diciembre."], en: ["Minimum 2 travellers.", "One suitcase of up to 23 kg and one hand bag per person.", "Boat trips depend on the weather and do not run in December."] },
      docs: { es: ["Pasaporte con vigencia mínima de 6 meses", "Consulta con tu asesor los requisitos de ingreso al espacio Schengen"], en: ["Passport valid for at least 6 months", "Ask your advisor about Schengen entry requirements"] }
    },
    {
      id: "balticos-helsinki", type: "grupal", region: "europa", img: "riga", gallery: ["riga", "tallin", "trakai"], alt: "Casco antiguo de Riga y río Daugava",
      name: { es: "Países Bálticos y Helsinki", en: "The Baltics & Helsinki" },
      days: 10, nights: 9, price: null,
      departures: [["2027-05-23", "2027-06-01"], ["2027-06-06", "2027-06-15"], ["2027-06-20", "2027-06-29"], ["2027-07-04", "2027-07-13"], ["2027-07-18", "2027-07-27"], ["2027-08-01", "2027-08-10"], ["2027-08-08", "2027-08-17"], ["2027-08-22", "2027-08-31"], ["2027-09-05", "2027-09-14"], ["2027-09-12", "2027-09-21"], ["2027-12-05", "2027-12-14"]],
      countries: { es: ["Lituania", "Letonia", "Estonia", "Finlandia"], en: ["Lithuania", "Latvia", "Estonia", "Finland"] }, cities: ["Vilnius", "Kaunas", "Colina de las Cruces", "Riga", "Sigulda", "Pärnu", "Tallin", "Helsinki"],
      meals: { es: "Desayunos y 2 almuerzos", en: "Breakfasts and 2 lunches" }, guide: { es: "En español, días 2 a 6", en: "Spanish-speaking, days 2 to 6" },
      highlights: { es: ["Vilnius, Riga y Tallin a fondo", "Ferry de Tallin a Helsinki", "Helsinki Card de 24 horas", "Iglesia de Temppeliaukio, excavada en la roca"], en: ["Vilnius, Riga and Tallinn in depth", "Ferry from Tallinn to Helsinki", "24-hour Helsinki Card", "Temppeliaukio, the church carved into rock"] },
      itinerary: [
        ["Vilnius", { es: "Llegada y traslado al hotel.", en: "Arrival and transfer to your hotel." }],
        ["Vilnius", { es: "Visita del casco antiguo, la Universidad, la torre de Gediminas y la Puerta de la Aurora. Excursión opcional a Trakai.", en: "Old town, University, Gediminas tower and Gate of Dawn. Optional trip to Trakai." }],
        ["Kaunas – Colina de las Cruces – Riga", { es: "Casco antiguo de Kaunas, almuerzo, Colina de las Cruces y llegada a Riga.", en: "Kaunas old town, lunch, Hill of Crosses and arrival in Riga." }],
        ["Riga", { es: "Mercado Central, catedral del Domo y barrio Art Nouveau. Excursión opcional a Jurmala.", en: "Central Market, Dome Cathedral and Art Nouveau district. Optional trip to Jurmala." }],
        ["Sigulda – Pärnu – Tallin", { es: "Castillo de Turaida, cueva de Gutmanis, almuerzo en Sigulda y parada en Pärnu.", en: "Turaida Castle, Gutmanis cave, lunch in Sigulda and stop in Pärnu." }],
        ["Tallin", { es: "Casco medieval, colina de Toompea y catedral Alexander Nevsky. Rocca al Mare opcional.", en: "Medieval old town, Toompea Hill and Alexander Nevsky Cathedral. Optional Rocca al Mare." }],
        ["Tallin", { es: "Día libre.", en: "Free day." }],
        ["Tallin – Helsinki", { es: "Ferry a Helsinki, traslado al hotel y tiempo libre en la Plaza del Mercado y el bulevar Esplanadi.", en: "Ferry to Helsinki, hotel transfer and free time around Market Square and Esplanadi boulevard." }],
        ["Helsinki", { es: "Helsinki Card de 24 horas y recorrido en bus con audioguía: Catedral Luterana, Temppeliaukio y monumento a Sibelius.", en: "24-hour Helsinki Card and bus tour with audio guide: Lutheran Cathedral, Temppeliaukio and Sibelius monument." }],
        ["Helsinki", { es: "Tiempo libre, traslado al aeropuerto y fin de los servicios.", en: "Free time, transfer to the airport and end of services." }]
      ],
      includes: { es: ["9 noches de alojamiento con desayuno", "2 almuerzos", "Transporte y guía en español del día 2 al 6", "Ferry Tallin – Helsinki", "Helsinki Card de 24 horas"], en: ["9 nights' accommodation with breakfast", "2 lunches", "Transport and Spanish-speaking guide from day 2 to day 6", "Tallinn – Helsinki ferry", "24-hour Helsinki Card"] },
      excludes: { es: ["Tiquetes aéreos", "Excursiones opcionales", "Propinas y maleteros"], en: ["Flights", "Optional excursions", "Tips and porters"] },
      notes: { es: ["Mínimo 2 pasajeros para cotizar.", "Puedes sumar un crucero nocturno Helsinki – Estocolmo. No disponible del 1 al 5 de junio de 2027."], en: ["Minimum 2 travellers.", "You can add an overnight Helsinki – Stockholm cruise. Not available from 1 to 5 June 2027."] },
      docs: { es: ["Pasaporte con vigencia mínima de 6 meses", "Consulta con tu asesor los requisitos de ingreso al espacio Schengen"], en: ["Passport valid for at least 6 months", "Ask your advisor about Schengen entry requirements"] }
    },
    {
      id: "via-baltica", type: "grupal", region: "europa", img: "trakai", gallery: ["trakai", "riga", "tallin"], alt: "Castillo de Trakai en su isla, Lituania",
      name: { es: "Vía Báltica: Polonia y Países Bálticos", en: "Via Baltica: Poland & the Baltics" },
      days: 16, nights: 15, price: null, departures: [["2027-07-31", null], ["2027-08-14", "2027-08-29"], ["2027-09-04", "2027-09-19"]],
      countries: { es: ["Polonia", "Lituania", "Letonia", "Estonia"], en: ["Poland", "Lithuania", "Latvia", "Estonia"] }, cities: ["Varsovia", "Kazimierz Dolny", "Zamość", "Cracovia", "Częstochowa", "Ryn", "Vilnius", "Kaunas", "Riga", "Sigulda", "Tallin"],
      meals: { es: "Desayunos y 3 almuerzos", en: "Breakfasts and 3 lunches" }, guide: { es: "En español", en: "Spanish-speaking" },
      highlights: { es: ["Varsovia y Cracovia", "Zamość, la Padua del Norte", "Auschwitz-Birkenau y Jasna Góra", "Lagos de Masuria y la Guarida del Lobo", "Vilnius, Riga y Tallin", "Colina de las Cruces"], en: ["Warsaw and Kraków", "Zamość, the Padua of the North", "Auschwitz-Birkenau and Jasna Góra", "Masurian lakes and the Wolf's Lair", "Vilnius, Riga and Tallinn", "Hill of Crosses"] },
      itinerary: [
        ["Varsovia", { es: "Llegada y traslado al hotel.", en: "Arrival and transfer to your hotel." }],
        ["Varsovia", { es: "Parque Lazienki, antiguo gueto y Ciudad Vieja. Concierto de Chopin opcional.", en: "Lazienki Park, the former ghetto and the Old Town. Optional Chopin concert." }],
        ["Kazimierz Dolny – Zamość", { es: "La ciudad de los artistas, a orillas del Vístula, y la ciudad renacentista de Zamość.", en: "The artists' town on the Vistula, and the Renaissance city of Zamość." }],
        ["Zalipie – Cracovia", { es: "El pueblo de las casas pintadas, con almuerzo casero, y llegada a Cracovia.", en: "The village of painted houses, with a home-cooked lunch, and arrival in Kraków." }],
        ["Cracovia", { es: "Colina de Wawel, Plaza del Mercado y Lonja de los Paños. Mina de sal de Wieliczka opcional.", en: "Wawel Hill, Market Square and Cloth Hall. Optional Wieliczka Salt Mine." }],
        ["Auschwitz – Częstochowa – Varsovia", { es: "Memorial de Auschwitz-Birkenau y monasterio de Jasna Góra, con la Virgen Negra.", en: "Auschwitz-Birkenau memorial and Jasna Góra monastery, home of the Black Madonna." }],
        ["Varsovia", { es: "Día libre. Palacio de Wilanów opcional.", en: "Free day. Optional Wilanów Palace." }],
        ["Nowogród – Mikołajki – Ryn", { es: "Museo de arquitectura de madera y paseo por la región de los lagos de Masuria.", en: "Museum of wooden architecture and the Masurian lake district." }],
        ["Guarida del Lobo – Vilnius", { es: "Búnkeres de la Guarida del Lobo y viaje a Vilnius.", en: "Bunkers of the Wolf's Lair and journey to Vilnius." }],
        ["Vilnius", { es: "Casco antiguo, Universidad y Puerta de la Aurora. Castillo de Trakai opcional.", en: "Old town, University and Gate of Dawn. Optional Trakai Castle." }],
        ["Kaunas – Colina de las Cruces – Riga", { es: "Casco antiguo de Kaunas, almuerzo y Colina de las Cruces.", en: "Kaunas old town, lunch and Hill of Crosses." }],
        ["Riga", { es: "Mercado Central, catedral del Domo y barrio Art Nouveau. Jurmala opcional.", en: "Central Market, Dome Cathedral and Art Nouveau district. Optional Jurmala." }],
        ["Sigulda – Pärnu – Tallin", { es: "Castillo de Turaida, almuerzo en Sigulda y parada en Pärnu.", en: "Turaida Castle, lunch in Sigulda and stop in Pärnu." }],
        ["Tallin", { es: "Casco medieval, Toompea y catedral Alexander Nevsky. Rocca al Mare opcional.", en: "Medieval old town, Toompea and Alexander Nevsky Cathedral. Optional Rocca al Mare." }],
        ["Tallin", { es: "Día libre. Excursión opcional a Helsinki.", en: "Free day. Optional trip to Helsinki." }],
        ["Tallin", { es: "Traslado al aeropuerto y fin de los servicios.", en: "Transfer to the airport and end of services." }]
      ],
      includes: { es: ["15 noches en hoteles 4★ con desayuno", "Almuerzos mencionados en el programa", "Guías acompañantes en español", "Transporte durante todo el circuito", "Entradas mencionadas en el programa"], en: ["15 nights in 4★ hotels with breakfast", "Lunches listed in the program", "Spanish-speaking tour guides", "Transport throughout the tour", "Entries listed in the program"] },
      excludes: { es: ["Tiquetes aéreos", "Excursiones opcionales", "Propinas y maleteros"], en: ["Flights", "Optional excursions", "Tips and porters"] },
      docs: { es: ["Pasaporte con vigencia mínima de 6 meses", "Consulta con tu asesor los requisitos de ingreso al espacio Schengen"], en: ["Passport valid for at least 6 months", "Ask your advisor about Schengen entry requirements"] }
    },
    {
      id: "excursiones-crucero-baltico", type: "especial", region: "europa", img: "estocolmo", gallery: ["estocolmo", "tallin", "riga"], alt: "Vista aérea de Gamla Stan, Estocolmo",
      name: { es: "Excursiones para cruceros en el Báltico", en: "Baltic cruise shore excursions" },
      excursions: true, price: null, season: "2027", nomap: true,
      countries: { es: ["Estonia", "Finlandia", "Dinamarca", "Noruega", "Suecia", "Letonia", "Lituania"], en: ["Estonia", "Finland", "Denmark", "Norway", "Sweden", "Latvia", "Lithuania"] },
      cities: ["Tallin", "Helsinki", "Copenhague", "Oslo", "Estocolmo", "Riga", "Klaipeda"],
      guide: { es: "En español", en: "Spanish-speaking" },
      highlights: { es: ["Salida y regreso desde el puerto o tu hotel", "Guía en español", "Paradas de 3 a 8 horas, según tu escala", "Una sola reserva para todo tu crucero"], en: ["Departure from and return to the port or your hotel", "Spanish-speaking guide", "Tours of 3 to 8 hours to fit your call", "One booking for your whole cruise"] },
      itinerary: [
        ["Tallin", { es: "Casco medieval y Toompea. En la versión larga, Santa Brígida, Kadriorg y el Valle de las Canciones.", en: "Medieval old town and Toompea. The long version adds St Bridget's, Kadriorg and the Song Festival Grounds." }, "3–8 h"],
        ["Helsinki", { es: "Lo esencial de la capital finlandesa.", en: "The essentials of the Finnish capital." }, "3 h"],
        ["Helsinki y Porvoo", { es: "Helsinki y el pueblo de madera de Porvoo.", en: "Helsinki and the wooden town of Porvoo." }, "6–7 h"],
        ["Copenhague", { es: "Panorámica por la capital danesa.", en: "Highlights of the Danish capital." }, "3 h"],
        ["Oslo", { es: "Parque Vigeland, Holmenkollen y Tjuvholmen.", en: "Vigeland Park, Holmenkollen and Tjuvholmen." }, "3 h"],
        ["Estocolmo", { es: "Gamla Stan y la zona del Museo Vasa.", en: "Gamla Stan and the Vasa Museum area." }, "3 h"],
        ["Riga", { es: "Casco antiguo y barrio Art Nouveau, en versión corta o de día completo.", en: "Old town and Art Nouveau district, short or full-day version." }, "4–8 h"],
        ["Klaipeda y Palanga", { es: "El puerto de Lituania y su balneario más conocido.", en: "Lithuania's port and its best-known seaside resort." }, "6 h"],
        ["Klaipeda, Palanga y Curonia", { es: "Suma el istmo de Curonia, con ferry incluido.", en: "Adds the Curonian Spit, ferry included." }, "8 h"]
      ],
      includes: { es: ["Transporte desde el puerto o el hotel", "Guía en español"], en: ["Transport from the port or hotel", "Spanish-speaking guide"] },
      excludes: { es: ["Crucero", "Alimentación", "Propinas"], en: ["Cruise", "Meals", "Tips"] },
      docs: { es: ["Los que exija tu naviera y cada país de escala"], en: ["Whatever your cruise line and each port of call require"] }
    },
    {
      id: "medellin-eje-cafetero", type: "especial", region: "colombia", img: "cocora", gallery: ["cocora", "medellin", "guatape"], alt: "Palmas de cera en el Valle de Cocora",
      name: { es: "Medellín y Eje Cafetero", en: "Medellín & the Coffee Region" },
      days: 8, nights: 7, price: null,
      countries: { es: ["Colombia"], en: ["Colombia"] }, cities: ["Medellín", "Jericó", "Armenia", "Salento", "Parque del Café", "Quimbaya", "Filandia"],
      meals: { es: "Desayunos", en: "Breakfasts" },
      highlights: { es: ["Medellín, ciudad de la eterna primavera", "Jericó, pueblo patrimonio de Antioquia", "Recolección de café en la Finca Recuca", "Salento y Valle de Cocora", "Termales de Santa Mónica", "Parque del Café y Panaca"], en: ["Medellín, city of eternal spring", "Jericó, one of Antioquia's heritage towns", "Coffee picking at Finca Recuca", "Salento and Cocora Valley", "Santa Mónica hot springs", "Coffee Park and Panaca"] },
      itinerary: [
        ["Medellín", { es: "Recibimiento en el aeropuerto, almuerzo en el camino (no incluido) y traslado al hotel.", en: "Airport welcome, lunch stop on the way (not included) and transfer to your hotel." }],
        ["Medellín", { es: "Día de compras y ciudad con vehículo y conductor.", en: "Shopping and city day with vehicle and driver." }],
        ["Medellín – Jericó – Eje Cafetero", { es: "Parada en Jericó para almorzar y caminar el pueblo. Llegada al hotel cerca de Armenia.", en: "Stop in Jericó for lunch and a walk around town. Arrival at your hotel near Armenia." }],
        ["Finca Recuca", { es: "Una mañana de recolectores: vestirse, recoger café y conocer a la gente de la región.", en: "A morning as coffee pickers: dress the part, harvest coffee and meet the locals." }],
        ["Salento – Cocora – Santa Mónica", { es: "Salento, palmas de cera en el Valle de Cocora y termales al final de la tarde.", en: "Salento, wax palms in the Cocora Valley and hot springs in the late afternoon." }],
        ["Parque del Café", { es: "Montañas rusas, espectáculos y atracciones para todas las edades.", en: "Roller coasters, shows and attractions for all ages." }],
        ["Panaca – Quimbaya", { es: "El parque de los animales del campo y el pueblo de Quimbaya.", en: "The farm-animal park and the town of Quimbaya." }],
        ["Filandia", { es: "Parada en Filandia, uno de los pueblos más bonitos del Quindío, y traslado al aeropuerto.", en: "Stop in Filandia, one of Quindío's prettiest towns, and transfer to the airport." }]
      ],
      includes: { es: ["7 noches de alojamiento con desayuno", "Transporte durante todo el recorrido", "Asistencia en el aeropuerto"], en: ["7 nights' accommodation with breakfast", "Transport throughout the trip", "Airport assistance"] },
      excludes: { es: ["Tiquetes aéreos", "Almuerzos y cenas", "Entradas a parques, salvo que se indiquen en tu cotización"], en: ["Flights", "Lunches and dinners", "Park tickets, unless listed in your quote"] },
      docs: { es: ["Documento de identidad o pasaporte vigente"], en: ["Valid ID or passport"] }
    }
  ],

  /* ---------------- COLOMBIA: ciudades y fotos ---------------- */
  cities: [
    { id: "bogota", name: { es: "Bogotá y alrededores", en: "Bogotá & surroundings" }, img: "bogota-cerros" },
    { id: "eje", name: { es: "Eje Cafetero y Medellín", en: "Coffee Region & Medellín" }, img: "cocora" },
    { id: "caribe", name: { es: "Cartagena y el Caribe", en: "Cartagena & the Caribbean" }, img: "cartagena" },
    { id: "naturaleza", name: { es: "Naturaleza", en: "Nature" }, img: "cano-cristales" }
  ],
  /* Destinos que se diseñan a medida (sin tarifa publicada) */
  destinos: [
    { city: "caribe", img: "cartagena", name: { es: "Cartagena", en: "Cartagena" }, text: { es: "Ciudad amurallada, balcones con flores y mar Caribe.", en: "Walled city, flower-filled balconies and the Caribbean Sea." } },
    { city: "caribe", img: "san-andres", name: { es: "San Andrés", en: "San Andrés" }, text: { es: "Arena blanca y el mar de los siete colores.", en: "White sand and the sea of seven colours." } },
    { city: "caribe", img: "guajira-chinchorros", name: { es: "La Guajira", en: "La Guajira" }, text: { es: "Cabo de la Vela, desierto junto al mar y cultura wayuu.", en: "Cabo de la Vela, desert by the sea and Wayuu culture." } },
    { city: "naturaleza", img: "cano-cristales", name: { es: "Caño Cristales", en: "Caño Cristales" }, text: { es: "El río que se pinta de rojo, en La Macarena.", en: "The river that turns red, in La Macarena." } },
    { city: "naturaleza", img: "tatacoa", name: { es: "Desierto de la Tatacoa", en: "Tatacoa Desert" }, text: { es: "Cárcavas rojas y uno de los cielos más limpios del país.", en: "Red gullies and some of the clearest skies in the country." } },
    { city: "naturaleza", img: "guatape", name: { es: "Guatapé y El Peñol", en: "Guatapé & El Peñol" }, text: { es: "Embalse, zócalos de colores y la gran piedra.", en: "Reservoir, colourful façades and the great rock." } }
  ],

  regions: [
    { id: "europa", es: "Europa y Turquía", en: "Europe & Turkey", img: "capadocia" },
    { id: "asia", es: "Asia", en: "Asia", img: "kioto" },
    { id: "america", es: "Suramérica", en: "South America", img: "uyuni" },
    { id: "colombia", es: "Colombia", en: "Colombia", img: "cartagena", href: "colombia.html" }
  ]
};

/* Fechas: cada programa muestra la próxima salida que aún no ha pasado */
(() => {
  const d = new Date(), today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  MAYA.plans.forEach(p => {
    if (!p.departures) return;
    p.next = p.departures.filter(x => x[0] >= today);
    [p.depart, p.ret] = p.next[0] || [null, null];
  });
})();
