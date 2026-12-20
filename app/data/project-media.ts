/**
 * Captures of the published projects, taken inside each app; see
 * docs/PROJECT-MEDIA.md for how each one was made. `mobile` is the same
 * screen at phone width, shown on phones.
 */
export type ProjectMedia = { src: string; mobile?: string; title: string };

export const PROJECT_MEDIA: Record<string, ProjectMedia> = {
  "ana-peluquera": {
    src: "/projects/ana-peluquera.jpg",
    mobile: "/projects/ana-peluquera-mobile.jpg",
    title: "Salón de belleza",
  },
  recordatorios: {
    src: "/projects/recordatorios.jpg",
    mobile: "/projects/recordatorios-mobile.jpg",
    title: "Recordatorios",
  },
  passwordmanager: {
    src: "/projects/passwordmanager.jpg",
    mobile: "/projects/passwordmanager-mobile.jpg",
    title: "Password Vault",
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
};
