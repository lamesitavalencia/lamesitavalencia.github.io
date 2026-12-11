/* =========================================================
   LA MESITA · DATOS DE LA TIENDA
   ---------------------------------------------------------
   Este es el ÚNICO archivo que tienes que tocar para cambiar
   precios, productos, teléfono o horario.
   - Los precios van sin el símbolo €, con punto para decimales (4.5).
   - Para quitar una cajita, borra su bloque { ... } entero.
   ========================================================= */

window.LM = {
  ajustes: {
    whatsapp: "34665940987",        // con prefijo 34, sin espacios ni +
    telefono: "+34 665 940 987",
    bizum: "665 940 987",           // número al que te hacen el Bizum
    email: "hola@lamesita.es",
    instagram: "https://www.instagram.com/lamesita.valencia",
    tiktok: "https://www.tiktok.com/@lamesita.valencia",
    mapa: "https://www.google.com/maps/dir//Mercado+Municipal+de+Jes%C3%BAs+-+Patraix,+Jes%C3%BAs,+46007+Valencia/@39.454811,-0.3654215,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0xd604faf9064664b:0xa0ffcb3e23a9a0b2!2m2!1d-0.3885811!2d39.4599901",
    mapaEmbed: "https://maps.google.com/maps?q=Mercado+Municipal+de+Jes%C3%BAs,+46007+Valencia&ll=39.4599901,-0.3885811&z=16&output=embed",
    direccion: "Mercado de Jesús · Puestos 43 y 44 · Valencia",
    horario: "Lunes a sábado · 8:00 a 14:30"
  },

  /* Reseñas reales de Google (5 estrellas). Copia el texto tal cual y el nombre como aparece en Google.
     Ejemplo: { texto: "…", nombre: "Laura G." }  — mientras esté vacío se ven huecos marcados. */
  resenas: [
    { nombre: "Noelia", texto: "Soy de Almería, me llegó un pedido de producto local Valenciano esquisito. El chocolate de Torrent, Aceite de la sierra de Valencia, delicioso el Queso de ajo, trufa y caramelizado, si lo combinas con carne de membrillo, espectacular… Además los embutidos… Esquisitos. Miel de Buñol, vino de Albacete delicioso y alfajores de Uruguay 😍. Los precios son muy asequibles, muy muy recomendado." },
    { nombre: "Isabel", texto: "Pasé hace poco por aquí y me encantó el puesto por la variedad de productos buenísimos que hay y por la atención tan amable del dueño. Me llevé un trozo de un queso artesanal muy rico que no se comercializa en otros lugares. También tiene marcas de vermut muy buenas, y en el puesto expone cada mes una obra de un artista. ¡Para repetir!" },
    { nombre: "Luisa", texto: "La Mesita is one of our favorite places in Mercado Jesús. Everything we've tried has been absolutely delicious, and our family and guests have loved it too. The prices are fair, and the service is always incredibly friendly, helpful, and welcoming. We always enjoy shopping here and highly recommend it!" },
    { nombre: "Nicolás", texto: "Parada obligatoria en el mercado de Jesús. Un puesto para abastecerse de embutidos y quesos, entre otros manjares como miel o mermeladas. El trato de su propietario es exquisito, excelente presentación de los productos y con una buena relación calidad precio. Además puedes llevarte bandejas preparadas para eventos planeados o inesperados. Recomendable 100% para tu día a día." },
    { nombre: "Bego", texto: "Soy nueva en la zona me llamó la atención el puesto y compre un trozo de queso artesanal, unas lonchas de jamón serrano y membrillo (para el queso), la comida tiene muy buena pinta pero además Facundo el propietario es muy amable, seguro que vuelvo la próxima vez que vaya al mercado" }
  ],
  resenasUrl: "https://www.google.com/maps/search/?api=1&query=La+Mesita+Mercado+de+Jes%C3%BAs+Valencia",

  /* Fotos del puesto para el carrusel. Las que tienen "pendiente" son huecos por rellenar. */
  fotosPuesto: [
    { src: "img/fotos/mostrador-frontal.webp", alt: "El mostrador de La Mesita de frente, con embutidos, quesos y vino", formato: "4/3" },
    { src: "img/fotos/mostrador-lateral.webp", alt: "El puesto de La Mesita visto de lado, con el cartel y la ilustración", formato: "4/5" },
    { src: "img/fotos/mostrador-vitrina.webp", alt: "La vitrina de jamón, embutidos y quesos de La Mesita", formato: "4/5" },
    { src: "img/fotos/puesto.webp", alt: "El puesto de La Mesita en el Mercado de Jesús", formato: "4/5" }
  ],

  /* El brindis: rellena uva y sabor cuando los tengas. foto: "img/fotos/vinos/xxx.webp" */
  /* precio: lo que cuesta la botella. La cajita incluye un Luna Lunera (5,40 €);
     si eligen otra, se suma la diferencia. Deja precio: null si aún no lo sabes (no se podrá elegir). */
  precioIncluido: 5.40,
  brindis: [
    { nombre: "Luna Lunera", detalle: "Tinto", precio: 5.40, tipo: "Vino tinto ecológico", uva: "Tempranillo y Syrah", sabor: "", foto: "img/vinos/luna-tinto.webp" },
    { nombre: "Luna Lunera", detalle: "Blanco", precio: 5.40, tipo: "Vino blanco ecológico", uva: "Sauvignon Blanc", sabor: "", foto: "img/vinos/luna-blanco.webp" },
    { nombre: "Vermut Serranilla", detalle: "Rojo", precio: 6.90, tipo: "Vermut tinto", grado: "15 %", formato: "70 cl", sabor: "Macerado con una selección cuidadosa de hierbas. Servir frío, ideal como aperitivo.", bodega: "Bodegas Utielanas", foto: "img/vinos/vermut-rojo.webp" },
    { nombre: "Vermut Serranilla", detalle: "Blanco", precio: 6.90, tipo: "Vermut blanco", grado: "15 %", formato: "70 cl", sabor: "Vino de gran calidad macerado con una selección cuidadosa de hierbas. Servir frío, ideal como aperitivo.", bodega: "Bodegas Utielanas", foto: "img/vinos/vermut-blanco.webp" },
    { nombre: "Estrella de Murviedro", detalle: "Frizzante rosé", precio: 5.90, tipo: "Frizzante", grado: "7,5 %", formato: "75 cl", sabor: "Afrutado, de viñedos mediterráneos.", bodega: "Bodegas Murviedro", foto: "img/vinos/frizzante-rose.webp" },
    { nombre: "Arts de Luna", detalle: "Brut Rosé", precio: 6.90, tipo: "Cava ecológico y vegano", grado: "12 %", formato: "75 cl", sabor: "", bodega: "Bodegas Murviedro", foto: "img/vinos/arts-brut-rose.webp" },
    { nombre: "Arts de Luna", detalle: "Brut", precio: 6.90, tipo: "Cava ecológico y vegano", grado: "11,5 %", formato: "75 cl", sabor: "D.O. Cava de guarda.", bodega: "Bodegas Murviedro", foto: "img/vinos/arts-brut.webp" },
    { nombre: "Arts de Luna", detalle: "Brut Nature", precio: 7.40, tipo: "Cava ecológico y vegano", grado: "11,5 %", formato: "75 cl", sabor: "D.O. Cava de guarda. Sin azúcar añadido.", bodega: "Bodegas Murviedro", foto: "img/vinos/arts-brut-nature.webp" }
  ],

  /* Extras que se pueden añadir a algunas cajitas */
  extras: [
    {
      id: "pate",
      nombre: "Paté de pato 75 g",
      detalle: "Porción de 75 g.",
      precio: 1.6
    },
    {
      id: "crema-queso",
      nombre: "Crema de queso de oveja",
      detalle: "Queso curado de oveja y aceite de oliva virgen. Nada más. Intensa y untable, para mojar pan o pedacitos.",
      precio: 8,
      foto: "img/fotos/crema-queso.webp"
    },
    {
      id: "pedacitos",
      nombre: "Pedacitos de pipas 160 g",
      detalle: "Palitos crujientes hechos a mano, perfectos para dipear.",
      precio: 1.9,
      foto: "img/fotos/pedacitos.webp"
    },
    {
      id: "caramelos",
      nombre: "Caramelos artesanos de miel 100 g",
      detalle: "Con un 50% de miel, de la Apícola Perpiñán Grau.",
      precio: 3,
      foto: "img/fotos/caramelos.webp",
      opciones: ["Miel", "Miel con limón", "Miel y eucalipto"]
    },
    {
      id: "mermelada",
      nombre: "Mermelada artesana 100 g*",
      detalle: "100% natural, sin conservantes ni aditivos. Hecha a mano en vivienda privada.",
      aviso: "* Sabores sujetos a disponibilidad. Si no tenemos el que eliges, te enviamos las opciones por WhatsApp.",
      precio: 3,
      foto: "img/fotos/mermeladas-1.webp",
      opciones: ["Arándanos", "Calabaza", "Cereza", "Ciruela amarilla", "Ciruela roja", "Frambuesa", "Fresa",
        "Frutas variadas", "Grosella roja", "Higo", "Kiwi", "Limón con jengibre", "Mango", "Manzana con canela",
        "Mix de frutos rojos", "Mora", "Naranja", "Pera", "Piña", "Ruibarbo", "Tomate"]
    }
  ],

  /* Gildas: se añaden desde la cestita, antes de pedir */
  gildas: [
    { id: "gilda-cecina", nombre: "Gilda de cecina y queso", precio: 1.30, foto: "img/fotos/gilda-cecina.webp" },
    { id: "gilda-anchoa", nombre: "Gilda de anchoa", precio: 1.10, foto: "img/fotos/gilda-anchoa.webp" }
  ],

  /* Las tablitas (se piden igual que las cajitas, desde la cestita) */
  /* disponible: false = sale como "Próximamente" y no se puede pedir.
     anotaciones: etiquetas sobre la foto (x, y en % de la foto; lado izq/der). */
  tablitas: [
    {
      id: "tablita-1",
      nombre: "Tablita nº 1",
      disponible: true,
      precio: 42,
      peso: "1,3 kg",
      color: "#0000EE", tinta: "#F9F2DE",
      foto: "img/fotos/tablita.webp",
      entradilla: "Embutidos ibéricos, jamón y quesos del puesto, cortados al momento y montados a mano. Llega lista para el centro de la mesa: en Nochebuena, en un cumpleaños o un sábado cualquiera.",
      lleva: ["Jamón serrano", "Lomo de campo ibérico", "Chorizo ibérico", "Salchichón ibérico", "Queso brie", "Queso de trufa",
        "Queso de ajo negro", "Queso semicurado de mezcla", "Rulo de cabra con papaya y piña", "Bolitas de queso de cabra rellenas de higo",
        "Tomate seco", "Mermelada artesanal"],
      anotaciones: [
        { t: "Rulo de cabra con papaya y piña", x: 31, y: 20, lado: "izq" },
        { t: "Salchichón ibérico", x: 40, y: 47, lado: "izq" },
        { t: "Bolitas de cabra rellenas de higo", x: 28, y: 63, lado: "izq" },
        { t: "Jamón serrano", x: 22, y: 80, lado: "izq" },
        { t: "Lomo de campo ibérico", x: 58, y: 8, lado: "der" },
        { t: "Mermelada artesanal", x: 60, y: 25, lado: "der" },
        { t: "Chorizo ibérico", x: 88, y: 43, lado: "der" },
        { t: "Tomate seco", x: 80, y: 73, lado: "der" }
      ]
    },
    {
      id: "tablita-2",
      nombre: "Tablita nº 2",
      disponible: true,
      precio: 37,
      peso: "1,1 kg",
      color: "#A1312C", tinta: "#F9F2DE",
      foto: "img/fotos/tablita-2.webp",
      entradilla: "Ibéricos, jamón y cuatro quesos muy distintos, montados a mano con rosas de embutido. Perfecta para el centro de la mesa.",
      lleva: ["Jamón serrano", "Lomo ibérico", "Salchichón ibérico", "Chorizo ibérico", "Queso de oveja con ajo negro",
        "Queso de oveja con pesto", "Queso Gouda", "Queso semicurado de mezcla", "Tomate seco"],
      anotaciones: [
        { t: "Salchichón ibérico", x: 40, y: 27, lado: "izq" },
        { t: "Jamón serrano", x: 22, y: 33, lado: "izq" },
        { t: "Oveja con ajo negro", x: 14, y: 52, lado: "izq" },
        { t: "Oveja con pesto", x: 30, y: 67, lado: "izq" },
        { t: "Gouda", x: 38, y: 13, lado: "izq" },
        { t: "Lomo ibérico", x: 65, y: 13, lado: "der" },
        { t: "Semicurado de mezcla", x: 76, y: 30, lado: "der" },
        { t: "Tomate seco", x: 90, y: 55, lado: "der" },
        { t: "Chorizo ibérico", x: 55, y: 70, lado: "der" }
      ]
    },
    {
      id: "tablita-propia",
      nombre: "Tu propia tablita",
      propia: true,
      disponible: true,
      precio: null,
      color: "#0000EE", tinta: "#F9F2DE",
      foto: "",
      entradilla: "¿Sin pesto, con más jamón, solo quesos…? Cada mesa es distinta, tu tablita también puede serlo. Elige tus productos favoritos y nosotros la montamos.",
      tamanos: ["Pequeña", "Grande"],
      /* lo que se puede elegir para la tablita propia (se puede cambiar libremente) */
      productos: {
        "Embutidos": ["Jamón serrano", "Lomo ibérico", "Chorizo ibérico", "Salchichón ibérico", "Cecina"],
        "Quesos": ["Queso brie", "Queso de trufa", "Queso de ajo negro", "Queso de oveja con pesto", "Queso Gouda", "Queso semicurado de mezcla", "Rulo de cabra con papaya", "Rulo de cabra con piña", "Bolitas de cabra rellenas de higo"],
        "Para acompañar": ["Tomate seco", "Mermelada artesanal", "Perlas de higo", "Paté de pato", "Nueces", "Uvas", "Fresas", "Picos y crackers"]
      }
    }
  ],


  /* Las cajitas. color = etiqueta de cierre (código de color del manual) */
  cajitas: [
    {
      id: "aperitivo",
      textura: "img/texturas/aceitunas.webp",
      nombre: "Cajita Aperitivo",
      nota: "para abrir el apetito",
      precio: 38.5,
      incluye: "Vermut Serranilla",
      color: "#6E6C26", tinta: "#F9F2DE",
      ilustracion: "img/ilustraciones/vermut.webp",
      descripcion: "Jamón, queso, fuet y un vermut. Lo justo para empezar sin prisa.",
      productos: [
        { nombre: "Jamón serrano 200 g" },
        { nombre: "Queso semicurado 230 g" },
        { nombre: "Fuet (2 ud.)" },
        { nombre: "Membrillo 200 g" },
        { nombre: "Aceite de oliva virgen extra 250 ml" },
        { nombre: "Para el brindis", brindis: true },
        { nombre: "Miel 500 g", opciones: ["Romero", "Azahar", "Eucalipto", "Lavanda", "Tomillo", "Mil flores", "Brezo", "Bellota"] }
      ],
      extras: ["mermelada", "crema-queso", "pedacitos", "caramelos"]
    },
    {
      id: "picada",
      textura: "img/texturas/salchichon.webp",
      nombre: "Cajita Picada",
      nota: "embutido, para dos",
      precio: 37,
      color: "#A1312C", tinta: "#F9F2DE",
      ilustracion: "img/ilustraciones/embutido.webp",
      descripcion: "Ibéricos, dos quesos con carácter y vino. Para compartir.",
      productos: [
        { nombre: "Salchichón ibérico 200 g" },
        { nombre: "Lomo de campo ibérico 150 g" },
        { nombre: "Queso Maasdam 200 g" },
        { nombre: "Queso de oveja trufado 200 g" },
        { nombre: "Membrillo 200 g" },
        { nombre: "Miel 500 g", opciones: ["Romero", "Azahar", "Eucalipto", "Lavanda", "Tomillo", "Mil flores", "Brezo", "Bellota"] },
        { nombre: "Para el brindis", brindis: true }
      ],
      extras: ["mermelada", "crema-queso", "pedacitos", "caramelos"]
    },
    {
      id: "quesos",
      textura: "img/texturas/queso-curado.webp",
      nombre: "Cajita Quesos",
      nota: "para picar sin prisa",
      precio: 38,
      color: "#ECAD4D", tinta: "#1A1A1A",
      ilustracion: "img/ilustraciones/tabla-quesos.webp",
      descripcion: "Cinco quesos, membrillo, miel y un tinto para acompañar.",
      productos: [
        { nombre: "Para el brindis", brindis: true },
        { nombre: "Queso artesano de cabra 150 g" },
        { nombre: "Queso de oveja trufado 200 g" },
        { nombre: "Queso Maasdam 200 g" },
        { nombre: "Queso brie 200 g" },
        { nombre: "Queso de oveja semicurado artesanal 200 g" },
        { nombre: "Membrillo 200 g" },
        { nombre: "Miel 500 g", opciones: ["Romero", "Azahar", "Eucalipto", "Lavanda", "Tomillo", "Mil flores", "Brezo", "Bellota"] }
      ],
      extras: ["mermelada", "crema-queso", "pedacitos", "caramelos"]
    },
    {
      id: "propia",
      textura: "img/texturas/tomates.webp",
      nombre: "Haz tu propia cajita",
      nota: "tú eliges qué lleva",
      precio: 42,
      color: "#0000EE", tinta: "#F9F2DE",
      ilustracion: "img/ilustraciones/cesta.webp",
      descripcion: "Elige una botella de base y 6 productos del puesto.",
      propia: true,
      elegir: 6,
      bases: ["Cava Murviedro", "Vino Luna Lunera blanco", "Vino Luna Lunera tinto"],
      productos: [
        { nombre: "Jamón serrano 200 g" },
        { nombre: "Queso semicurado 230 g" },
        { nombre: "Fuet (2 ud.)" },
        { nombre: "Membrillo 200 g" },
        { nombre: "Aceite de oliva virgen extra 250 ml" },
        { nombre: "Salchichón ibérico 200 g" },
        { nombre: "Lomo de campo ibérico 150 g" },
        { nombre: "Queso Maasdam 200 g" },
        { nombre: "Miel 500 g", opciones: ["Romero", "Azahar", "Eucalipto", "Lavanda", "Tomillo", "Mil flores", "Brezo", "Bellota"] }
      ],
      extras: ["mermelada", "crema-queso", "pedacitos", "caramelos"]
    }
  ]
};
