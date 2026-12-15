export interface Project {
  name: string;
  organization: string;
  period: string;
  context: string;
  tasks: string[];
  stack: string[];
  result?: string;
  link?: { href: string; label: string };
}

export interface Step {
  title: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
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
  steps: Step[];
  projects: Project[];
  skillGroups: SkillGroup[];
  degrees: Degree[];
  languages: Language[];
}
