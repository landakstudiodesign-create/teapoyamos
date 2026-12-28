import type { ImageMetadata } from 'astro';
import aincuMeeting from '../assets/events/aincu-meeting.jpg';
import careCircle from '../assets/events/care-knowledge-circle.jpg';
import familyBreakfast from '../assets/events/family-breakfast.jpg';
import labTeam from '../assets/events/lab-zfc-team.jpg';
import labWorkshop from '../assets/events/lab-zfc-workshop.jpg';
import lawGroup from '../assets/events/law-2628-group.jpg';
import lawTable from '../assets/events/law-2628-table.jpg';
import lawTalk from '../assets/events/law-2628-talk.jpg';
import usbTalk from '../assets/events/usb-talk.jpg';
import type { Lang } from '../lib/i18n';

interface EventPhoto {
  src: ImageMetadata;
  alt: string;
}

export interface EventSection {
  title: string;
  text?: string;
  items?: { title: string; text: string }[];
  note?: string;
}

export interface EventDetail {
  slug: string;
  sections: EventSection[];
  gallery: EventPhoto[];
}

export interface FoundationEvent {
  kind: 'project' | 'event';
  date: string;
  place: string;
  title: string;
  summary: string;
  photo: EventPhoto;
  /** Shown on the home page. */
  featured?: boolean;
  /** Events with a detail get their own page; the rest only appear in the list. */
  detail?: EventDetail;
}

export type DetailedEvent = FoundationEvent & { detail: EventDetail };

export const hasDetail = (event: FoundationEvent): event is DetailedEvent => event.detail !== undefined;

export const eventMeta = (event: FoundationEvent) => `${event.date} · ${event.place}`;

export const eventHref = (event: FoundationEvent) =>
  `/investigacion/${event.kind === 'project' ? 'proyectos' : 'eventos'}${event.detail ? `/${event.detail.slug}` : ''}`;

const allEvents: Record<Lang, FoundationEvent[]> = {
  es: [
    {
      kind: 'project',
      featured: true,
      date: '15 de diciembre de 2026',
      place: 'Universidad Icesi, Cali',
      title: 'Mesas de trabajo sobre la Ley 2628 de 2026',
      summary:
        'Familias, entidades públicas, organizaciones y universidades se reunieron para pensar cómo aplicar en Cali y el Valle la primera ley nacional de atención integral al autismo.',
      photo: {
        src: lawGroup,
        alt: 'Grupo de participantes de las mesas de trabajo, de pie y sentados frente a una pantalla.',
      },
      detail: {
        slug: 'mesas-ley-2628',
        sections: [
          {
            title: 'Por qué nos reunimos',
            text: 'La Ley 2628 fue sancionada el 26 de agosto de 2026. Ordena a departamentos, distritos y municipios desarrollar su propia política pública y tener en cuenta los aportes de las organizaciones sociales. TEApoyamos, la Fundación AsesorArte y el Grupo de Acciones Públicas (GAPI) de la Universidad Icesi convocaron este primer encuentro para empezar a construirla en la región.',
          },
          {
            title: 'Qué trabajó cada mesa',
            items: [
              {
                title: 'Educación, inclusión y gestión pública',
                text: 'Inclusión escolar, formación docente, empleo, participación, datos y presupuesto.',
              },
              {
                title: 'Salud, bienestar, familia y cuidado',
                text: 'Detección temprana, diagnóstico, rutas de atención, terapias, apoyo a quienes cuidan y paso a la vida adulta.',
              },
            ],
          },
          {
            title: 'Lo que viven las familias',
            text: 'En la jornada presentamos datos de 21 familias de la red.',
            items: [
              { title: '19 de 21', text: 'hogares donde es la madre quien responde por el cuidado.' },
              { title: '10 de 21', text: 'familias que esperan más de tres meses por una terapia o una cita.' },
              {
                title: '16 de 21',
                text: 'personas que ya son adolescentes o jóvenes. Es urgente preparar su vida adulta.',
              },
            ],
            note: 'Es un estudio exploratorio, con datos anónimos de una muestra pequeña. No representa a todas las familias de la ciudad.',
          },
          {
            title: 'En qué coincidieron las dos mesas',
            items: [
              {
                title: 'Una ruta hacia la vida adulta',
                text: 'Que conecte colegio, formación para el trabajo, educación superior, salud y empleo antes de los 18 años.',
              },
              {
                title: 'Entidades que trabajen juntas',
                text: 'Una ruta única que incluya a las EPS, para que las familias no dependan de la tutela.',
              },
              {
                title: 'Una mesa de neurodesarrollo',
                text: 'Dentro del Comité Territorial de Discapacidad, con participación directa de personas autistas.',
              },
              {
                title: 'Datos propios del territorio',
                text: 'Una línea base que junte los registros que ya existen y proteja la información sensible.',
              },
            ],
          },
          {
            title: 'Qué sigue',
            text: 'Con GAPI prepararemos las memorias y un documento público para quienes deciden la política, y convocaremos una segunda sesión de las mesas.',
          },
        ],
        gallery: [
          { src: lawTable, alt: 'Participantes conversando alrededor de una mesa grande.' },
          { src: lawTalk, alt: 'Una persona expone junto a la pantalla mientras el grupo escucha.' },
        ],
      },
    },
    {
      kind: 'event',
      date: '19 de diciembre de 2026',
      place: 'Cali',
      title: 'Primer encuentro del grupo AINCU',
      summary:
        'El primer encuentro presencial del grupo: compartimos perspectivas e intereses y revisamos oportunidades de financiación para proyectos de investigación.',
      photo: { src: aincuMeeting, alt: 'Siete integrantes del grupo AINCU sonríen alrededor de una mesa de madera.' },
      detail: {
        slug: 'encuentro-aincu',
        sections: [
          {
            title: 'Los dos temas principales',
            items: [
              {
                title: 'Construcción de una agenda de investigación',
                text: 'Se discutieron propuestas relacionadas con la Rehabilitación Basada en la Comunidad (RBC), el empoderamiento comunitario, la inclusión social y el fortalecimiento de los sistemas de apoyo para personas con discapacidad y neurodivergencias.',
              },
              {
                title: 'Cuidado, familias y participación comunitaria',
                text: 'Se planteó la necesidad de desarrollar iniciativas integrales para orientar la crianza y el cuidado, fortalecer las redes de apoyo y reconocer las necesidades tanto de las personas con discapacidad como de sus familias y personas cuidadoras.',
              },
            ],
          },
          {
            title: 'En qué avanzamos',
            text: 'También se avanzó en la identificación de oportunidades de financiación y en la definición de compromisos para consolidar el trabajo interdisciplinario del grupo.',
          },
        ],
        gallery: [],
      },
    },
    {
      kind: 'event',
      date: '4 de junio de 2026',
      place: 'Fundación TEApoyamos, Cali',
      title: 'Desayuno de familias',
      summary: 'Una mañana para encontrarnos y recordar que juntas formamos la red que nos sostiene.',
      photo: {
        src: familyBreakfast,
        alt: 'Familias y equipo de TEApoyamos posan de pie junto al pendón de la fundación.',
      },
    },
    {
      kind: 'event',
      featured: true,
      date: 'Octubre de 2025',
      place: 'Cali',
      title: 'Encuentro Saberes del cuidado',
      summary:
        'Quienes cuidan a personas autistas compartieron las estrategias que han creado en casa, en el colegio y en la calle. Es un conocimiento valioso que pocas veces se reconoce.',
      photo: {
        src: careCircle,
        alt: 'Cuidadoras y cuidadores sentados en círculo sobre una colchoneta de colores, con dibujos y hojas.',
      },
    },
    {
      kind: 'event',
      date: '2025',
      place: 'Universidad de San Buenaventura, Cali',
      title: 'II Encuentro entre la Diversidad, la Discapacidad y la Enfermedad',
      summary:
        'Fuimos ponentes en este encuentro académico, con una charla sobre las barreras para la inclusión de estudiantes con autismo.',
      photo: {
        src: usbTalk,
        alt: 'Una ponente habla con micrófono en el escenario de un auditorio, junto a la pantalla del encuentro.',
      },
    },
    {
      kind: 'project',
      featured: true,
      date: 'Octubre a diciembre de 2024',
      place: 'Zona Franca del Cauca',
      title: 'Lab ZFC 4.0: aprender a trabajar en equipo jugando',
      summary:
        'Cuatro sesiones de juego con jóvenes de 10 a 15 años para fortalecer el trabajo en equipo, la comunicación y la autoconfianza.',
      photo: {
        src: labWorkshop,
        alt: 'Un facilitador entrega materiales a un grupo de jóvenes sentados alrededor de una mesa.',
      },
      detail: {
        slug: 'lab-zfc',
        sections: [
          {
            title: 'De qué se trata',
            text: 'Es un programa para el grupo de jóvenes del Lab ZFC 4.0, que apoya la Dirección de Sostenibilidad de la Zona Franca del Cauca. Usamos el Aprendizaje Basado en Juegos: se aprende haciendo, resolviendo retos y sin miedo a equivocarse. Lo diseñó y facilitó el equipo de TEApoyamos junto al psicólogo Luis Abdel Rodríguez.',
          },
          {
            title: 'Las cuatro sesiones',
            items: [
              {
                title: '1. Equipo y empatía',
                text: 'Un juego de deducción para observar, escuchar y construir confianza.',
              },
              {
                title: '2. Expresión y comunicación',
                text: 'Dados con imágenes para inventar historias en grupo y contarlas a los demás.',
              },
              {
                title: '3. Autoconfianza y retos',
                text: 'Construir con Lego un puente resistente, con presupuesto limitado y tareas repartidas.',
              },
              {
                title: '4. En familia',
                text: 'Se invierten los papeles: las y los jóvenes dan las instrucciones y sus familias construyen.',
              },
            ],
          },
          {
            title: 'Cómo es cada sesión',
            text: 'Primero se explica el juego y su propósito. Luego se juega, con una pausa para descansar. Al final el grupo conversa sobre lo que funcionó, lo que fue difícil y cómo usarlo en la vida diaria.',
          },
          {
            title: 'Acompañamiento individual',
            text: 'El programa incluye una segunda parte, con pruebas neuropsicológicas aplicadas de forma individual.',
          },
        ],
        gallery: [{ src: labTeam, alt: 'Seis integrantes del equipo posan bajo el letrero Lab ZFC 4.0.' }],
      },
    },
  ],
  en: [
    {
      kind: 'project',
      featured: true,
      date: 'December 15, 2026',
      place: 'Universidad Icesi, Cali',
      title: 'Working groups on Law 2628 of 2026',
      summary:
        'Families, public bodies, organizations and universities met to discuss how Cali and Valle del Cauca can apply Colombia’s first national law on comprehensive autism care.',
      photo: { src: lawGroup, alt: 'Participants in the working groups, standing and sitting in front of a screen.' },
      detail: {
        slug: 'mesas-ley-2628',
        sections: [
          {
            title: 'Why we met',
            text: 'Law 2628 was signed on August 26, 2026. It requires departments, districts and municipalities to develop their own public policy and to consider the contributions of social organizations. TEApoyamos, Fundación AsesorArte and the Public Actions Group (GAPI) at Universidad Icesi called this first meeting to start building that policy locally.',
          },
          {
            title: 'What each group worked on',
            items: [
              {
                title: 'Education, inclusion and public management',
                text: 'Inclusion at school, teacher training, employment, participation, data and budgets.',
              },
              {
                title: 'Health, well-being, family and care',
                text: 'Early detection, diagnosis, care pathways, therapies, support for caregivers and the move to adult life.',
              },
            ],
          },
          {
            title: 'What families live through',
            text: 'At the meeting we presented data from 21 families in our network.',
            items: [
              { title: '19 of 21', text: 'homes where the mother is the one responsible for care.' },
              { title: '10 of 21', text: 'families who wait more than three months for a therapy or an appointment.' },
              {
                title: '16 of 21',
                text: 'people who are already teenagers or young adults: preparing for adult life is urgent.',
              },
            ],
            note: 'This is an exploratory study with anonymous data from a small sample. It does not represent every family in the city.',
          },
          {
            title: 'Where both groups agreed',
            items: [
              {
                title: 'A path to adult life',
                text: 'Connecting school, job training, higher education, health and employment before the age of 18.',
              },
              {
                title: 'Institutions that work together',
                text: 'A single pathway that includes health insurers, so families do not have to rely on legal action.',
              },
              {
                title: 'A neurodevelopment working group',
                text: 'Within the Territorial Disability Committee, with autistic people taking part directly.',
              },
              {
                title: 'Local data',
                text: 'A baseline that brings existing records together and protects sensitive information.',
              },
            ],
          },
          {
            title: 'What comes next',
            text: 'With GAPI we will prepare the proceedings and a public document for policymakers, and we will call a second session.',
          },
        ],
        gallery: [
          { src: lawTable, alt: 'Participants talking around a large table.' },
          { src: lawTalk, alt: 'A person presents next to the screen while the group listens.' },
        ],
      },
    },
    {
      kind: 'event',
      date: 'December 19, 2026',
      place: 'Cali',
      title: 'First meeting of the AINCU group',
      summary:
        'The group’s first in-person meeting: we shared perspectives and interests and reviewed funding opportunities for research projects.',
      photo: { src: aincuMeeting, alt: 'Seven members of the AINCU group smile around a wooden table.' },
      detail: {
        slug: 'encuentro-aincu',
        sections: [
          {
            title: 'The two main topics',
            items: [
              {
                title: 'Building a research agenda',
                text: 'The group discussed proposals on Community-Based Rehabilitation (CBR), community empowerment, social inclusion and stronger support systems for people with disabilities and neurodivergent people.',
              },
              {
                title: 'Care, families and community participation',
                text: 'The group raised the need for comprehensive initiatives to guide parenting and care, strengthen support networks and recognize the needs of people with disabilities, their families and their caregivers.',
              },
            ],
          },
          {
            title: 'What we moved forward',
            text: 'The group also identified funding opportunities and agreed on commitments to consolidate its interdisciplinary work.',
          },
        ],
        gallery: [],
      },
    },
    {
      kind: 'event',
      date: 'June 4, 2026',
      place: 'TEApoyamos Foundation, Cali',
      title: 'Family breakfast',
      summary: 'A morning to meet and remember that together we are the network that holds us up.',
      photo: { src: familyBreakfast, alt: 'Families and the TEApoyamos team stand next to the foundation’s banner.' },
    },
    {
      kind: 'event',
      featured: true,
      date: 'October 2025',
      place: 'Cali',
      title: 'Knowledge from caregiving',
      summary:
        'People who care for autistic relatives shared the strategies they have created at home, at school and in public places. This valuable knowledge is rarely recognized.',
      photo: {
        src: careCircle,
        alt: 'Caregivers sit in a circle on a colorful mat, with drawings and sheets of paper.',
      },
    },
    {
      kind: 'event',
      date: '2025',
      place: 'Universidad de San Buenaventura, Cali',
      title: 'Second Meeting on Diversity, Disability and Illness',
      summary: 'We spoke at this academic meeting about the barriers to including autistic students.',
      photo: { src: usbTalk, alt: 'A speaker with a microphone on an auditorium stage, next to the event screen.' },
    },
    {
      kind: 'project',
      featured: true,
      date: 'October to December 2024',
      place: 'Zona Franca del Cauca',
      title: 'Lab ZFC 4.0: learning teamwork through play',
      summary:
        'Four game-based sessions with young people aged 10 to 15 to build teamwork, communication and self-confidence.',
      photo: {
        src: labWorkshop,
        alt: 'A facilitator hands out materials to a group of young people sitting around a table.',
      },
      detail: {
        slug: 'lab-zfc',
        sections: [
          {
            title: 'What it is about',
            text: 'This program is for the young people of Lab ZFC 4.0, supported by the Sustainability Department of Zona Franca del Cauca. We use game-based learning: you learn by doing, by solving challenges and without fear of making mistakes. The TEApoyamos team designed and led it with psychologist Luis Abdel Rodríguez.',
          },
          {
            title: 'The four sessions',
            items: [
              { title: '1. Team and empathy', text: 'A deduction game to observe, listen and build trust.' },
              {
                title: '2. Expression and communication',
                text: 'Picture dice to invent stories as a group and tell them to the others.',
              },
              {
                title: '3. Self-confidence and challenges',
                text: 'Building a strong Lego bridge with a limited budget and shared tasks.',
              },
              {
                title: '4. With the family',
                text: 'Roles are reversed: the young people give the instructions and their families build.',
              },
            ],
          },
          {
            title: 'What a session is like',
            text: 'First, the game and its purpose are explained. Then everyone plays, with a break to rest. At the end, the group talks about what worked, what was hard and how to use it in daily life.',
          },
          {
            title: 'Individual support',
            text: 'The program includes a second part, with neuropsychological tests carried out individually.',
          },
        ],
        gallery: [{ src: labTeam, alt: 'Six team members stand under the Lab ZFC 4.0 sign.' }],
      },
    },
  ],
};

export const getEvents = (lang: Lang, kind: FoundationEvent['kind']) =>
  allEvents[lang].filter((event) => event.kind === kind);

export const getFeatured = (lang: Lang) => allEvents[lang].filter((event) => event.featured);

export const getDetailPaths = (kind: FoundationEvent['kind']) =>
  (['es', 'en'] as const).flatMap((lang) =>
    getEvents(lang, kind)
      .filter(hasDetail)
      .map((event) => ({
        params: { lang: lang === 'en' ? 'en' : undefined, slug: event.detail.slug },
        props: { event },
      })),
  );
