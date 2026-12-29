/* =========================================================
   Viajes Maya — tarifas en pesos colombianos (COP)
   Transporte 2027, hoteles, fincas y experiencias.
   ========================================================= */
window.MAYA_TARIFAS = {
  /* ---------------- TRANSPORTE ---------------- */
  fleet: [
    { id: "duster", lux: false, name: { es: "Camioneta Duster", en: "Duster SUV" } },
    { id: "byd", lux: false, name: { es: "Camioneta eléctrica BYD", en: "BYD electric SUV" } },
    { id: "vito", lux: false, name: { es: "Mini Van Mercedes Vito", en: "Mercedes Vito minivan" } },
    { id: "sprinter", lux: false, name: { es: "Van Sprinter", en: "Sprinter van" } },
    { id: "bus25", lux: false, name: { es: "Buseta de 25 puestos", en: "25-seat minibus" } },
    { id: "bus30", lux: false, name: { es: "Buseta de 30 puestos", en: "30-seat minibus" } },
    { id: "bus45", lux: false, name: { es: "Bus de 45 puestos", en: "45-seat coach" } },
    { id: "e250", lux: true, name: { es: "Mercedes E250", en: "Mercedes E250" } },
    { id: "ix", lux: true, name: { es: "BMW iX eléctrica", en: "BMW iX electric" } },
    { id: "prado", lux: true, name: { es: "Toyota Prado, con o sin blindaje", en: "Toyota Prado, armoured or standard" } },
    { id: "ford", lux: true, name: { es: "Ford Expedition blindada", en: "Armoured Ford Expedition" } },
    { id: "gls", lux: true, name: { es: "Mercedes GLS", en: "Mercedes GLS" } },
    { id: "minivanlux", lux: true, name: { es: "Mini Van Luxury Black", en: "Luxury Black minivan" } },
    { id: "sprinterlux", lux: true, name: { es: "Sprinter Luxury Black", en: "Luxury Black Sprinter" } },
    { id: "bus25lux", lux: true, name: { es: "Buseta de 25 puestos Luxury Black", en: "Luxury Black 25-seat minibus" } }
  ],
  /* Valores en miles de pesos, en el orden de "vehicles" */
  vehicles: [{ es: "Sedán", en: "Sedan" }, { es: "Mini Van", en: "Minivan" }, { es: "Van Sprinter", en: "Sprinter van" }, { es: "Bus 25", en: "25-seat bus" }, { es: "Bus 30", en: "30-seat bus" }, { es: "Bus 40", en: "40-seat bus" }],
  routes: [
    { id: "bogota", name: { es: "Aeropuerto y Bogotá", en: "Airport & Bogotá" }, rows: [
      [{ es: "Aeropuerto → hotel", en: "Airport → hotel" }, [88, 147, 201, 292, 334, 402]],
      [{ es: "Hotel → aeropuerto", en: "Hotel → airport" }, [75, 144, 201, 292, 334, 402]],
      [{ es: "Recepción en el aeropuerto", en: "Airport welcome service" }, [12, 12, 35, 47, 47, 47]],
      [{ es: "Punto a punto en Bogotá", en: "Point to point in Bogotá" }, [70, 135, 199, 292, 334, 402]],
      [{ es: "Hora en Bogotá", en: "Hourly in Bogotá" }, [46, 74, 87, 114, 121, 135]],
      [{ es: "Medio día en Bogotá (6 h)", en: "Half day in Bogotá (6 h)" }, [272, 441, 522, 683, 722, 802]],
      [{ es: "Día completo en Bogotá (10–12 h)", en: "Full day in Bogotá (10–12 h)" }, [454, 735, 869, 1136, 1203, 1337]] ] },
    { id: "nocturno", name: { es: "Nocturno (9:00 p. m. a 5:59 a. m.)", en: "Night (9:00 p.m. to 5:59 a.m.)" }, rows: [
      [{ es: "Aeropuerto → hotel", en: "Airport → hotel" }, [98, 162, 220, 321, 368, 441]],
      [{ es: "Hotel → aeropuerto", en: "Hotel → airport" }, [82, 158, 220, 321, 368, 441]],
      [{ es: "Punto a punto en Bogotá", en: "Point to point in Bogotá" }, [77, 148, 218, 321, 368, 441]],
      [{ es: "Hora en Bogotá", en: "Hourly in Bogotá" }, [51, 81, 95, 126, 133, 148]] ] },
    { id: "sabana", name: { es: "Alrededores de Bogotá", en: "Around Bogotá" }, rows: [
      [{ es: "La Calera", en: "La Calera" }, [170, 323, 477, 704, 806, 967]],
      [{ es: "Chía", en: "Chía" }, [159, 305, 449, 660, 756, 906]],
      [{ es: "Tenjo", en: "Tenjo" }, [233, 447, 657, 965, 1108, 1330]],
      [{ es: "Andrés de Chía, con espera de 4 h", en: "Andrés in Chía, with 4 h wait" }, [287, 483, 697, 966, 1072, 1180]],
      [{ es: "City tour de día completo + Andrés de Chía en la noche", en: "Full-day city tour + evening at Andrés in Chía" }, [679, 982, 1234, 2090, 2268, 2462]],
      [{ es: "Zipaquirá (5 h)", en: "Zipaquirá (5 h)" }, [331, 473, 602, 893, 1019, 1143]],
      [{ es: "Guatavita (6 h)", en: "Guatavita (6 h)" }, [430, 616, 714, 1180, 1286, 1427]],
      [{ es: "Zipaquirá + Guatavita (10 h)", en: "Zipaquirá + Guatavita (10 h)" }, [590, 752, 1001, 1427, 1571, 1750]],
      [{ es: "Subachoque, El Rosal, Tenjo y Tabio", en: "Subachoque, El Rosal, Tenjo and Tabio" }, [483, 664, 803, 1072, 1251, 1427]],
      [{ es: "Fusagasugá", en: "Fusagasugá" }, [532, 675, 901, 1285, 1415, 1575]],
      [{ es: "Villeta, Zipacón, Anolaima y Cachipay", en: "Villeta, Zipacón, Anolaima and Cachipay" }, [625, 803, 893, 1339, 1518, 1695]] ] },
    { id: "rutas", name: { es: "Villa de Leyva y rutas largas", en: "Villa de Leyva & long routes" }, rows: [
      [{ es: "Villa de Leyva, ida y regreso el mismo día", en: "Villa de Leyva, same-day return" }, [876, 1215, 1518, 1786, 2053, 2231]],
      [{ es: "Villa de Leyva, 1 noche", en: "Villa de Leyva, 1 night" }, [1411, 2018, 2338, 2767, 3124, 3747]],
      [{ es: "Villa de Leyva, 2 noches", en: "Villa de Leyva, 2 nights" }, [1948, 2821, 3409, 4015, 4463, 5355]],
      [{ es: "Zipaquirá + Guatavita + Villa de Leyva", en: "Zipaquirá + Guatavita + Villa de Leyva" }, [1001, 1286, 1427, 1964, 2142, 2319]],
      [{ es: "Villa de Leyva (1 n) – Barichara (2 n) – Bucaramanga", en: "Villa de Leyva (1 n) – Barichara (2 n) – Bucaramanga" }, [3497, 3838, 4729, 5532, 6247, 7496]],
      [{ es: "Villa de Leyva (1 n) – Barichara (2 n) – Barrancabermeja", en: "Villa de Leyva (1 n) – Barichara (2 n) – Barrancabermeja" }, [4105, 4819, 5711, 6426, 7317, 8746]],
      [{ es: "Villa de Leyva (2 n) – Barichara (2 n) – Bucaramanga", en: "Villa de Leyva (2 n) – Barichara (2 n) – Bucaramanga" }, [4079, 4803, 5212, 6604, 7317, 9636]],
      [{ es: "Neiva (1 n) – San Agustín (2 n) – Popayán (1 n) – Eje Cafetero", en: "Neiva (1 n) – San Agustín (2 n) – Popayán (1 n) – Coffee Region" }, [5532, 6819, 7513, 9281, 10350, 12314]],
      [{ es: "Neiva (1 n) – Tierradentro (2 n) – San Agustín (2 n) – Popayán (1 n) – Eje Cafetero", en: "Neiva (1 n) – Tierradentro (2 n) – San Agustín (2 n) – Popayán (1 n) – Coffee Region" }, [5890, 7584, 10316, 10102, 11422, 13564]] ] }
  ],

  /* ---------------- HOTELES (COP por noche) ----------------
     rows: [habitación, detalle, temporada baja, temporada alta] */
  hotels: [
    { id: "venecia", img: "hoteles/venecia", gallery: ["hoteles/venecia-mockingbird", "hoteles/venecia-corredor", "hoteles/venecia-coffee-lodge", "hoteles/venecia-lodge-doble", "hoteles/venecia-hostal", "hoteles/venecia-grano"], place: { es: "Manizales, Caldas", en: "Manizales, Caldas" },
      name: "Hacienda Venecia", kind: { es: "Hacienda cafetera", en: "Coffee estate" },
      text: { es: "Una finca con más de 100 años de tradición y más de 200 hectáreas de café, cacao y bosque, a 20 minutos de Manizales. Elige entre la Casa Principal, el Coffee Lodge y el Hostal.", en: "A farm with over 100 years of tradition and more than 200 hectares of coffee, cacao and forest, 20 minutes from Manizales. Choose between the Main House, the Coffee Lodge and the Hostel." },
      cols: [{ es: "Tarifa 2027", en: "2027 rate" }],
      rows: [
        [{ es: "Casa Principal: Mockingbird, Peacock, Motmot o Hummingbird", en: "Main House: Mockingbird, Peacock, Motmot or Hummingbird" }, { es: "2 personas, con desayuno", en: "2 people, breakfast included" }, 966000],
        [{ es: "Casa Principal: Blackburnian", en: "Main House: Blackburnian" }, { es: "2 personas, con desayuno", en: "2 people, breakfast included" }, 861000],
        [{ es: "Casa Principal: Tanager", en: "Main House: Tanager" }, { es: "2 personas, con desayuno", en: "2 people, breakfast included" }, 782000],
        [{ es: "Coffee Lodge, baño en la habitación", en: "Coffee Lodge, en-suite bathroom" }, { es: "2 personas, con desayuno", en: "2 people, breakfast included" }, 567000],
        [{ es: "Coffee Lodge, tercera persona", en: "Coffee Lodge, third person" }, { es: "En cama sencilla", en: "Single bed" }, 168000],
        [{ es: "Coffee Lodge, baño fuera de la habitación", en: "Coffee Lodge, bathroom outside the room" }, { es: "2 personas, con desayuno", en: "2 people, breakfast included" }, 504000],
        [{ es: "Hostal, habitación doble", en: "Hostel, double room" }, { es: "2 personas, baño compartido", en: "2 people, shared bathroom" }, 189000],
        [{ es: "Hostal, bungalow o doble pequeña", en: "Hostel, bungalow or small double" }, { es: "2 personas, baño compartido", en: "2 people, shared bathroom" }, 168000],
        [{ es: "Hostal, cama semidoble en dormitorio", en: "Hostel, semi-double bed in dorm" }, { es: "Por cama", en: "Per bed" }, 105000],
        [{ es: "Hostal, cama sencilla en dormitorio", en: "Hostel, single bed in dorm" }, { es: "Por cama", en: "Per bed" }, 68000]
      ],
      notes: { es: ["Precios sin IVA, que aplica para residentes en Colombia.", "Casa Principal: desde los 10 años. Hostal: desde los 12 años, con sus padres.", "Almuerzo o cena: COP 68.000 en Casa Principal y COP 55.000 en Coffee Lodge. Desayuno en el Hostal: COP 19.000."], en: ["Prices exclude VAT, which applies to residents of Colombia.", "Main House: ages 10 and over. Hostel: ages 12 and over, with their parents.", "Lunch or dinner: COP 68,000 at the Main House and COP 55,000 at the Coffee Lodge. Breakfast at the Hostel: COP 19,000."] } },
    { id: "nido", img: "hoteles/nido-terraza", gallery: ["hoteles/nido-suite-king", "hoteles/nido-suite-queen", "hoteles/nido-pasadia", "hoteles/nido-camping", "hoteles/nido-vista", "hoteles/nido-lago"], place: { es: "La Mesa, Cundinamarca", en: "La Mesa, Cundinamarca" },
      name: "El Nido Andino", kind: { es: "Finca de montaña", en: "Mountain retreat" },
      text: { es: "Suites con tina y balcón, camping equipado y pasadía entre café, senderos, lago y aves. Toda estadía incluye desayuno y plato del día.", en: "Suites with bathtub and balcony, equipped camping and day passes among coffee, trails, a lake and birds. Every stay includes breakfast and the dish of the day." },
      cols: [{ es: "Desde", en: "From" }],
      rows: [
        [{ es: "Suite King", en: "King Suite" }, { es: "Tarifa para 2, capacidad hasta 5. Tina y balcón privado", en: "Rate for 2, sleeps up to 5. Bathtub and private balcony" }, 340000],
        [{ es: "Suite Queen", en: "Queen Suite" }, { es: "2 personas. Tina, ducha y balcón", en: "2 people. Bathtub, shower and balcony" }, 309000],
        [{ es: "Camping", en: "Camping" }, { es: "2 personas. Carpa, sleeping, linterna y ducha caliente", en: "2 people. Tent, sleeping bags, lantern and hot shower" }, 185000],
        [{ es: "Adulto adicional", en: "Extra adult" }, { es: "Por noche", en: "Per night" }, 65000],
        [{ es: "Niño de 3 a 6 años", en: "Child aged 3 to 6" }, { es: "Por noche. Menores de 3 años, gratis", en: "Per night. Under 3, free" }, 45000]
      ],
      notes: { es: ["Entrada 3:00 p. m., salida 11:00 a. m.", "El valor varía según la fecha. Reserva con 48 horas de anticipación."], en: ["Check-in 3 p.m., check-out 11 a.m.", "Rates vary by date. Book 48 hours in advance."] } },
    { id: "delirio", place: { es: "Km 1 vía Montenegro, Quindío", en: "Km 1 on the Montenegro road, Quindío" },
      name: "Delirio Campestre", kind: { es: "Casa campestre del Eje Cafetero", en: "Coffee Region country house" },
      text: { es: "Habitaciones de estilo colonial y cabañas en el corazón del Quindío, con desayuno incluido. También se reserva completo para grupos de hasta 45 personas.", en: "Colonial-style rooms and cabins in the heart of Quindío, breakfast included. The whole property can be booked for groups of up to 45." },
      cols: [{ es: "Temporada baja", en: "Low season" }, { es: "Temporada alta", en: "High season" }],
      rows: [
        [{ es: "Doble o twin colonial", en: "Colonial double or twin" }, { es: "2 personas", en: "2 people" }, 310000, 360000],
        [{ es: "Triple", en: "Triple" }, { es: "3 personas", en: "3 people" }, 420000, 470000],
        [{ es: "Cuádruple", en: "Quadruple" }, { es: "4 personas", en: "4 people" }, 530000, 580000],
        [{ es: "Cabaña Deluxe", en: "Deluxe Cabin" }, { es: "2 personas", en: "2 people" }, 580000, 630000],
        [{ es: "Cabaña Deluxe", en: "Deluxe Cabin" }, { es: "3 personas", en: "3 people" }, 680000, 730000],
        [{ es: "Cabaña Deluxe", en: "Deluxe Cabin" }, { es: "4 personas", en: "4 people" }, 780000, 830000],
        [{ es: "Hotel exclusivo", en: "Whole hotel" }, { es: "Hasta 45 personas", en: "Up to 45 people" }, 7400000, 8100000]
      ],
      notes: { es: ["Tarifas vigentes hasta el 31 de diciembre de 2026. Consulta los valores de 2027.", "Persona adicional: COP 110.000. Niños hasta 4 años, gratis.", "Temporada alta: Semana Santa, 15 de junio a 17 de agosto, semana de receso, puentes y 20 de diciembre a 20 de enero.", "Entrada 3:00 p. m., salida 12:00 m."], en: ["Rates valid until 31 December 2026. Ask us for 2027 rates.", "Extra person: COP 110,000. Children up to 4, free.", "High season: Easter, 15 June to 17 August, October school break, long weekends and 20 December to 20 January.", "Check-in 3 p.m., check-out 12 noon."] } },
    { id: "alcestre", place: { es: "Colombia", en: "Colombia" },
      name: "Casa Alcestre", kind: { es: "Hotel boutique", en: "Boutique hotel" },
      text: { es: "Habitaciones y suites con desayuno y parqueadero incluidos.", en: "Rooms and suites with breakfast and parking included." },
      cols: [{ es: "Temporada baja", en: "Low season" }, { es: "Temporada alta", en: "High season" }],
      rows: [
        [{ es: "Standard King", en: "Standard King" }, { es: "Por noche", en: "Per night" }, 560000, 717949],
        [{ es: "Standard Twin", en: "Standard Twin" }, { es: "Por noche", en: "Per night" }, 600000, 769231],
        [{ es: "Superior Queen", en: "Superior Queen" }, { es: "Por noche", en: "Per night" }, 670000, 858974],
        [{ es: "Junior Suite", en: "Junior Suite" }, { es: "Por noche", en: "Per night" }, 720000, 923077],
        [{ es: "Suite", en: "Suite" }, { es: "Por noche", en: "Per night" }, 790000, 1012821]
      ],
      notes: { es: ["Persona adicional: COP 120.000 más IVA del 19 %. Aplica desde los 10 años.", "Temporada alta: 6 de diciembre de 2027 a 9 de enero de 2028."], en: ["Extra person: COP 120,000 plus 19% VAT. Applies from age 10.", "High season: 6 December 2027 to 9 January 2028."] } },
    { id: "corada", place: { es: "Colombia", en: "Colombia" },
      name: "La Corada", kind: { es: "Hotel", en: "Hotel" },
      text: { es: "Opciones para parejas y familias, con desayuno y parqueadero incluidos. Recibe mascotas.", en: "Options for couples and families, with breakfast and parking included. Pets welcome." },
      cols: [{ es: "Temporada baja", en: "Low season" }, { es: "Temporada alta", en: "High season" }],
      rows: [
        [{ es: "Standard", en: "Standard" }, { es: "2 personas", en: "2 people" }, 270000, 324769],
        [{ es: "Doble", en: "Double" }, { es: "Por noche", en: "Per night" }, 320000, 374769],
        [{ es: "Superior", en: "Superior" }, { es: "Por noche", en: "Per night" }, 360000, 414769],
        [{ es: "Twin", en: "Twin" }, { es: "Por noche", en: "Per night" }, 390000, 444769],
        [{ es: "Familiar", en: "Family" }, { es: "3 personas", en: "3 people" }, 590000, 644769]
      ],
      notes: { es: ["Persona adicional: COP 120.000 más IVA del 19 %. Aplica desde los 10 años.", "Mascotas: COP 80.000 más IVA del 19 % por noche.", "Temporada alta: 6 de diciembre de 2027 a 9 de enero de 2028."], en: ["Extra person: COP 120,000 plus 19% VAT. Applies from age 10.", "Pets: COP 80,000 plus 19% VAT per night.", "High season: 6 December 2027 to 9 January 2028."] } }
  ],

  /* ---------------- EXPERIENCIAS ---------------- */
  // Hacienda Venecia: [nombre, horarios, duración, compartida, semiprivada, niños, exclusiva 1-4]
  veneciaExp: [
    [{ es: "Tour de café", en: "Coffee tour" }, "9:45 · 14:00", "2 h", 115000, 174000, 73000, 900000],
    [{ es: "Experiencia de cacao", en: "Cacao experience" }, "8:20 · 14:30", "1,5 h", 115000, 174000, 73000, 900000],
    [{ es: "Experiencia de ron", en: "Rum experience" }, "15:30", "1,5 h", 115000, 174000, null, 900000],
    [{ es: "Taller de plátano", en: "Plantain workshop" }, "15:30", "1,5 h", 115000, 174000, null, 900000],
    [{ es: "Avistamiento de aves", en: "Birdwatching" }, "6:30", "2 h", 115000, 174000, 73000, 900000],
    [{ es: "Caminata", en: "Hike" }, "9:00 · 14:00", "2 h", 115000, 174000, 73000, 900000],
    [{ es: "Barismo", en: "Barista workshop" }, "14:30", "1,5 h", 115000, 174000, null, 900000],
    [{ es: "Catación", en: "Coffee cupping" }, "14:30", "1,5 h", 220000, 252000, null, 1000000],
    [{ es: "Tour de café con aroma de mujer", en: "“Café con aroma de mujer” coffee tour" }, "9:45 · 14:00", "2,5 h", 174000, 210000, 120000, 1000000],
    [{ es: "Masajes", en: "Massage" }, "9:00–12:00 · 14:00–16:00", "1 h", null, 250000, null, null]
  ],
  // Tours desde la hacienda, por persona, de 1 a 7 viajeros (miles de COP)
  veneciaTours: [
    [{ es: "Nevado y Termales del Ruiz", en: "Nevado del Ruiz & hot springs" }, { es: "Día completo", en: "Full day" }, [1150, 650, 600, 600, 580, 560, 550], { es: "Transporte, guía, entradas y asistencia", en: "Transport, guide, entries and assistance" }],
    [{ es: "Salento, Cocora y Filandia", en: "Salento, Cocora & Filandia" }, { es: "Día completo", en: "Full day" }, [1150, 650, 600, 550, 500, 450, 400], { es: "Transporte, guía, entrada a Cocora y asistencia", en: "Transport, guide, Cocora entry and assistance" }],
    [{ es: "Salamina", en: "Salamina" }, { es: "Día completo", en: "Full day" }, [1350, 700, 500, 500, 450, 400, 400], { es: "Transporte, guía local y asistencia", en: "Transport, local guide and assistance" }],
    [{ es: "Tinamú, aves", en: "Tinamú birding" }, { es: "Día completo", en: "Full day" }, [830, 500, 450, 450, 450, 450, 400], { es: "Transporte, guía, desayuno y almuerzo", en: "Transport, guide, breakfast and lunch" }],
    [{ es: "Orquídeas en Romelia", en: "Romelia orchids" }, { es: "Medio día", en: "Half day" }, [1150, 575, 450, 400, 350, 350, 350], { es: "Transporte, guía, ingreso y refrigerio", en: "Transport, guide, entry and snack" }],
    [{ es: "Hacienda El Bosque", en: "Hacienda El Bosque" }, { es: "Medio día", en: "Half day" }, [800, 450, 450, 450, 400, 400, 400], { es: "Transporte, ingreso, guía y desayuno", en: "Transport, entry, guide and breakfast" }],
    [{ es: "Manizales", en: "Manizales" }, { es: "Medio día", en: "Half day" }, [650, 350, 330, 300, 300, 300, 300], { es: "Cable aéreo, Catedral, transporte y guía", en: "Cable car, Cathedral, transport and guide" }],
    [{ es: "Owl's Watch", en: "Owl's Watch" }, { es: "Medio día", en: "Half day" }, [850, 550, 450, 420, 420, 420, 390], { es: "Transporte, entrada y guía", en: "Transport, entry and guide" }],
    [{ es: "Río Blanco", en: "Río Blanco" }, { es: "Medio día", en: "Half day" }, [950, 550, 400, 400, 380, 380, 380], { es: "Transporte, entrada a la reserva y guía", en: "Transport, reserve entry and guide" }]
  ],
  nidoExp: [
    { img: "hoteles/nido-pasadia", name: { es: "Pasadía", en: "Day pass" }, price: 115000, child: 75000, text: { es: "De 9:00 a. m. a 6:00 p. m., miércoles a domingo y festivos. Desayuno o refrigerio, almuerzo, piscina, jacuzzi y senderos.", en: "9 a.m. to 6 p.m., Wednesday to Sunday and public holidays. Breakfast or snack, lunch, pool, jacuzzi and trails." } },
    { img: "hoteles/nido-cafe", name: { es: "Tour de café", en: "Coffee tour" }, price: 15000, child: 0, text: { es: "Del árbol a la taza, en la misma finca. Los niños entran gratis.", en: "From tree to cup, right on the farm. Children go free." } }
  ]
};
