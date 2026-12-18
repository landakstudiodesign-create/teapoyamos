import type { Lang } from '../lib/i18n';

export interface Person {
  name: string;
  role: string;
  bio: string;
  researchBio?: string;
  aincu: boolean;
}

export const team: Record<Lang, Person[]> = {
  es: [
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
  ],
  en: [
    {
      name: 'Gina Carmenza Motta Urueta',
      role: 'Director · Legal representative · Leader of the AINCU group',
      bio: 'Master’s in Education (Universidad Icesi). Chemical engineer with a specialization in Environmental Management. ADOS-2 certified and ISO 9001 lead auditor. Over fifteen years of prior experience in quality management, occupational health and safety, and corporate social responsibility in Colombia and Ecuador.',
      researchBio:
        'Master’s in Education (Universidad Icesi, 2025). ADOS-2 certified. Founder and director of the TEApoyamos Foundation. Her master’s research looked at the institutional and personal barriers that keep autistic children and teenagers from being included at school, with case studies in Cali.',
      aincu: true,
    },
    {
      name: 'Betsy Tatiana Velásquez Granada',
      role: 'Co-founder · Communications coordinator · Alternate legal representative',
      bio: 'Occupational health and safety professional. Co-founder of the Foundation and mother of an 18-year-old autistic young man. She coordinates TEApoyamos’ communications and the day-to-day contact with the families in the network.',
      aincu: false,
    },
    {
      name: 'Dagnery Muriel',
      role: 'Researcher',
      bio: 'Speech and language therapist. Master’s in Special Education. Board Certified Behavior Analyst (BCBA).',
      aincu: true,
    },
    {
      name: 'Roberto Ocampo',
      role: 'Researcher',
      bio: 'Psychologist. Master’s in Cognitive Psychology.',
      aincu: true,
    },
    {
      name: 'Ana Bolena Rodríguez',
      role: 'Researcher',
      bio: 'Anthropologist, community leader and caregiver, working with the AsesorArte Foundation in Buenaventura. She brings an intercultural and local perspective from Colombia’s Pacific region.',
      aincu: true,
    },
  ],
};
