export const es = {
  meta: {
    role: "Fotógrafa · Cinefotógrafa · Editora de video",
  },
  nav: {
    home: "Inicio",
    photography: "Fotografía",
    cinematography: "Cinematografía",
    editing: "Edición",
    about: "Sobre mí",
    products: "Productos",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    switchLanguage: "Cambiar idioma",
  },
  media: {
    photo: "FOTO",
    cover: "FOTO PORTADA",
    still: "FOTOGRAMA",
    reel: "REEL VIDEO",
    video: "VIDEO",
    portrait: "RETRATO",
    background: "FOTO DE FONDO",
  },
  home: {
    eyebrow: "Portafolio — Vol. 01",
    subtitle: ["Fotografía", "Cinematografía", "Edición"],
    intro:
      "Imagen en movimiento e imagen fija. Historias contadas con luz, encuadre y ritmo.",
    explore: "Explorar",
    cards: {
      photography: {
        title: "Fotografía",
        caption: "Calle, viaje y analógico",
      },
      cinematography: {
        title: "Cinematografía",
        caption: "Cine digital y analógico",
      },
      editing: {
        title: "Edición",
        caption: "Motion graphics y composición",
      },
      biography: { title: "Biografía", caption: "Sobre mí" },
      products: {
        title: "Productos",
        caption: "Plantillas y storyboard",
      },
      recognitions: {
        title: "Menciones y Reconocimientos",
        short: "Menciones",
        caption: "Fotografía, prensa y certificaciones",
      },
    },
  },
  cinema: {
    presents: "Adriana Chong presenta",
    title: "Cinematografía",
    creditLeft: "Dirección de fotografía",
    creditRight: "Cámara & Edición",
    tagline: "Selección de trabajos",
    reel: "Reel",
    digital: "Cámaras Digitales",
    analog: "Analógica",
    sections: {
      digital: {
        eyebrow: "01 — Digital",
        title: "Cámaras Digitales",
        intro:
          "Cortometrajes de ficción y piezas comerciales rodadas en cine digital.",
      },
      analog: {
        eyebrow: "02 — Analógica",
        title: "Analógica",
        intro:
          "Película de 16 mm con Arriflex 16 SR, Arriflex 16 SRII y ARRI 416: textura, grano y tiempo.",
      },
    },
    sheet: {
      title: "Título",
      camera: "Cámara",
      lens: "Lente",
      year: "Año",
      role: "Rol",
      director: "Dirección",
    },
  },
  photography: {
    eyebrow: "Serie fotográfica",
    title: "Fotografía",
    intro:
      "Series de calle, viaje, producto y experimentación analógica: de Savannah a México, en digital, 35 mm y Holga.",
    open: "Ver imagen",
    filterLabel: "Filtrar por serie",
    all: "Todas",
    groups: {
      savannah: "Savannah",
      mexico: "México",
      "road-trip": "Road Trip",
      analog: "Analógico",
      "long-exposure": "Larga exposición",
      macro: "Macro",
      street: "Calle",
      product: "Producto",
    },
    zine: {
      eyebrow: "Zine",
      pdf: "Ver zine (PDF)",
    },
    lightbox: {
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente",
      of: "de",
    },
  },
  editing: {
    eyebrow: "Montaje y postproducción",
    title: "Edición",
    intro:
      "Montaje, motion graphics y composición: spots y supers para televisión, piezas de After Effects y contenido para YouTube.",
    client: "Cliente",
    duration: "Duración",
    play: "Reproducir",
  },
  products: {
    eyebrow: "Tienda",
    title: "Productos",
    intro:
      "Plantillas y recursos que uso en mis propios proyectos, listos para que los uses en los tuyos.",
    includes: "Incluye",
    buy: { kit: "Comprar en Kit", amazon: "Ver en Amazon" },
    checkout: {
      kit: "El pago y la descarga se hacen de forma segura en Kit.",
      amazon: "La compra y el envío los gestiona Amazon.",
    },
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Adriana Chong",
    biography: { eyebrow: "01 — Biografía", title: "Biografía" },
    facts: {
      base: "Base",
      disciplines: "Disciplinas",
      languages: "Idiomas",
      education: "Formación",
    },
    cv: { view: "Ver CV", download: "Descargar CV" },
    recognitions: {
      eyebrow: "02 — Trayectoria",
      title: "Menciones y Reconocimientos",
      intro: "Reconocimientos de fotografía, apariciones en prensa y certificaciones.",
      groups: {
        photography: "Fotografía",
        press: "Prensa",
        certification: "Certificaciones",
      },
    },
  },
  contact: {
    eyebrow: "Hablemos",
    title: "Contacto",
    intro:
      "¿Tienes un proyecto en mente? Cuéntame un poco y te responderé lo antes posible.",
    social: "Redes",
    form: {
      name: "Nombre",
      email: "Correo",
      projectType: "Tipo de proyecto",
      message: "Mensaje",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "tu@correo.com",
      messagePlaceholder: "Cuéntame sobre tu proyecto, fechas y referencias…",
      types: {
        photography: "Fotografía",
        cinematography: "Cinematografía",
        editing: "Edición",
        other: "Otro",
      },
      submit: "Enviar mensaje",
      sending: "Enviando…",
      successTitle: "Mensaje enviado",
      successBody: "Gracias por escribir. Te responderé muy pronto.",
      sendAnother: "Enviar otro mensaje",
      errors: {
        nameMin: "Escribe al menos 2 caracteres.",
        emailInvalid: "Ingresa un correo válido.",
        typeRequired: "Selecciona un tipo de proyecto.",
        messageMin: "El mensaje debe tener al menos 10 caracteres.",
        generic: "Algo salió mal. Inténtalo de nuevo.",
      },
    },
  },
  footer: {
    tagline: "Fotografía, cinematografía y edición de video.",
    navigation: "Navegación",
    social: "Redes",
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
    credit: "Sitio por SilverWebs",
  },
  notFound: {
    title: "Escena no encontrada",
    body: "Esta página no existe o fue movida.",
    back: "Volver al inicio",
  },
} as const;
