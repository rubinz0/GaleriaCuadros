// 1. DOSSIERS DE EXPOSICIONES (Vista detallada)
export const exposiciones = [
  {
    id: 1,
    titulo: "Concurso Exposición de Arte",
    fecha: "Diciembre 1972",
    lugar: "Vestíbulo Central de Recoletos-Calvo Sotelo (Madrid)",
    descripcion: "Cuadros presentados: Niñas, Aragonesa, Paisaje y Paisaje.",
    // Fotos de la sala, inauguración, catálogo o páginas de revista del evento
    fotos: [
      {
        url: "../img/Exposiciones/Exposicion10.jpg",
        pie: "Catálogo"
      },
      {
        url: "../img/Exposiciones/Exposicion16.jpg",
        pie: "Listado de artistas"
      },
      {
        url: "../img/Exposiciones/Exposicion51.jpg",
        pie: 'Cuadros: "Niñas" y "Aragonesa"'
      },
    ]
  },
  {
    id: 2,
    titulo: "II Exposición de arte Ferroviario",
    fecha: "Abril-Mayo 1973",
    lugar: "Vestíbulo de la estación de Zaragoza-Portillo (Zaragoza)",
    descripcion: "Cuadros presentados: Noventa años nos contemplan, Paisaje serrano y Paisaje granadino.",
    fotos: [
      {
        url: "../img/Exposiciones/Exposicion9.jpg",
        pie: "Catálogo"
      },
      {
        url: "../img/Exposiciones/Exposicion15.jpg",
        pie: "Lista de cuadros"
      }
    ]
  },
    {
    id: 3,
    titulo: "XII Exposición Internacional de Artes Plásticas (FISAIC)",
    fecha: "Octubre 1973",
    lugar: "Mons (Bélgica)",
    descripcion: "",
    fotos: [
      {
        url: "../img/Exposiciones/Exposicion7.jpg",
        pie: "Catálogo"
      },
      {
        url: "../img/Exposiciones/Exposicion8.jpg",
        pie: "Catálogo"
      },
            {
        url: "../img/Exposiciones/Exposicion5.jpg",
        pie: "Invitación de la organización a un restaurante"
      }
    ]
  },
  {
    id: 4,
    titulo: "I Bienal de Arte Ferroviario",
    fecha: "Noviembre 1975",
    //CASA DE LA CULTURA?????
    lugar: "Casa de la cultura (Zamora)",
    descripcion: "Cuadros presentados: Manzana y Primavera.",
    fotos: [
      {
        url: "../img/Exposiciones/Exposicion12.jpg",
        pie: "Catálogo"
      },
      {
        url: "../img/Exposiciones/Exposicion17.jpg",
        pie: "Dosier del artista"
      }
    ]
  },
  {
    id: 5,
    titulo: "V Exposición de arte Ferroviario",
    fecha: "Octubre 1976",
    lugar: "Santiago de Compostela",
    descripcion: "En esta exposición se premió un cuadro con la 3º mención honorífica en la modalidad de Óleo",
    fotos: [

      {
        url: "../img/Exposiciones/Exposicion3.jpg",
        pie: "Carta que informa sobre el resultado de la exposición"
      },
      {
        url: "../img/Exposiciones/Exposicion.jpg",
        pie: "Telegrama informativo entrega de premios"
      },
      {
        url: "../img/Exposiciones/Exposicion4.jpg",
        pie: 'Lista de cuadros premiados'
      },
      {
        url: "../img/Exposiciones/CuadroPremiado1.jpg",
        pie: 'Cuadro premiado "Ya viene el tren"'
      },
      {
        url: "../img/Exposiciones/Exposicion2.jpg",
        pie: "Pago por dañar el cuadro"
      },
      {
        url: "../img/Exposiciones/Exposicion25.png",
        pie: 'Copia digitalizada de la revista Via Libre. PDF: <strong>https://vialibre-ffe.com/pdf/10493_pdf_01.pdf'
      },
    ]
  },
  {
    id: 6,
    titulo: "XIII Exposición Internacional de la (FISAIC) de artes gráficas y plásticas",
    fecha: "Mayo 1977",
    lugar: "Rouen (Francia)",
    descripcion: "Los cuadros presentados son: Ya viene el tren y Paisaje.",
    fotos: [
      {
        url: "../img/Exposiciones/Exposicion14.jpg",
        pie: "Tasación de cuadros"
      },
      {
        url: "../img/Exposiciones/Exposicion18.jpg",
        pie: "Catálogo en francés"
      },
      {
        url: "../img/Exposiciones/Exposicion20.jpg",
        pie: "Lista cuadros en francés"
      },
      {
        url: "../img/Exposiciones/Exposicion21.jpg",
        pie: "Carta envía catálogo español"
      },
      {
        url: "../img/Exposiciones/Exposicion19.jpg",
        pie: "Catálogo en español"
      },
      {
        url: "../img/Exposiciones/Exposicion22.jpg",
        pie: "Lista cuadros en español"
      }
    ]
  },
  {
    id: 7,
    titulo: "Exposición de Artes plásticas y gráficas",
    fecha: "Mayo 1979",
    lugar: "Hannover (Alemania)",
    descripcion: "Debido al desempeño del autor se le invitó a una exposición internacional en Alemania.",
    fotos: [

      {
        url: "../img/Exposiciones/Exposicion3.jpg",
        pie: "Carta que informa sobre el resultado de la exposición"
      },
      {
        url: "../img/Exposiciones/Exposicion.jpg",
        pie: "Telegrama informativo entrega de premios"
      }
    ]
  },
];

// 2. HEMEROTECA / RECORTES DE PRENSA Y REVISTAS
export const recortesPrensa = [
  {
    id: 1,
    medio: "La Asociación ",
    fecha: "",
    titular: 'Portada de la revista La Asociación',
    cita: '«En la portada aparece las bases de un concurso de pintura, con la foto del cuadro premiado de la anterior edición "Ya viene el tren"»',
    imagen: "../img/Exposiciones/Exposicion13.jpg"
  },
  {
    id: 2,
    medio: "Cultura",
    fecha: "Mayo",
    titular: "Ganadores de todas las categorías de pintura",
    cita: "«Entrega de un acessit a Juan Rodríguez por la obra Atardecer en el Pilar»",
    imagen: "../img/Exposiciones/Exposicion24.jpg"
  },
  {
    id: 3,
    medio: "Via libre",
    fecha: "",
    titular: "Portada del periódico de via libre",
    cita: "«En la portada aparece uno de los cuadros premiados del pintor Juan Rodríguez»",
    imagen: "../img/Exposiciones/Exposicion26.jpg"
  }
];