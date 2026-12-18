export interface Direction {
  id: 'a' | 'b' | 'c';
  letter: string;
  name: string;
  audience: string;
  personality: string;
  leads: string;
  type: string;
  logo: string;
  risk: string;
  swatch: string[];
  palette: { role: string; hex: string; note?: string }[];
}

export const directions: Direction[] = [
  {
    id: 'a',
    letter: 'A',
    name: 'Rigor con calidez',
    audience: 'Universidades, cooperantes, MinCiencias, secretarías de educación y salud.',
    personality: 'Seria, confiable y sobria, con un toque humano.',
    leads: 'El CIIS y la investigación van al frente.',
    type: 'Source Serif 4 en títulos y Source Sans 3 en el texto: una superfamilia del mismo diseñador, sobria y muy legible, con cifras tabulares para fechas y registros.',
    logo: 'Símbolo en tonos de azul petróleo; el multicolor queda como sello. Logotipo en serif.',
    risk: 'Puede sentirse fría para las familias. Se compensa con fotografía real y cálida.',
    swatch: ['#0b3c5d', '#13756a', '#c2412a'],
    palette: [
      { role: 'Primario', hex: '#0B3C5D' },
      { role: 'Secundario (texto)', hex: '#13756A', note: 'Turquesa #1B998B oscurecido: 3.1:1 → 4.9:1' },
      { role: 'Acento / donación', hex: '#C2412A', note: 'Coral #E4572E oscurecido: 3.7:1 → 5.1:1 con texto blanco' },
      { role: 'Fondo', hex: '#F6F1E9' },
      { role: 'Texto', hex: '#1F2933' },
    ],
  },
  {
    id: 'b',
    letter: 'B',
    name: 'Red de familias',
    audience: 'Familias y cuidadores de Cali y el Valle.',
    personality: 'Cercana y acogedora, sin infantilizar.',
    leads: 'El acompañamiento y los recursos van al frente, con accesos por perfil.',
    type: 'Nunito en títulos y Nunito Sans en el texto: la misma familia en versión redondeada y neutra, cálida sin perder legibilidad en textos largos.',
    logo: 'Símbolo con pétalos de color plano, sin degradado. "TEA" en negrita para reforzar el juego de palabras.',
    risk: 'Puede opacar la apuesta investigativa. Se compensa con una franja fija del CIIS en el inicio.',
    swatch: ['#b4532a', '#4a7355', '#e9a623'],
    palette: [
      { role: 'Primario', hex: '#B4532A' },
      { role: 'Secundario (texto)', hex: '#4A7355', note: 'Salvia #5E8C6A oscurecida: 3.7:1 → 5.1:1' },
      { role: 'Acento (superficies)', hex: '#E9A623', note: 'Solo con texto oscuro (6.7:1)' },
      { role: 'Fondo', hex: '#FFF8EF' },
      { role: 'Texto', hex: '#2E2A26' },
    ],
  },
  {
    id: 'c',
    letter: 'C',
    name: 'Espectro',
    audience: 'Todos los públicos, con una marca más distintiva.',
    personality: 'Moderna, luminosa y orgullosa. Neurodiversidad como identidad.',
    leads: 'El símbolo y las cinco áreas, cada una con su color del espectro.',
    type: 'Lexend en títulos y texto: una familia diseñada para mejorar la fluidez de lectura.',
    logo: 'Redibujo vectorial con los cinco colores del espectro. Base para ícono y favicon.',
    risk: 'Muchos colores pueden sobreestimular. Fondo blanco, un color por bloque y modo de baja estimulación.',
    swatch: ['#c2185b', '#6a4c93', '#1982c4', '#0e9594', '#f08a24'],
    palette: [
      { role: 'Magenta · Apóyanos', hex: '#C2185B' },
      { role: 'Violeta · Investigación', hex: '#6A4C93' },
      { role: 'Azul · Inclusión', hex: '#1670A8', note: 'Azul #1982C4 oscurecido: 4.2:1 → 5.4:1' },
      { role: 'Turquesa · Recursos', hex: '#0B7B7A', note: 'Turquesa #0E9594 oscurecido: 3.7:1 → 5.1:1' },
      { role: 'Naranja · Familias', hex: '#F08A24', note: 'Solo con texto oscuro (6.8:1)' },
      { role: 'Texto', hex: '#1A1A2E' },
    ],
  },
];
