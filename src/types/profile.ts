export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  /** Auteur et licence, pour les photos qui ne sont pas de moi. */
  credit?: { label: string; href: string };
}

export interface Project {
  name: string;
  organization: string;
  period: string;
  context: string;
  tasks: string[];
  stack: string[];
  result?: string;
  award?: string;
  link?: { href: string; label: string };
  image?: ProjectImage;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  contract?: string;
  location: string;
  summary: string;
}

export interface Skill {
  name: string;
  category: string;
  /** Chemin du logo dans public/. */
  logo: string;
}

export interface Degree {
  title: string;
  field: string;
  school: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Profile {
  name: string;
  title: string;
  stack: string;
  pitch: string;
  availability: string;
  email: string;
  linkedin: string;
  location: string;
  portrait: string;
  about: string[];
  stats: Stat[];
  experiences: Experience[];
  projects: Project[];
  skills: Skill[];
  otherSkills: string[];
  degrees: Degree[];
  languages: Language[];
}
