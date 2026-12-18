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

export const options: SiteOption[] = [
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
];
