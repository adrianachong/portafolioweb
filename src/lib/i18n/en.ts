import type { Dictionary } from "./types";

export const en = {
  meta: {
    role: "Photographer · Cinematographer · Video Editor",
  },
  nav: {
    home: "Home",
    photography: "Photography",
    cinematography: "Cinematography",
    editing: "Editing",
    about: "About",
    products: "Products",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Switch language",
  },
  media: {
    photo: "PHOTO",
    cover: "COVER PHOTO",
    still: "FILM STILL",
    reel: "VIDEO REEL",
    video: "VIDEO",
    portrait: "PORTRAIT",
    background: "BACKGROUND PHOTO",
  },
  home: {
    eyebrow: "Portfolio — Vol. 01",
    subtitle: ["Photography", "Cinematography", "Editing"],
    intro:
      "Moving and still images. Stories told through light, framing and rhythm.",
    explore: "Explore",
    cards: {
      photography: {
        title: "Photography",
        caption: "Street, travel and analog",
      },
      cinematography: {
        title: "Cinematography",
        caption: "Digital and analog film",
      },
      editing: {
        title: "Editing",
        caption: "Motion graphics & compositing",
      },
      biography: { title: "Biography", caption: "About me" },
      products: {
        title: "Products",
        caption: "Templates & storyboarding",
      },
      recognitions: {
        title: "Awards & Recognitions",
        short: "Awards",
        caption: "Photography, press & certifications",
      },
    },
  },
  cinema: {
    presents: "Adriana Chong presents",
    title: "Cinematography",
    creditLeft: "Director of Photography",
    creditRight: "Camera & Editing",
    tagline: "Selected works",
    reel: "Reel",
    digital: "Digital Cameras",
    analog: "Analog",
    sections: {
      digital: {
        eyebrow: "01 — Digital",
        title: "Digital Cameras",
        intro:
          "Fiction shorts and commercial pieces shot on digital cinema cameras.",
      },
      analog: {
        eyebrow: "02 — Analog",
        title: "Analog",
        intro:
          "16mm film shot on Arriflex 16 SR, Arriflex 16 SRII and ARRI 416: texture, grain and time.",
      },
    },
    sheet: {
      title: "Title",
      camera: "Camera",
      lens: "Lens",
      year: "Year",
      role: "Role",
      director: "Director",
    },
  },
  photography: {
    eyebrow: "Photo series",
    title: "Photography",
    intro:
      "Street, travel, product and analog experiments: from Savannah to Mexico, on digital, 35mm and Holga.",
    open: "View image",
    filterLabel: "Filter by series",
    all: "All",
    groups: {
      savannah: "Savannah",
      mexico: "Mexico",
      "road-trip": "Road Trip",
      analog: "Analog",
      "long-exposure": "Long Exposure",
      macro: "Macro",
      street: "Street",
      product: "Product",
    },
    zine: {
      eyebrow: "Zine",
      pdf: "View zine (PDF)",
    },
    lightbox: {
      close: "Close",
      prev: "Previous",
      next: "Next",
      of: "of",
    },
  },
  editing: {
    eyebrow: "Editing & post-production",
    title: "Editing",
    intro:
      "Editing, motion graphics and compositing: TV spots and supers, After Effects pieces and YouTube content.",
    client: "Client",
    duration: "Duration",
    play: "Play",
  },
  products: {
    eyebrow: "Shop",
    title: "Products",
    intro: "Templates and resources I use in my own projects, ready for you to use in yours.",
    includes: "Includes",
    buy: { kit: "Buy on Kit", amazon: "View on Amazon" },
    checkout: {
      kit: "Payment and download are handled securely on Kit.",
      amazon: "Purchase and shipping are handled by Amazon.",
    },
  },
  about: {
    eyebrow: "About",
    title: "Adriana Chong",
    biography: { eyebrow: "01 — Biography", title: "Biography" },
    facts: {
      base: "Based in",
      disciplines: "Disciplines",
      languages: "Languages",
      education: "Education",
    },
    cv: { view: "View CV", download: "Download CV" },
    recognitions: {
      eyebrow: "02 — Track record",
      title: "Awards & Recognitions",
      intro: "Photography recognitions, press features and certifications.",
      groups: {
        photography: "Photography",
        press: "Press",
        certification: "Certifications",
      },
    },
  },
  contact: {
    eyebrow: "Let's talk",
    title: "Contact",
    intro:
      "Have a project in mind? Tell me a bit about it and I'll get back to you as soon as possible.",
    social: "Social",
    form: {
      name: "Name",
      email: "Email",
      projectType: "Project type",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@email.com",
      messagePlaceholder: "Tell me about your project, dates and references…",
      types: {
        photography: "Photography",
        cinematography: "Cinematography",
        editing: "Editing",
        other: "Other",
      },
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent",
      successBody: "Thanks for reaching out. I'll reply very soon.",
      sendAnother: "Send another message",
      errors: {
        nameMin: "Enter at least 2 characters.",
        emailInvalid: "Enter a valid email address.",
        typeRequired: "Select a project type.",
        messageMin: "Your message must be at least 10 characters.",
        generic: "Something went wrong. Please try again.",
      },
    },
  },
  footer: {
    tagline: "Photography, cinematography and video editing.",
    navigation: "Navigation",
    social: "Social",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    credit: "Site by SilverWebs",
  },
  notFound: {
    title: "Scene not found",
    body: "This page doesn't exist or has been moved.",
    back: "Back to home",
  },
} satisfies Dictionary;
