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
        caption: "Portrait, editorial and documentary",
      },
      cinematography: {
        title: "Cinematography",
        caption: "Digital and analog cinematography",
      },
      editing: {
        title: "Editing",
        caption: "Reels, music videos and short films",
      },
      biography: { title: "Biography", caption: "About me" },
      recognitions: {
        title: "Awards & Recognitions",
        caption: "Festivals and awards",
      },
    },
  },
  cinema: {
    presents: "Adriana Chong presents",
    title: "Cinematography",
    creditLeft: { role: "Director of Photography", name: "Adriana Chong" },
    creditRight: { role: "Camera & Editing", name: "Adriana Chong" },
    tagline: "Selected works",
    digital: "Digital Cameras",
    analog: "Analog",
    sections: {
      digital: {
        eyebrow: "01 — Digital",
        title: "Digital Cameras",
        intro:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Projects shot on digital cinema, from commercials to short films.",
      },
      analog: {
        eyebrow: "02 — Analog",
        title: "Analog",
        intro:
          "Sed do eiusmod tempor incididunt ut labore. 16 mm, 35 mm and Super 8 film: texture, grain and time.",
      },
    },
    sheet: {
      title: "Title",
      camera: "Camera",
      lens: "Lens",
      year: "Year",
      role: "Role",
    },
  },
  photography: {
    eyebrow: "Photo series",
    title: "Photography",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Portrait, fashion, editorial and documentary across formats.",
    open: "View image",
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
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rhythm, color and narrative for reels, music videos and short films.",
    client: "Client",
    duration: "Duration",
    play: "Play",
  },
  about: {
    eyebrow: "About",
    title: "Adriana Chong",
    biography: { eyebrow: "01 — Biography", title: "Biography" },
    facts: {
      base: "Based in",
      disciplines: "Disciplines",
      languages: "Languages",
    },
    recognitions: {
      eyebrow: "02 — Track record",
      title: "Awards & Recognitions",
      intro: "Festivals, awards and official selections.",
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
  },
  notFound: {
    title: "Scene not found",
    body: "This page doesn't exist or has been moved.",
    back: "Back to home",
  },
} satisfies Dictionary;
