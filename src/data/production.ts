import type { Lang } from '../lib/i18n';
import type { IconName } from '../lib/icons';

export interface Entry {
  year: string;
  where: string;
  title: string;
  text?: string;
  href?: string;
}

export interface Group {
  id: string;
  title: string;
  intro?: string;
  entries: Entry[];
}

export interface ResearchModule {
  id: string;
  title: string;
  text: string;
  icon: IconName;
  groups: Group[];
}

const groups: Record<Lang, Group[]> = {
  es: [
    {
      id: 'alianza',
      title: 'Investigación en alianza con universidades',
      entries: [
        {
          year: '2019',
          where: 'Universidad del Valle, grupo GASTROHNUP · Fundación TEApoyamos como entidad participante',
          title: 'Síntomas gastrointestinales en autismo',
          text: 'Primer trabajo conjunto con el grupo de investigación en gastroenterología, hepatología y nutrición pediátrica de la Universidad del Valle, sobre la presencia de síntomas gastrointestinales en personas con autismo. Marcó el inicio de una colaboración que continúa hasta hoy.',
        },
        {
          year: '2024',
          where: 'Universidad del Valle, grupo GASTROHNUP · Fundación TEApoyamos como entidad participante',
          title: 'Relación entre enfermedad celíaca y autismo',
          text: 'Segunda investigación con el mismo grupo, esta vez sobre la relación entre la enfermedad celíaca y el autismo. La Fundación participó aportando vínculo comunitario y acceso a las familias.',
        },
        {
          year: '2026',
          where: 'Con profesoras de la Universidad Icesi y de la Universidad del Cauca',
          title: 'Artículo científico para revista indexada Q2',
          text: 'Escritura y presentación conjunta de un artículo para una revista científica de cuartil 2. Es el primer producto de publicación científica formal en el que participa la Fundación.',
        },
      ],
    },
    {
      id: 'direccion',
      title: 'Dirección de trabajos de grado, en curso',
      intro: 'La Fundación dirige actualmente dos trabajos de grado de maestría en la Universidad Icesi.',
      entries: [
        { year: 'En curso', where: 'Universidad Icesi', title: 'Maestría en Discapacidad' },
        { year: 'En curso', where: 'Universidad Icesi', title: 'Maestría en Educación con énfasis en TIC' },
      ],
    },
    {
      id: 'asesoria',
      title: 'Colaboración y asesoría en trabajos de grado',
      intro:
        'En estos trabajos la Fundación participó como entidad colaboradora y asesora, no como directora. En todos los casos el objeto de investigación surgió de necesidades identificadas por las familias de la red.',
      entries: [
        {
          year: '2025',
          where: 'Universidad Icesi · Pregrado en Psicología',
          title: 'El impacto de la música en el desarrollo de niños con TEA',
        },
        {
          year: '2025',
          where: 'Universidad Icesi · Maestría',
          title: 'Superando barreras cognitivas en el aprendizaje del inglés',
        },
        {
          year: '2025',
          where: 'Pontificia Universidad Javeriana · Pregrado',
          title: 'Texturas inclusivas: experiencia pedagógica',
        },
        {
          year: '2025',
          where: 'I.U. Antonio José Camacho · Pregrado en Diseño',
          title: 'Prototipo de diseño UX/UI para docentes de básica primaria',
        },
      ],
    },
    {
      id: 'propia',
      title: 'Producción propia',
      entries: [
        {
          year: '2025',
          where: 'Tesis de Maestría en Educación, Universidad Icesi · Gina Carmenza Motta Urueta',
          title:
            'Barreras institucionales y personales que obstaculizan la inclusión de niños y adolescentes con autismo en la escuela: análisis de casos en Cali',
          text: 'Investigación sobre las barreras reales, institucionales y personales, que enfrentan los estudiantes con autismo en las aulas de Cali. Es la base técnica de nuestras asesorías en inclusión educativa.',
        },
      ],
    },
    {
      id: 'ponencias',
      title: 'Ponencias y participación en eventos académicos',
      intro:
        'La Fundación ha participado como ponente en encuentros y conversatorios académicos de la región. Entre ellos:',
      entries: [
        {
          year: '2025',
          where: 'Universidad de San Buenaventura',
          title:
            'II Encuentro entre la Diversidad, la Discapacidad y la Enfermedad: Miradas Sensibles desde la Inclusión',
        },
        {
          year: '2024',
          where: 'Universidad Santiago de Cali',
          title: 'Conversatorio “Retos de la Inclusión Educativa de estudiantes con Autismo”',
        },
        { year: '2018', where: 'Universidad Cooperativa de Colombia', title: 'Foro Regional de Capacidad Legal' },
      ],
    },
    {
      id: 'investigacion-propia',
      title: 'Investigaciones propias',
      entries: [
        {
          year: '2026',
          where: 'Investigación propia del CIIS · en curso',
          title: 'Caracterización de las familias de la red TEApoyamos',
          text: 'Desde agosto de 2026 desarrollamos un estudio de caracterización de las familias vinculadas a la red: condiciones socioeconómicas, autonomía de la persona con autismo, composición del hogar, distribución del cuidado, acceso a salud y situación educativa. Es la primera investigación diseñada, aplicada y analizada íntegramente por el CIIS, y produce el tipo de evidencia que hoy no existe en la ciudad: datos propios sobre la población a la que acompañamos.',
        },
      ],
    },
    {
      id: 'apropiacion',
      title: 'Apropiación social del conocimiento',
      intro:
        'No toda nuestra producción es investigación en sentido estricto. Una parte importante del trabajo consiste en llevar el conocimiento a donde hace falta y en conectar a la academia con las necesidades reales de las familias.',
      entries: [
        {
          year: '2023',
          where: 'Universidad Icesi, quinto semestre · TEApoyamos como socia formuladora',
          title: 'Proyecto Integrador, Diseño de Medios Interactivos',
          text: 'La Fundación formuló seis retos de diseño a partir de necesidades reales de las familias de la red, que fueron desarrollados por los estudiantes como producto digital. Un ejercicio de coformulación: los problemas los puso la comunidad, no la academia.',
        },
        {
          year: '2018',
          where: 'Con Clínica Imbanaco y Prevacam-Cali · TEApoyamos como coorganizadora y ponente',
          title: 'La importancia de la detección temprana en el autismo',
          text: 'Jornada de sensibilización y formación dirigida a profesionales de la salud y a familias.',
        },
        {
          year: 'Desde 2017',
          where: 'Fundación TEApoyamos',
          title: 'Conversatorios, jornadas y campañas de sensibilización',
          text: 'Más de treinta actividades de divulgación, formación y sensibilización.',
        },
      ],
    },
    {
      id: 'programas',
      title: 'Programas con componente de evaluación',
      entries: [
        {
          year: 'Oct–dic 2024',
          where: 'Dirección de Sostenibilidad, Zona Franca del Cauca',
          title: 'Programa de fortalecimiento de habilidades de equipo: Lab ZFC 4.0',
          href: '/investigacion/proyectos/lab-zfc',
          text: 'Programa de cuatro sesiones grupales con metodología de Aprendizaje Basado en Juegos y una fase de pruebas neuropsicológicas individualizadas, con jóvenes de 10 a 15 años. Diseñado y facilitado por el equipo de TEApoyamos junto al psicólogo Luis Abdel Rodríguez, experto en aprendizaje basado en juegos.',
        },
        {
          year: '2023',
          where: 'Colegio Coomeva Cauca',
          title: 'Ruta Inclusión',
          text: 'Diagnóstico institucional y acompañamiento en inclusión educativa, con producción de protocolos y formatos propios.',
        },
      ],
    },
  ],
  en: [
    {
      id: 'alianza',
      title: 'Research in partnership with universities',
      entries: [
        {
          year: '2019',
          where: 'Universidad del Valle, GASTROHNUP group · TEApoyamos Foundation as participating organization',
          title: 'Gastrointestinal symptoms in autism',
          text: 'Our first joint study with the pediatric gastroenterology, hepatology and nutrition research group at Universidad del Valle, on gastrointestinal symptoms in autistic people. It was the start of a collaboration that continues today.',
        },
        {
          year: '2024',
          where: 'Universidad del Valle, GASTROHNUP group · TEApoyamos Foundation as participating organization',
          title: 'The relationship between celiac disease and autism',
          text: 'A second study with the same group, this time on the relationship between celiac disease and autism. The Foundation contributed its community ties and access to families.',
        },
        {
          year: '2026',
          where: 'With professors from Universidad Icesi and Universidad del Cauca',
          title: 'Scientific article for a Q2 indexed journal',
          text: 'Co-writing and submitting an article to a second-quartile (Q2) scientific journal. It is the first formal scientific publication the Foundation has taken part in.',
        },
      ],
    },
    {
      id: 'direccion',
      title: 'Supervision of degree projects, in progress',
      intro: 'The Foundation is currently supervising two master’s degree projects at Universidad Icesi.',
      entries: [
        { year: 'In progress', where: 'Universidad Icesi', title: 'Master’s in Disability' },
        { year: 'In progress', where: 'Universidad Icesi', title: 'Master’s in Education with a focus on ICT' },
      ],
    },
    {
      id: 'asesoria',
      title: 'Collaboration and advice on degree projects',
      intro:
        'In these projects the Foundation took part as a collaborating and advising organization, not as supervisor. In every case, the research topic came from needs identified by families in the network.',
      entries: [
        {
          year: '2025',
          where: 'Universidad Icesi · Undergraduate degree in Psychology',
          title: 'El impacto de la música en el desarrollo de niños con TEA',
          text: 'The impact of music on the development of children with ASD.',
        },
        {
          year: '2025',
          where: 'Universidad Icesi · Master’s degree',
          title: 'Superando barreras cognitivas en el aprendizaje del inglés',
          text: 'Overcoming cognitive barriers in learning English.',
        },
        {
          year: '2025',
          where: 'Pontificia Universidad Javeriana · Undergraduate degree',
          title: 'Texturas inclusivas: experiencia pedagógica',
          text: 'Inclusive textures: a teaching experience.',
        },
        {
          year: '2025',
          where: 'I.U. Antonio José Camacho · Undergraduate degree in Design',
          title: 'Prototipo de diseño UX/UI para docentes de básica primaria',
          text: 'A UX/UI design prototype for primary school teachers.',
        },
      ],
    },
    {
      id: 'propia',
      title: 'Our own work',
      entries: [
        {
          year: '2025',
          where: 'Master’s thesis in Education, Universidad Icesi · Gina Carmenza Motta Urueta',
          title:
            'Barreras institucionales y personales que obstaculizan la inclusión de niños y adolescentes con autismo en la escuela: análisis de casos en Cali',
          text: 'Institutional and personal barriers to the inclusion of autistic children and adolescents in school: case analysis in Cali. A study of the real barriers, both institutional and personal, that autistic students face in classrooms in Cali. It is the technical basis of our inclusive education advisory services.',
        },
      ],
    },
    {
      id: 'ponencias',
      title: 'Conference talks and academic events',
      intro: 'The Foundation has been a speaker at academic meetings and panel discussions in the region, including:',
      entries: [
        {
          year: '2025',
          where: 'Universidad de San Buenaventura',
          title:
            'II Encuentro entre la Diversidad, la Discapacidad y la Enfermedad: Miradas Sensibles desde la Inclusión',
          text: '2nd Meeting on Diversity, Disability and Illness: Sensitive Perspectives on Inclusion.',
        },
        {
          year: '2024',
          where: 'Universidad Santiago de Cali',
          title: 'Conversatorio “Retos de la Inclusión Educativa de estudiantes con Autismo”',
          text: 'Panel discussion: challenges in the educational inclusion of autistic students.',
        },
        {
          year: '2018',
          where: 'Universidad Cooperativa de Colombia',
          title: 'Foro Regional de Capacidad Legal',
          text: 'Regional forum on legal capacity.',
        },
      ],
    },
    {
      id: 'investigacion-propia',
      title: 'Our own research',
      entries: [
        {
          year: '2026',
          where: 'CIIS research · in progress',
          title: 'Profile of the families in the TEApoyamos network',
          text: 'Since August 2026 we have been running a study to profile the families in our network: socioeconomic conditions, the autonomy of the autistic person, household makeup, how care is shared, access to health care and school situation. It is the first study designed, carried out and analyzed entirely by the CIIS. It produces a kind of evidence that does not yet exist in the city: our own data on the people we support.',
        },
      ],
    },
    {
      id: 'apropiacion',
      title: 'Sharing knowledge with society',
      intro:
        'Not all of our output is research in the strict sense. An important part of our work is taking knowledge to where it is needed and connecting academia with the real needs of families.',
      entries: [
        {
          year: '2023',
          where: 'Universidad Icesi, fifth semester · TEApoyamos as co-designing partner',
          title: 'Capstone project, Interactive Media Design',
          text: 'The Foundation set six design challenges based on real needs of families in the network. Students developed them into digital products. It was a co-design exercise: the community set the problems, not academia.',
        },
        {
          year: '2018',
          where: 'With Clínica Imbanaco and Prevacam-Cali · TEApoyamos as co-organizer and speaker',
          title: 'La importancia de la detección temprana en el autismo',
          text: 'The importance of early detection in autism. An awareness and training day for health professionals and families.',
        },
        {
          year: 'Since 2017',
          where: 'TEApoyamos Foundation',
          title: 'Panel discussions, workshops and awareness campaigns',
          text: 'More than thirty outreach, training and awareness activities.',
        },
      ],
    },
    {
      id: 'programas',
      title: 'Programs with an evaluation component',
      entries: [
        {
          year: 'Oct–Dec 2024',
          where: 'Sustainability Department, Zona Franca del Cauca',
          title: 'Team skills program: Lab ZFC 4.0',
          href: '/investigacion/proyectos/lab-zfc',
          text: 'A program of four group sessions using Game-Based Learning, plus a phase of individual neuropsychological testing, with young people aged 10 to 15. Designed and run by the TEApoyamos team together with psychologist Luis Abdel Rodríguez, an expert in game-based learning.',
        },
        {
          year: '2023',
          where: 'Colegio Coomeva Cauca',
          title: 'Ruta Inclusión',
          text: 'An institutional assessment and support in inclusive education, including our own protocols and forms.',
        },
      ],
    },
  ],
};

interface ModuleInfo extends Omit<ResearchModule, 'groups'> {
  groupIds: string[];
}

const modules: Record<Lang, ModuleInfo[]> = {
  es: [
    {
      id: 'investigaciones',
      title: 'Investigaciones',
      text: 'Estudios propios y en alianza con universidades.',
      icon: 'flask',
      groupIds: ['investigacion-propia', 'propia', 'alianza'],
    },
    {
      id: 'trabajos-de-grado',
      title: 'Trabajos de grado',
      text: 'Los que dirigimos y los que acompañamos como asesores.',
      icon: 'graduation-cap',
      groupIds: ['direccion', 'asesoria'],
    },
    {
      id: 'divulgacion',
      title: 'Ponencias y divulgación',
      text: 'Conocimiento compartido con la academia y las familias.',
      icon: 'chat-circle-dots',
      groupIds: ['ponencias', 'apropiacion'],
    },
    {
      id: 'programas-evaluados',
      title: 'Programas',
      text: 'Programas con jóvenes y colegios, con evaluación.',
      icon: 'users-three',
      groupIds: ['programas'],
    },
  ],
  en: [
    {
      id: 'investigaciones',
      title: 'Research studies',
      text: 'Our own studies and those done with universities.',
      icon: 'flask',
      groupIds: ['investigacion-propia', 'propia', 'alianza'],
    },
    {
      id: 'trabajos-de-grado',
      title: 'Degree projects',
      text: 'The ones we supervise and the ones we advise.',
      icon: 'graduation-cap',
      groupIds: ['direccion', 'asesoria'],
    },
    {
      id: 'divulgacion',
      title: 'Talks and outreach',
      text: 'Knowledge shared with universities and families.',
      icon: 'chat-circle-dots',
      groupIds: ['ponencias', 'apropiacion'],
    },
    {
      id: 'programas-evaluados',
      title: 'Programs',
      text: 'Programs with young people and schools, with evaluation.',
      icon: 'users-three',
      groupIds: ['programas'],
    },
  ],
};

export const getResearchModules = (lang: Lang): ResearchModule[] =>
  modules[lang].map(({ groupIds, ...info }) => ({
    ...info,
    groups: groupIds.flatMap((id) => groups[lang].filter((group) => group.id === id)),
  }));
