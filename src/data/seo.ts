import type { Lang } from '../lib/i18n';

export interface SeoText {
  title?: string;
  description?: string;
}

export const seo: Record<Lang, Record<string, SeoText>> = {
  es: {
    '/': {
      description:
        'Fundación de familias en Cali. Acompañamos a personas autistas y a sus familias, asesoramos la inclusión educativa e investigamos sobre autismo.',
    },
    '/apoyanos': {
      description:
        'Somos familias sin ánimo de lucro. Tu aporte sostiene la orientación a familias, la formación docente y la investigación con la comunidad.',
    },
    '/contacto': {
      title: 'Contacto',
      description:
        'Escríbele a la Fundación TEApoyamos en Cali. Respondemos a familias, colegios, profesionales e instituciones por WhatsApp y correo.',
    },
    '/que-hacemos': {
      description:
        'Acompañamos a familias, formamos e investigamos sobre autismo en Cali. Siempre desde el derecho y no desde la caridad.',
    },
    '/que-hacemos/familias': {
      title: 'Autismo: apoyo a familias',
      description:
        'Orientación sobre derechos, acompañamiento en el PIAR y mediación con el colegio para personas autistas y sus familias, a lo largo de toda la vida.',
    },
    '/que-hacemos/inclusion-educativa': {
      title: 'Autismo e inclusión educativa',
      description:
        'Asesoría en inclusión educativa para colegios, docentes y familias, basada en investigación propia sobre autismo en las aulas de Cali y el Valle.',
    },
    '/que-hacemos/asesorias': {
      title: 'Asesorías sobre autismo en Cali',
      description:
        'Asesorías para familias, colegios y profesionales que quieren pasar de la buena intención a la práctica en la inclusión de personas autistas.',
    },
    '/quienes-somos': {
      description:
        'TEApoyamos es una fundación sin ánimo de lucro creada en Cali en 2018 por familias de personas con autismo. Hoy acompaña, forma e investiga.',
    },
    '/quienes-somos/historia': { title: 'Nuestra historia' },
    '/quienes-somos/equipo': {
      title: 'Nuestro equipo',
      description:
        'Conoce a las personas que hacen la Fundación TEApoyamos: familias, profesionales e investigadores que trabajan por la inclusión en Cali.',
    },
    '/quienes-somos/aliados': {
      description:
        'Universidades, entidades y redes con las que la Fundación TEApoyamos construye proyectos de investigación, trabajos de grado y eventos académicos.',
    },
    '/investigacion': {
      title: 'CIIS: investigación sobre autismo',
      description:
        'El CIIS TEApoyamos investiga sobre autismo, neurodiversidad, comunicación aumentativa e inclusión educativa y laboral junto a universidades.',
    },
    '/investigacion/aincu': {
      description:
        'AINCU es el grupo de investigación del CIIS TEApoyamos, creado en octubre de 2023 y registrado en GrupLAC, del Sistema Nacional de Ciencia.',
    },
    '/investigacion/produccion': {
      title: 'Producción y participaciones',
      description:
        'Investigaciones sobre autismo e inclusión en las que ha participado la Fundación TEApoyamos con universidades, grupos y estudiantes.',
    },
    '/investigacion/proyectos': {
      description:
        'Proyectos de la Fundación TEApoyamos: las mesas de trabajo sobre la Ley 2628 de autismo y el programa Lab ZFC 4.0 con jóvenes.',
    },
    '/investigacion/eventos': {
      description:
        'Encuentros de la Fundación TEApoyamos en Cali: desayuno de familias, grupo AINCU, Saberes del cuidado y eventos académicos.',
    },
    '/investigacion/proyectos/lab-zfc': { title: 'Lab ZFC 4.0: trabajo en equipo y juego' },
    '/investigacion/proyectos/mesas-ley-2628': {
      title: 'Ley 2628 de autismo: mesas de trabajo',
      description:
        'Familias, entidades, organizaciones y academia pensaron juntas cómo aplicar en Cali y el Valle la Ley 2628 de 2026, de atención integral al autismo.',
    },
    '/recursos': {
      title: 'Recursos sobre autismo',
      description:
        'Actividades, materiales, videos y apps para trabajar en casa la comunicación, la motricidad y las habilidades sociales de niños y jóvenes con TEA.',
    },
    '/recursos/comunicacion-caa': { title: 'Comunicación aumentativa (CAA)' },
    '/recursos/comunicacion-pragmatica': {
      description:
        'Qué es la comunicación pragmática y cómo ayuda a descubrir los sentidos implícitos, ocultos o equívocos de lo que decimos.',
    },
    '/recursos/emociones': {
      title: 'Reconocer las emociones',
      description:
        'Recurso visual para que niños, niñas y jóvenes con autismo aprendan a reconocer y nombrar las emociones en casa o en el colegio.',
    },
    '/recursos/situaciones': {
      description:
        'Imágenes y videos de situaciones cotidianas para identificar lo que sentimos y descubrir estrategias prácticas para manejarlo.',
    },
    '/recursos/actividades': {
      title: 'Actividades para hacer en casa',
      description:
        'Actividades para crear buenos hábitos, moverse y fortalecer las habilidades comunicativas y sociales de niños, niñas y jóvenes.',
    },
    '/recursos/material-didactico': {
      description:
        'Materiales didácticos hechos con recursos del medio para clasificar, comparar, identificar propiedades y resolver problemas jugando.',
    },
    '/recursos/videos': { title: 'Videos educativos' },
    '/recursos/apps': {
      description:
        'Aplicaciones gratuitas y pagas para que niños, niñas y jóvenes disfruten del proceso de aprendizaje por medio de la tecnología.',
    },
    '/blog/autorregulacion': { title: 'Autorregulación y conductas' },
    '/blog/comunicacion-alternativa-caa': {
      title: 'Dos alternativas de comunicación',
      description:
        'Dos alternativas para apoyar a las personas con Trastorno del Espectro Autista (TEA) en su comunicación y sus relaciones con el entorno.',
    },
    '/blog/duelo-diagnostico': { title: 'El duelo tras el diagnóstico de TEA' },
    '/blog/leyes-y-decretos': {
      title: 'Leyes sobre autismo y discapacidad',
      description:
        'Leyes y decretos colombianos de salud y educación que mencionan a las personas con discapacidad y autismo, con orientación sobre la tutela.',
    },
    '/blog/nace-el-ciis': {
      title: 'Nace el CIIS TEApoyamos',
      description:
        'La Fundación TEApoyamos crea su Centro de Investigación e Innovación Social tras más de siete años de trabajo con las familias caleñas.',
    },
    '/blog/preguntas-frecuentes': {
      title: 'Autismo: preguntas frecuentes',
      description:
        'Cinco videos sobre signos de alarma del autismo, M-CHAT, intervención terapéutica, ruta de diagnóstico y certificado de discapacidad.',
    },
    '/blog/protocolo-clinico-tea': {
      title: 'Signos de alarma y diagnóstico de TEA',
      description:
        'Signos de alarma del autismo por edad, según el protocolo clínico colombiano de 2015, y los pasos recomendados para confirmar un diagnóstico.',
    },
  },
  en: {
    '/': {
      description:
        'A family-led foundation in Cali, Colombia. We support autistic people and their families, advise schools on inclusion and research autism.',
    },
    '/contacto': {
      title: 'Contact',
      description:
        'Write to the TEApoyamos Foundation in Cali, Colombia. We answer families, schools, professionals and institutions by WhatsApp and email.',
    },
    '/que-hacemos': {
      description:
        'We support families, provide training and research autism in Cali, Colombia. We always work from rights, not from charity.',
    },
    '/que-hacemos/familias': {
      title: 'Autism support for families',
      description:
        'Guidance on rights, support with the PIAR and mediation with the school for autistic people and their families, at every stage of life.',
    },
    '/que-hacemos/inclusion-educativa': {
      title: 'Autism and inclusive education',
      description:
        'Inclusive education advice for schools, teachers and families, based on our own research into autism in classrooms in Cali and Valle del Cauca.',
    },
    '/que-hacemos/asesorias': {
      title: 'Autism advisory services in Cali',
      description:
        'Advice for families, schools and professionals who want to turn good intentions into real practice when including autistic people.',
    },
    '/quienes-somos': {
      description:
        'TEApoyamos is a non-profit started in Cali, Colombia, in 2018 by families of autistic people. Today it supports families, trains and researches.',
    },
    '/quienes-somos/equipo': {
      title: 'Our team',
      description:
        'Meet the people behind the TEApoyamos Foundation: families, professionals and researchers working for inclusion in Cali, Colombia.',
    },
    '/quienes-somos/aliados': {
      description:
        'Universities, organizations and networks that work with the TEApoyamos Foundation on research projects, theses and academic events.',
    },
    '/investigacion': {
      title: 'CIIS: autism research in Cali',
      description:
        'The CIIS TEApoyamos researches autism, neurodiversity, augmentative communication and inclusion in education and work with universities.',
    },
    '/investigacion/aincu': {
      description:
        'AINCU is the research group of CIIS TEApoyamos, created in October 2023 and registered on GrupLAC, Colombia’s national research platform.',
    },
    '/investigacion/produccion': {
      description:
        'Research on autism and inclusion that the TEApoyamos Foundation has taken part in with universities, research groups and students.',
    },
    '/investigacion/proyectos': {
      description:
        'TEApoyamos Foundation projects: the working groups on Colombia’s autism law and the Lab ZFC 4.0 program with young people.',
    },
    '/investigacion/eventos': {
      description:
        'TEApoyamos Foundation meetings in Cali: family breakfast, AINCU research group, knowledge from caregiving and academic events.',
    },
    '/investigacion/proyectos/lab-zfc': { title: 'Lab ZFC 4.0: teamwork through play' },
    '/investigacion/proyectos/mesas-ley-2628': {
      title: 'Colombia’s autism law: working groups',
      description:
        'Families, public bodies, organizations and universities discussed how Cali and Valle del Cauca can apply Law 2628 of 2026 on autism care.',
    },
    '/recursos': { title: 'Autism resources for families' },
    '/recursos/comunicacion-caa': { title: 'Augmentative communication (AAC)' },
    '/recursos/comunicacion-pragmatica': {
      description:
        'What pragmatic communication is and how it helps us find the implied, hidden or ambiguous meanings in what we say.',
    },
    '/recursos/emociones': {
      description:
        'A visual resource to help autistic children and young people learn to recognize and name emotions at home or at school.',
    },
    '/recursos/situaciones': {
      description:
        'Pictures and videos of everyday situations to help you name what you feel and find practical ways to handle it.',
    },
    '/recursos/actividades': {
      title: 'Activities to do at home',
      description:
        'Activities to build good habits, stay active and strengthen the communication and social skills of children and young people.',
    },
    '/recursos/material-didactico': {
      description:
        'Learning materials made from everyday things that help children sort, compare, spot properties and solve problems through play.',
    },
    '/recursos/videos': { title: 'Educational videos' },
    '/blog/autorregulacion': { title: 'Self-regulation and behaviors' },
    '/blog/comunicacion-alternativa-caa': {
      title: 'Two communication options',
      description:
        'Two options to support people with Autism Spectrum Disorder (ASD) in their communication and their relationships with others.',
    },
    '/blog/duelo-diagnostico': { title: 'Grief after an autism diagnosis' },
    '/blog/leyes-y-decretos': {
      title: 'Autism and disability laws in Colombia',
      description:
        'Colombian health and education laws that mention people with disabilities and autistic people, with guidance on the acción de tutela.',
    },
    '/blog/nace-el-ciis': {
      title: 'Introducing the CIIS TEApoyamos',
      description:
        'The TEApoyamos Foundation creates its Center for Research and Social Innovation after more than seven years of work with families in Cali.',
    },
    '/blog/preguntas-frecuentes': {
      title: 'Autism: frequently asked questions',
      description:
        'Five videos on the early warning signs of autism, the M-CHAT, therapeutic intervention, the path to diagnosis and the disability certificate.',
    },
    '/blog/protocolo-clinico-tea': {
      title: 'Autism warning signs and diagnosis',
      description:
        'Warning signs of autism by age, from Colombia’s 2015 clinical protocol, and the recommended steps to confirm a diagnosis.',
    },
  },
};
