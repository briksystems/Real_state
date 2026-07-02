/* =========================================================
   properties.js
   Aquí vive TODA la información de las propiedades.

   Esto es lo único que necesitas editar para agregar, quitar
   o modificar casas: no toques main.js para eso.

   type puede ser: "alquiler" | "venta" | "ambas"
     - "ambas"     -> la casa se puede alquilar Y comprar
   photoVariant es solo el color del marcador de foto (v1 a v4)
   mientras no subas fotos reales (ver más abajo cómo hacerlo).
   ========================================================= */

const PROPERTIES = [
  {
    id: 1,
    title: "Villa Paraíso",
    collection: "waterfront",
    type: "ambas",
    location: "Orilla norte, Lago Mar El Peñón",
    bedrooms: 4,
    bathrooms: 4,
    guests: 10,
    area: 420,
    rentPricePerNight: 1500000,
    salePrice: 3200000000,
    featured: true,
    photoVariant: "v1",
    amenities: ["Piscina infinita", "Muelle privado", "Aire acondicionado", "Wifi de alta velocidad", "Cocina gourmet", "Parqueadero para 4 autos", "Jacuzzi exterior", "Chef disponible"],
    description: "Villa Paraíso se asoma directamente sobre el espejo de agua de El Peñón, con una piscina infinita que parece fundirse con el lago. Pensada para reuniones familiares o retiros exclusivos, combina espacios sociales amplios con cuatro suites privadas, cada una con vista panorámica. Disponible tanto para estadías cortas como para compra."
  },
  {
    id: 2,
    title: "Casa del Mirador",
    collection: "exclusive",
    type: "venta",
    location: "Alto de la Cruz, Lago Mar El Peñón",
    bedrooms: 3,
    bathrooms: 3,
    guests: 6,
    area: 310,
    rentPricePerNight: null,
    salePrice: 2450000000,
    featured: true,
    photoVariant: "v2",
    amenities: ["Vista 360° a la montaña", "Terraza con chimenea", "Estudio independiente", "Bodega de vinos", "Domótica integrada", "Jardín paisajístico"],
    description: "Ubicada en el punto más alto del sector, Casa del Mirador ofrece una de las vistas más codiciadas de todo El Peñón: amanece con niebla sobre el lago y atardece con el cielo encendido detrás de la cordillera. Diseño arquitectónico contemporáneo, terminado en piedra natural y madera."
  },
  {
    id: 3,
    title: "Villa Esmeralda",
    collection: "waterfront",
    type: "alquiler",
    location: "Bahía del Manantial, Lago Mar El Peñón",
    bedrooms: 5,
    bathrooms: 5,
    guests: 12,
    area: 480,
    rentPricePerNight: 1950000,
    salePrice: null,
    featured: true,
    photoVariant: "v3",
    amenities: ["Muelle privado doble", "Kayaks y motos de agua incluidas", "Cine en casa", "Piscina climatizada", "Cava", "Seguridad privada 24/7", "Salón de juegos"],
    description: "La casa insignia para grupos grandes: cinco suites, salón de cine, cava y un muelle privado con acceso directo para deportes acuáticos. Villa Esmeralda se alquila por semana o fines de semana largos, ideal para celebraciones y encuentros familiares extensos."
  },
  {
    id: 4,
    title: "Hacienda Los Robles",
    collection: "family",
    type: "ambas",
    location: "Vereda El Roble, Lago Mar El Peñón",
    bedrooms: 6,
    bathrooms: 6,
    guests: 14,
    area: 610,
    rentPricePerNight: 2200000,
    salePrice: 4100000000,
    featured: false,
    photoVariant: "v4",
    amenities: ["Cancha de tenis", "Establo y senderos ecuestres", "Zona de juegos infantil", "Huerta orgánica", "Salón de eventos", "Piscina para niños"],
    description: "Una hacienda pensada para familias numerosas o eventos privados: seis habitaciones distribuidas en dos alas, amplios jardines, cancha de tenis y senderos para cabalgar. Los Robles combina el confort de una casa de lujo con el espíritu de finca tradicional."
  },
  {
    id: 5,
    title: "Refugio del Lago",
    collection: "family",
    type: "alquiler",
    location: "Sendero Las Palmas, Lago Mar El Peñón",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    area: 160,
    rentPricePerNight: 780000,
    salePrice: null,
    featured: false,
    photoVariant: "v1",
    amenities: ["Balcón con vista al lago", "Chimenea interior", "Cocina equipada", "Wifi", "Parqueadero cubierto"],
    description: "Compacta y acogedora, Refugio del Lago es la escapada perfecta para parejas o familias pequeñas que buscan tranquilidad sin renunciar al lujo: balcón privado frente al agua, chimenea y una cocina completamente equipada."
  },
  {
    id: 6,
    title: "Mirador Real",
    collection: "exclusive",
    type: "venta",
    location: "Cerro Alto, Lago Mar El Peñón",
    bedrooms: 4,
    bathrooms: 4,
    guests: 8,
    area: 390,
    rentPricePerNight: null,
    salePrice: 3850000000,
    featured: false,
    photoVariant: "v2",
    amenities: ["Piscina infinita", "Gimnasio privado", "Ascensor interno", "Cuarto de máquinas", "Garaje techado para 3 autos"],
    description: "Arquitectura vanguardista sobre el cerro más alto de la zona. Mirador Real ofrece cuatro suites de lujo, gimnasio privado y una piscina infinita que se asoma directamente al lago desde treinta metros de altura."
  },
  {
    id: 7,
    title: "Casa Horizonte",
    collection: "waterfront",
    type: "ambas",
    location: "Playa Serena, Lago Mar El Peñón",
    bedrooms: 3,
    bathrooms: 3,
    guests: 7,
    area: 285,
    rentPricePerNight: 1200000,
    salePrice: 2100000000,
    featured: false,
    photoVariant: "v3",
    amenities: ["Acceso directo a playa privada", "Terraza flotante", "Cocina al aire libre", "Wifi de alta velocidad", "Aire acondicionado"],
    description: "Casa Horizonte se despliega en un solo nivel frente a la playa privada más tranquila de El Peñón, con grandes ventanales que difuminan el límite entre el interior y el paisaje. Disponible para alquiler vacacional o compra directa."
  }
];

/* -------- Funciones de ayuda (no es necesario tocarlas) -------- */

// Busca una propiedad por su id (usado en propiedad.html)
function getPropertyById(id) {
  return PROPERTIES.find(function (p) { return p.id === Number(id); });
}

// Filtra propiedades por tipo: "alquiler" también incluye "ambas",
// "venta" también incluye "ambas"
function getPropertiesByType(type) {
  return PROPERTIES.filter(function (p) { return p.type === type || p.type === "ambas"; });
}

// Da formato de pesos colombianos: 3200000000 -> "$3.200.000.000"
function formatCOP(number) {
  if (number === null || number === undefined) return null;
  return "$" + number.toLocaleString("es-CO");
}
