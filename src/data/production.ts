export interface Entry {
  year: string;
  where: string;
  title: string;
  text?: string;
}

export interface Group {
  id: string;
  title: string;
  intro?: string;
  entries: Entry[];
}

export const production: Group[] = [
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
];
