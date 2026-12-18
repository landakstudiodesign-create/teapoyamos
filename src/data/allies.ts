import type { Lang } from '../lib/i18n';

export interface Ally {
  name: string;
  short: string;
  relation: string;
}

export interface AllyGroup {
  title: string;
  allies: Ally[];
}

export const allyGroups: Record<Lang, AllyGroup[]> = {
  es: [
    {
      title: 'Universidades y centros de investigación',
      allies: [
        {
          name: 'Universidad Icesi',
          short: 'U. Icesi',
          relation:
            'Acuerdo marco de investigación. Colaboración en proyectos y en trabajos de grado de pregrado y maestría.',
        },
        {
          name: 'Universidad del Valle',
          short: 'Univalle',
          relation:
            'Participación en dos investigaciones del grupo GASTROHNUP: síntomas gastrointestinales en autismo (2019) y relación entre enfermedad celíaca y autismo (2024).',
        },
        {
          name: 'Universidad del Cauca',
          short: 'U. del Cauca',
          relation: 'Coautoría del artículo científico para revista indexada Q2 (2026), junto a la Universidad Icesi.',
        },
        {
          name: 'Pontificia Universidad Javeriana Cali',
          short: 'Javeriana Cali',
          relation: 'Colaboración en proyectos de grado y participación en semilleros de investigación.',
        },
        {
          name: 'Universidad de San Buenaventura',
          short: 'U. San Buenaventura',
          relation: 'Facultad de Ciencias Humanas y Sociales. Participación en encuentros académicos como ponentes.',
        },
        {
          name: 'Universidad Santiago de Cali',
          short: 'U. Santiago de Cali',
          relation: 'Participación en conversatorios sobre inclusión educativa.',
        },
        {
          name: 'Institución Universitaria Antonio José Camacho',
          short: 'UNIAJC',
          relation: 'Colaboración en el desarrollo de prototipos y proyectos de diseño.',
        },
      ],
    },
    {
      title: 'Sector productivo y territorio',
      allies: [
        {
          name: 'Zona Franca del Cauca',
          short: 'Zona Franca del Cauca',
          relation: 'Programa de fortalecimiento de habilidades con el laboratorio Lab ZFC 4.0.',
        },
      ],
    },
    {
      title: 'Organizaciones sociales',
      allies: [
        {
          name: 'Fundación AsesorArte (Buenaventura)',
          short: 'AsesorArte',
          relation: 'Trabajo conjunto con enfoque intercultural y territorial en el Pacífico.',
        },
      ],
    },
    {
      title: 'Instituciones educativas',
      allies: [
        { name: 'Colegio Coomeva', short: 'Colegio Coomeva', relation: 'Implementación del programa Ruta Inclusión.' },
      ],
    },
    {
      title: 'Salud',
      allies: [
        {
          name: 'Clínica Imbanaco y Prevacam Cali',
          short: 'Imbanaco · Prevacam',
          relation: 'Coorganización de la jornada “La importancia de la detección temprana en el autismo”.',
        },
      ],
    },
  ],
  en: [
    {
      title: 'Universities and research centers',
      allies: [
        {
          name: 'Universidad Icesi',
          short: 'U. Icesi',
          relation:
            'Research framework agreement. We work together on projects and on undergraduate and master’s theses.',
        },
        {
          name: 'Universidad del Valle',
          short: 'Univalle',
          relation:
            'We took part in two studies by the GASTROHNUP group: gastrointestinal symptoms in autism (2019) and the link between celiac disease and autism (2024).',
        },
        {
          name: 'Universidad del Cauca',
          short: 'U. del Cauca',
          relation: 'Co-authors, with Universidad Icesi, of a scientific article for a Q2 indexed journal (2026).',
        },
        {
          name: 'Pontificia Universidad Javeriana Cali',
          short: 'Javeriana Cali',
          relation: 'We work together on student theses and take part in student research groups.',
        },
        {
          name: 'Universidad de San Buenaventura',
          short: 'U. San Buenaventura',
          relation: 'Faculty of Human and Social Sciences. We speak at its academic events.',
        },
        {
          name: 'Universidad Santiago de Cali',
          short: 'U. Santiago de Cali',
          relation: 'We take part in panel discussions on inclusive education.',
        },
        {
          name: 'Institución Universitaria Antonio José Camacho',
          short: 'UNIAJC',
          relation: 'We work together on prototypes and design projects.',
        },
      ],
    },
    {
      title: 'Business and community',
      allies: [
        {
          name: 'Zona Franca del Cauca',
          short: 'Zona Franca del Cauca',
          relation: 'Skills-building program with the Lab ZFC 4.0 laboratory.',
        },
      ],
    },
    {
      title: 'Social organizations',
      allies: [
        {
          name: 'Fundación AsesorArte (Buenaventura)',
          short: 'AsesorArte',
          relation: 'Joint work with an intercultural and local focus in Colombia’s Pacific region.',
        },
      ],
    },
    {
      title: 'Schools',
      allies: [
        { name: 'Colegio Coomeva', short: 'Colegio Coomeva', relation: 'Rollout of the Ruta Inclusión program.' },
      ],
    },
    {
      title: 'Health',
      allies: [
        {
          name: 'Clínica Imbanaco y Prevacam Cali',
          short: 'Imbanaco · Prevacam',
          relation: 'Co-organizers of the event “Why early detection of autism matters”.',
        },
      ],
    },
  ],
};

export const allies = (lang: Lang) =>
  allyGroups[lang].flatMap((group) => group.allies.map((ally) => ({ ...ally, group: group.title })));
