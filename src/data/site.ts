export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const site = {
  name: 'Fundación TEApoyamos',
  title: 'Fundación TEApoyamos · Autismo, familias e investigación en Cali',
  description:
    'Organización de familias de Cali creada en 2018. Acompañamos a personas autistas y con otras condiciones del neurodesarrollo y a sus familias, asesoramos la inclusión educativa e investigamos desde el CIIS y el grupo AINCU.',
  email: 'teapoyamos@gmail.com',
  managementEmail: 'gerenciateapoyamos@gmail.com',
  phone: '+57 321 415 3026',
  whatsapp: 'https://wa.me/573214153026',
  location: 'Cali, Valle del Cauca, Colombia',
  donate: 'https://portalpagos.davivienda.com/#/comercio/6415/FUNDACION%20TEAPOYAMOS',
  facebook: 'https://www.facebook.com/TEApoyamosCali',
  instagram: 'https://www.instagram.com/tea.poyamos',
  founded: '15 de marzo de 2018',
} as const;

export const nav: NavLink[] = [
  {
    label: 'Quiénes somos',
    href: '/quienes-somos',
    children: [
      { label: 'Misión y principios', href: '/quienes-somos' },
      { label: 'Historia', href: '/quienes-somos/historia' },
      { label: 'Equipo', href: '/quienes-somos/equipo' },
      { label: 'Aliados y redes', href: '/quienes-somos/aliados' },
    ],
  },
  {
    label: 'Qué hacemos',
    href: '/que-hacemos',
    children: [
      { label: 'Acompañamiento a familias', href: '/que-hacemos/familias' },
      { label: 'Inclusión educativa', href: '/que-hacemos/inclusion-educativa' },
      { label: 'Asesorías', href: '/que-hacemos/asesorias' },
    ],
  },
  {
    label: 'Investigación',
    href: '/investigacion',
    children: [
      { label: 'CIIS', href: '/investigacion' },
      { label: 'Grupo AINCU', href: '/investigacion/aincu' },
      { label: 'Producción y participaciones', href: '/investigacion/produccion' },
      { label: 'Proyectos', href: '/investigacion/proyectos' },
    ],
  },
  {
    label: 'Recursos',
    href: '/recursos',
    children: [
      { label: 'Todos los recursos', href: '/recursos' },
      { label: 'Comunicación CAA', href: '/recursos/comunicacion-caa' },
      { label: 'Comunicación pragmática', href: '/recursos/comunicacion-pragmatica' },
      { label: 'Emociones', href: '/recursos/emociones' },
      { label: 'Situaciones', href: '/recursos/situaciones' },
      { label: 'Estilos de aprendizaje', href: '/recursos/estilos-de-aprendizaje' },
      { label: 'Actividades', href: '/recursos/actividades' },
      { label: 'Material didáctico', href: '/recursos/material-didactico' },
      { label: 'Videos', href: '/recursos/videos' },
      { label: 'Apps', href: '/recursos/apps' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '/contacto' },
];
