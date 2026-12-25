export const profile = {
  greeting: 'Hola, soy Jafet Jimenez',
  role: 'Full Stack Developer',
  headline: 'Construyo software sólido de principio a fin.',
  pitch:
    'Estudiante de Ingeniería en Sistemas en la UNAH, con foco en backend y experiencia complementaria en arquitectura de software y data warehousing.',
  about: [
    'Me interesa el desarrollo Full Stack, con el backend como mi principal fortaleza técnica.',
    'También me atraen la arquitectura de software y la ingeniería de datos.',
    'Mi experiencia práctica viene de proyectos académicos, personales y para mi asociación estudiantil.',
  ],
  focusTitle: 'Actualmente enfocado en Stackbooks',
  focusText:
    'Una plataforma de eBooks para escritores independientes, donde la calidad de lo que escriben habla por ellos.',
  focusBadge: 'En desarrollo',
  links: {
    github: 'https://github.com/YukiFJJV',
    linkedin: 'https://www.linkedin.com/in/jafet-jimenez-176531432/',
    mail: 'mailto:yukidev.fjjv@gmail.com',
  },
} as const;

// Copia tu CV a public/documents/cv.pdf y cambia a '/documents/cv.pdf'.
export const cv: { readonly url: string | null } = { url: null };
