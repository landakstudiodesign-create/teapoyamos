import type { Lang } from '../lib/i18n';

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const site = {
  name: 'Fundación TEApoyamos',
  email: 'teapoyamos@gmail.com',
  managementEmail: 'gerenciateapoyamos@gmail.com',
  phone: '+57 321 415 3026',
  whatsapp: 'https://wa.me/573214153026',
  location: 'Cali, Valle del Cauca, Colombia',
  donate: 'https://portalpagos.davivienda.com/#/comercio/6415/FUNDACION%20TEAPOYAMOS',
  facebook: 'https://www.facebook.com/TEApoyamosCali',
  instagram: 'https://www.instagram.com/tea.poyamos',
} as const;

export const siteText: Record<Lang, { title: string; description: string }> = {
  es: {
    title: 'Fundación TEApoyamos · Autismo, familias e investigación en Cali',
    description:
      'Organización de familias de Cali creada en 2018. Acompañamos a personas autistas y con otras condiciones del neurodesarrollo y a sus familias, asesoramos la inclusión educativa e investigamos desde el CIIS y el grupo AINCU.',
  },
  en: {
    title: 'TEApoyamos Foundation · Autism, families and research in Cali',
    description:
      'A family-led organization founded in Cali in 2018. We support autistic people, people with other neurodevelopmental conditions and their families, advise schools on inclusive education and conduct research through CIIS and the AINCU group.',
  },
};

export const nav: Record<Lang, NavLink[]> = {
  es: [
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
        { label: 'Proyectos y eventos', href: '/investigacion/proyectos' },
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
  ],
  en: [
    {
      label: 'About us',
      href: '/quienes-somos',
      children: [
        { label: 'Mission and principles', href: '/quienes-somos' },
        { label: 'History', href: '/quienes-somos/historia' },
        { label: 'Team', href: '/quienes-somos/equipo' },
        { label: 'Allies and networks', href: '/quienes-somos/aliados' },
      ],
    },
    {
      label: 'What we do',
      href: '/que-hacemos',
      children: [
        { label: 'Family support', href: '/que-hacemos/familias' },
        { label: 'Inclusive education', href: '/que-hacemos/inclusion-educativa' },
        { label: 'Consulting', href: '/que-hacemos/asesorias' },
      ],
    },
    {
      label: 'Research',
      href: '/investigacion',
      children: [
        { label: 'CIIS', href: '/investigacion' },
        { label: 'Grupo AINCU', href: '/investigacion/aincu' },
        { label: 'Publications and talks', href: '/investigacion/produccion' },
        { label: 'Projects and events', href: '/investigacion/proyectos' },
      ],
    },
    {
      label: 'Resources',
      href: '/recursos',
      children: [
        { label: 'All resources', href: '/recursos' },
        { label: 'AAC communication', href: '/recursos/comunicacion-caa' },
        { label: 'Pragmatic communication', href: '/recursos/comunicacion-pragmatica' },
        { label: 'Emotions', href: '/recursos/emociones' },
        { label: 'Social situations', href: '/recursos/situaciones' },
        { label: 'Learning styles', href: '/recursos/estilos-de-aprendizaje' },
        { label: 'Activities', href: '/recursos/actividades' },
        { label: 'Teaching materials', href: '/recursos/material-didactico' },
        { label: 'Videos', href: '/recursos/videos' },
        { label: 'Apps', href: '/recursos/apps' },
      ],
    },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contacto' },
  ],
};
