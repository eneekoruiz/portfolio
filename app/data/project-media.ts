/**
 * Captures of the published projects, taken inside each app; see
 * docs/PROJECT-MEDIA.md for how each one was made. `mobile` is the same
 * screen at phone width, shown on phones.
 */
export type ProjectMedia = { src: string; mobile?: string; title: string };

export const PROJECT_MEDIA: Record<string, ProjectMedia> = {
  salon: {
    src: "/projects/salon.jpg",
    mobile: "/projects/salon-mobile.jpg",
    title: "AGL Beauty Salon",
  },
  recordatorios: {
    src: "/projects/recordatorios.jpg",
    mobile: "/projects/recordatorios-mobile.jpg",
    title: "Recordatorios Élite",
  },
  passwordmanager: {
    src: "/projects/passwordmanager.jpg",
    mobile: "/projects/passwordmanager-mobile.jpg",
    title: "Contras",
  },
  regla: {
    src: "/projects/regla.jpg",
    mobile: "/projects/regla-mobile.jpg",
    title: "Ayudándonos",
  },
  "who-are-ya-backend": {
    src: "/projects/who-are-ya-backend.jpg",
    mobile: "/projects/who-are-ya-backend-mobile.jpg",
    title: "Who Are Ya?",
  },
  nutricion: {
    src: "/projects/nutricion.jpg",
    mobile: "/projects/nutricion-mobile.jpg",
    title: "Alba Rogado",
  },
  deportista: {
    src: "/projects/deportista.jpg",
    mobile: "/projects/deportista-mobile.jpg",
    title: "Mugituzfit",
  },
  eventos: {
    src: "/projects/eventos.jpg",
    mobile: "/projects/eventos-mobile.jpg",
    title: "RAK$ CLUB",
  },
  disenadora: {
    src: "/projects/disenadora.jpg",
    mobile: "/projects/disenadora-mobile.jpg",
    title: "Nayla Aguado",
  },
  tabs: {
    src: "/projects/tabs.jpg",
    mobile: "/projects/tabs-mobile.jpg",
    title: "Tabs & Chords",
  },
};
