export interface Person {
  name: string;
  role: string;
  bio: string;
  researchBio?: string;
  aincu: boolean;
}

export const team: Person[] = [
  {
    name: 'Gina Carmenza Motta Urueta',
    role: 'Directora · Representante legal · Líder del grupo AINCU',
    bio: 'Magíster en Educación (Universidad Icesi). Ingeniera química con especialización en Gerencia Ambiental. Certificada en ADOS-2 y auditora líder ISO 9001. Más de quince años de experiencia previa en gestión de calidad, seguridad y salud en el trabajo y responsabilidad social empresarial en Colombia y Ecuador.',
    researchBio:
      'Magíster en Educación (Universidad Icesi, 2025). Certificada en ADOS-2. Fundadora y directora de la Fundación TEApoyamos. Su investigación de maestría analizó las barreras institucionales y personales que obstaculizan la inclusión de niños y adolescentes con autismo en la escuela, con análisis de casos en Cali.',
    aincu: true,
  },
  {
    name: 'Betsy Tatiana Velásquez Granada',
    role: 'Cofundadora · Coordinadora de comunicaciones · Representante legal suplente',
    bio: 'Profesional en Salud y Seguridad en el Trabajo. Cofundadora de la Fundación y madre de un joven autista de 18 años. Coordina la comunicación institucional de TEApoyamos y el vínculo cotidiano con las familias de la red.',
    aincu: false,
  },
  {
    name: 'Dagnery Muriel',
    role: 'Investigadora',
    bio: 'Fonoaudióloga. Magíster en Educación Especial. Analista de Conducta Certificada (BCBA).',
    aincu: true,
  },
  {
    name: 'Roberto Ocampo',
    role: 'Investigador',
    bio: 'Psicólogo. Magíster en Psicología Cognitiva.',
    aincu: true,
  },
  {
    name: 'Ana Bolena Rodríguez',
    role: 'Investigadora',
    bio: 'Antropóloga, lideresa comunitaria y cuidadora, vinculada a la Fundación AsesorArte de Buenaventura. Aporta la perspectiva intercultural y territorial del Pacífico colombiano.',
    aincu: true,
  },
];
