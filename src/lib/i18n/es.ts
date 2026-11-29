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
        caption: "Retrato, editorial y documental",
      },
      cinematography: {
        title: "Cinematografía",
        caption: "Dirección de fotografía digital y analógica",
      },
      editing: {
        title: "Edición",
        caption: "Reels, videoclips y cortometrajes",
      },
      biography: { title: "Biografía", caption: "Sobre mí" },
      recognitions: {
        title: "Menciones y Reconocimientos",
        caption: "Festivales y premios",
      },
    },
  },
  cinema: {
    presents: "Adriana Chong presenta",
    title: "Cinematografía",
    creditLeft: { role: "Dirección de fotografía", name: "Adriana Chong" },
    creditRight: { role: "Cámara & Edición", name: "Adriana Chong" },
    tagline: "Selección de trabajos",
    digital: "Cámaras Digitales",
    analog: "Analógica",
    sections: {
      digital: {
        eyebrow: "01 — Digital",
        title: "Cámaras Digitales",
        intro:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proyectos rodados en cine digital, del comercial al cortometraje.",
      },
      analog: {
        eyebrow: "02 — Analógica",
        title: "Analógica",
        intro:
          "Sed do eiusmod tempor incididunt ut labore. Película de 16 mm, 35 mm y Super 8: textura, grano y tiempo.",
      },
    },
    sheet: {
      title: "Título",
      camera: "Cámara",
      lens: "Lente",
      year: "Año",
      role: "Rol",
    },
  },
  photography: {
    eyebrow: "Serie fotográfica",
    title: "Fotografía",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Retrato, moda, editorial y documental en distintos formatos.",
    open: "Ver imagen",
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
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ritmo, color y narrativa para reels, videoclips y cortometrajes.",
    client: "Cliente",
    duration: "Duración",
    play: "Reproducir",
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Adriana Chong",
    biography: { eyebrow: "01 — Biografía", title: "Biografía" },
    facts: {
      base: "Base",
      disciplines: "Disciplinas",
      languages: "Idiomas",
    },
    recognitions: {
      eyebrow: "02 — Trayectoria",
      title: "Menciones y Reconocimientos",
      intro: "Festivales, premios y selecciones oficiales.",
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
  },
  notFound: {
    title: "Escena no encontrada",
    body: "Esta página no existe o fue movida.",
    back: "Volver al inicio",
  },
} as const;
