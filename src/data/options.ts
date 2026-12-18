import type { Lang } from '../lib/i18n';

export interface SiteOption {
  id: 'a' | 'b' | 'c';
  label: string;
  name: string;
  idea: string;
  audience: string;
  navigation: string;
  reading: string;
  motion: string;
}

export const options: Record<Lang, SiteOption[]> = {
  es: [
    {
      id: 'a',
      label: 'Opción A',
      name: 'Documento',
      idea: 'Se lee como un informe bien diseñado: capítulos numerados, un índice siempre visible y la trayectoria como línea de tiempo.',
      audience: 'Universidades, MinCiencias, cooperantes y secretarías de educación y salud.',
      navigation: 'Índice lateral fijo que marca en qué capítulo está.',
      reading: 'Lineal, de principio a fin.',
      motion:
        'Barra de progreso de lectura, capítulos que aparecen suavemente y una línea de tiempo que se dibuja al bajar.',
    },
    {
      id: 'b',
      label: 'Opción B',
      name: 'Rutas',
      idea: 'Empieza preguntando quién llega y lo lleva por su camino: familia, docente, profesional o investigador.',
      audience: 'Familias y cuidadores, muchas veces desde el celular y justo después de un diagnóstico.',
      navigation: 'Cuatro tarjetas de perfil y pasos numerados.',
      reading: 'Por tarea: “qué hago ahora”.',
      motion: 'Tarjetas que se elevan al pasar el cursor y un carril de recursos que se desliza a mano, nunca solo.',
    },
    {
      id: 'c',
      label: 'Opción C',
      name: 'Mosaico',
      idea: 'Todo el sitio de un vistazo, ordenado en bloques de distinto tamaño, como un tablero.',
      audience: 'Público general y quien llega desde redes sociales por curiosidad.',
      navigation: 'Rejilla de bloques: cada bloque es una puerta.',
      reading: 'De vistazo, saltando a lo que interesa.',
      motion: 'Los bloques aparecen en una cascada corta al llegar a ellos.',
    },
  ],
  en: [
    {
      id: 'a',
      label: 'Option A',
      name: 'Document',
      idea: 'Reads like a well-designed report: numbered chapters, an always-visible table of contents and the story told as a timeline.',
      audience: 'Universities, MinCiencias, funders and education and health departments.',
      navigation: 'A fixed side index that shows which chapter you are in.',
      reading: 'Linear, from start to finish.',
      motion: 'A reading progress bar, chapters that fade in gently and a timeline that draws itself as you scroll.',
    },
    {
      id: 'b',
      label: 'Option B',
      name: 'Paths',
      idea: 'Starts by asking who is visiting and guides them along their path: family, teacher, professional or researcher.',
      audience: 'Families and caregivers, often on a phone and right after a diagnosis.',
      navigation: 'Four profile cards and numbered steps.',
      reading: 'By task: “what do I do now”.',
      motion: 'Cards that lift on hover and a resource rail you slide by hand, never on its own.',
    },
    {
      id: 'c',
      label: 'Option C',
      name: 'Mosaic',
      idea: 'The whole site at a glance, arranged in blocks of different sizes, like a board.',
      audience: 'The general public and people arriving from social media out of curiosity.',
      navigation: 'A grid of blocks: each block is a door.',
      reading: 'At a glance, jumping to what interests you.',
      motion: 'Blocks appear in a short cascade as you reach them.',
    },
  ],
};
