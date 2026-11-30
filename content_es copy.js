const CONTENT_ES = {
  ...CONTENT_EN,
  lang: { code: "es", name: "ES", label: "Español" },
  artist: {
    name: "Odile Ferrand",
    tagline: "Pintura al óleo",
    galleryIntro: "Pinturas recientes, organizadas por temática. Elige un grupo para ver las obras que contiene.",
    bioParagraphs: [
      "Odile Ferrand es una pintora que trabaja al óleo y se mueve entre el paisaje y el retrato. Sus paisajes se realizan en gran parte al aire libre, en parques y zonas boscosas, trabajando con rapidez para captar una cualidad particular de la luz entre el follaje antes de que cambie.",
      "Sus retratos son obras de estudio, construidas con más lentitud, prestando especial atención a la manera concreta en que la luz cae sobre un rostro y al carácter que surge de pequeños detalles espontáneos."
    ],
    footer: "© Odile Ferrand. Todas las obras mostradas siguen siendo propiedad de la artista, salvo indicación de venta.",
    contactLead: "Para visitas al estudio, encargos o propuestas de exposición, ponte en contacto directamente; normalmente respondo en unos días."
  },
  nav: [
    { label: "Obra", target: "work" },
    { label: "Biografía", target: "about" },
    { label: "Contacto", target: "contact" }
  ],
  ui: {
    home: "Inicio",
    close: "Cerrar",
    hideInfo: "Ocultar información",
    showInfo: "Mostrar información",
    siteTitle: "Pinturas",
    workTitle: "Obra",
    backToWork: "← Toda la obra",
    contactTitle: "Contacto",
    education: "Formación",
    exhibitions: "Exposiciones",
    awards: "Premios y residencias",
    solo: "Individuales",
    group: "Colectivas",
    workOne: "obra",
    workMany: "obras",
    year: "Año",
    medium: "Técnica",
    dimensions: "Dimensiones",
    status: "Estado"
  },
  detailLabels: {
    main: "Obra completa",
    detail1: "Detalle",
    detail2: "Detalle"
  },
  categories: [
    { id: "landscape", label: "Paisaje", blurb: "Pinturas realizadas al aire libre, trabajando directamente desde un parque o un entorno boscoso." },
    { id: "portrait", label: "Retrato", blurb: "Retratos de estudio, construidos poco a poco a lo largo de varias sesiones." },
    {
      id: "oil",
      label: "Oil&Canvas",
      blurb: "Selected oil paintings"
    },
    {
      id: "watercolor",
      label: "Watercolor",
      blurb: "TODO"
    },
    {
      id: "pleinair",
      label: "Plein Air",
      blurb: "TODO"
    },
    {
      id: "stilllife",
      label: "Still Life",
      blurb: "TODO"
    },
    {
      id: "flowers",
      label: "Flowers",
      blurb: "TODO"
    },
    {
      id: "stpb",
      label: "St Petersburg",
      blurb: "TODO"
    }
 ],
  education: [
    { year: "2015", what: "Máster en Bellas Artes (MFA), Pintura", where: "National Art School, Sídney" },
    { year: "2011", what: "Licenciatura en Bellas Artes con honores (BFA)", where: "Elam School of Fine Arts, Auckland" }
  ],
  exhibitions: {
    solo: [
      { year: "2025", what: "A barlovento", where: "Fieldstone Gallery, Sídney" },
      { year: "2023", what: "Notación de marea baja", where: "Substrate Project Space, Melbourne" },
      { year: "2020", what: "Lecturas de arenisca", where: "Kiln Project Room, Auckland" }
    ],
    group: [
      { year: "2024", what: "Sal y piedra", where: "Fieldstone Gallery, Sídney" },
      { year: "2022", what: "Bienal de nueva pintura", where: "Substrate Project Space, Melbourne" },
      { year: "2019", what: "Geografías costeras", where: "Kiln Project Room, Auckland" },
      { year: "2017", what: "Muestra de egresados", where: "National Art School Gallery, Sídney" }
    ]
  },
  awards: [
    { year: "2023", what: "Finalista, Southern Painting Prize" },
    { year: "2019", what: "Beca de viaje Whitlock" },
    { year: "2016", what: "Residencia de estudio, Bundanon Trust" }
  ],
  contact: [
    { label: "Correo electrónico", value: "studio@odileferrand.art", href: "mailto:studio@odileferrand.art" },
    { label: "Instagram", value: "@odileferrand.studio", href: "https://instagram.com/odileferrand.studio" },
    { label: "Estudio", value: "Marrickville, Sídney — visitas con cita previa" }
  ]
};
