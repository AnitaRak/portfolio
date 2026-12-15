import type { Profile } from "@/types/profile";

export const profile: Profile = {
  name: "Anita Rakotoarisoa",
  title: "Développeuse Full-Stack",
  stack: "React / TypeScript, Node.js / NestJS",
  pitch:
    "Développeuse full-stack avec 2 ans d’expérience sur des applications web, mobiles et SaaS, de l’analyse du besoin sur le terrain jusqu’à la mise en production. Master II Informatique.",
  availability:
    "Je recherche un CDI. Disponible immédiatement : Toulouse, télétravail ou mobilité partout en France.",
  email: "anitatantely@gmail.com",
  linkedin: "https://www.linkedin.com/in/anita-rakotoarisoa-941303224",

  location: "Toulouse, télétravail ou mobilité en France",
  portrait: "/anita-rakotoarisoa.jpg",

  about: [
    "Développeuse full-stack avec 2 ans d’expérience et un Master II Informatique de l’Université de La Réunion. J’aime suivre un projet du début à la fin : comprendre le besoin sur le terrain, construire l’API et les interfaces, puis mettre en production.",
    "J’ai travaillé sur une plateforme de livraison solidaire pour un CCAS, un SaaS humanitaire pour une ONG, et des sites et applications à Madagascar. En 2025, Nutr’IA a été Champion National Digital au Festival des Mini-Entreprises.",
  ],

  stats: [
    { value: "2", label: "Années d’expérience" },
    { value: "3", label: "Entreprises" },
    { value: "40", label: "Bénéficiaires pendant le pilote de Mains Solidaires" },
  ],

  experiences: [
    {
      period: "2025–2026",
      role: "Développeuse Full-Stack",
      company: "Deve Consult",
      contract: "Alternance",
      location: "La Réunion",
      tasks: [
        "Mains Solidaires : analyse sur le terrain, API, back-office web, application mobile, déploiement et formation des utilisateurs.",
        "Planora : formulaires métiers, architecture hexagonale, tests d’intégration et revues de code.",
      ],
    },
    {
      period: "2023–2024",
      role: "Développeuse Full-Stack",
      company: "Twen It",
      location: "Antananarivo, Madagascar",
      tasks: [
        "Sites web clients, dont linkystar.com, et back-end d’une application interne de gestion des tâches.",
        "Collecte et traitement de données pour les projets IA des clients.",
      ],
    },
    {
      period: "2022–2023",
      role: "Consultante Développeuse",
      company: "BICI",
      location: "Antananarivo, Madagascar",
      tasks: [
        "Version mobile Android du site Ketrika, connectée à ses API.",
        "Maintenance d’un système de gestion de stock et documentation technique.",
      ],
    },
  ],

  projects: [
    {
      name: "Mains Solidaires",
      image: {
        src: "/projects/mains-solidaires.jpg",
        alt: "La ville de La Possession et l’océan, vus depuis les hauteurs",
        caption: "La Possession, à La Réunion",
        credit: {
          label: "Alexandre Péribé, CC BY-SA 4.0",
          href: "https://commons.wikimedia.org/wiki/File:Roche_Vert-Bouteille_2_-_Paysage_de_l%27%C3%AEle_de_La_R%C3%A9union.jpg",
        },
      },
      organization: "Deve Consult (alternance)",
      period: "2025–2026",
      context: "Plateforme de livraison solidaire et de portage de menus pour le CCAS de La Possession, à La Réunion.",
      tasks: [
        "Analyse des tournées de livraison sur le terrain pour identifier les besoins à digitaliser.",
        "API REST avec authentification par tokens et gestion des rôles.",
        "Back-office web : tableau de bord, suivi en temps réel, gestion des bénéficiaires, des tournées, des livraisons, des menus et des utilisateurs, rapports.",
        "Application mobile des livreurs : aperçu de la journée, choix de la tournée, avancement des livraisons et adresse du prochain bénéficiaire.",
        "Déploiement avec scripts de mise en production automatisés.",
        "Recette utilisateur, formation des utilisateurs et rédaction des manuels.",
      ],
      stack: ["Laravel", "PostgreSQL", "React Native", "Expo", "Next.js", "VPS OVH", "Vercel", "EAS"],
      result:
        "Phase pilote d’un mois et demi sur le terrain, auprès de 4 livreurs et 40 bénéficiaires, menée en parallèle de l’ancien outil (Framaforms) pour valider la fiabilité des données.",
    },
    {
      name: "Nutr’IA",
      image: {
        src: "/projects/spiruline.jpg",
        alt: "Long bassin de culture de spiruline, à l’eau verte, sous une serre",
        caption: "Bassin de spiruline à Argagnon, en France",
        credit: {
          label: "Peter Potrowl, CC BY-SA 4.0",
          href: "https://commons.wikimedia.org/wiki/File:Argagnon_-_Ferme_de_spiruline_-_2.jpg",
        },
      },
      organization: "Festival des Mini-Entreprises",
      period: "2025",
      context:
        "Application mobile basée sur l’IA pour une culture durable de la spiruline, autour de Spiréa, une ferme aquacole de Sainte-Marie, à La Réunion. Conçue par une équipe de 4 : 2 informaticiens et 2 chimistes.",
      tasks: [
        "Conception de la maquette de l’application mobile.",
        "Participation à l’intégration du modèle d’IA de prédiction dans l’application.",
      ],
      stack: [],
      award: "Champion National Digital 2025",
      link: { href: "https://spirea.re/", label: "Découvrir la ferme Spiréa" },
    },
    {
      name: "Planora",
      image: {
        src: "/projects/planora.jpg",
        alt: "Des bénévoles trient des conserves et des cartons de dons",
        caption: "Tri de dons dans une banque alimentaire",
        credit: {
          label: "USEPA, domaine public",
          href: "https://commons.wikimedia.org/wiki/File:November_15,_2012_Volunteers_at_the_Food_Bank_of_Delaware_sort_through_donations._(8266408915).jpg",
        },
      },
      organization: "Deve Consult",
      period: "2025–2026",
      context: "SaaS humanitaire pour une ONG.",
      tasks: [
        "Formulaires métiers dynamiques, validés par des schémas Zod.",
        "Par exemple, la création d’un PPM en 5 étapes : informations, description, pays, budget et calendrier.",
        "Cas d’usage métier en architecture hexagonale, couverts par des tests d’intégration.",
        "Revues de code croisées en équipe.",
      ],
      stack: ["React", "TypeScript", "Node.js", "Zod"],
    },
    {
      name: "Sites clients et outils internes",
      image: {
        src: "/projects/linkystar.jpg",
        alt: "Page d’accueil du site LinkyStar",
        caption: "Page d’accueil de linkystar.com",
      },
      organization: "Twen It, Antananarivo (Madagascar)",
      period: "2023–2024",
      context: "Sites web pour les clients de l’entreprise et application interne de gestion des tâches.",
      tasks: [
        "Sites responsives et optimisés (lazy loading), dont linkystar.com.",
        "Back-end de l’application interne : API REST, calendriers et plannings.",
        "Collecte et traitement de données pour alimenter les projets IA des clients.",
      ],
      stack: ["React", "Node.js", "MySQL"],
      link: { href: "https://linkystar.com/", label: "Voir linkystar.com" },
    },
    {
      name: "Application mobile Ketrika",
      image: {
        src: "/projects/ketrika.jpg",
        alt: "Les toits du marché d’Analakely et les maisons sur la colline",
        caption: "Analakely, à Antananarivo",
        credit: {
          label: "Cactus0625, CC BY-SA 4.0",
          href: "https://commons.wikimedia.org/wiki/File:Analakely_vu_d%27en_haut,_Madagascar_(96126).jpg",
        },
      },
      organization: "BICI, Antananarivo (Madagascar)",
      period: "2022–2023",
      context: "Version mobile du site Ketrika, connectée aux API du site.",
      tasks: [
        "Développement de l’application Android.",
        "Maintenance d’un système de gestion de stock et documentation technique.",
      ],
      stack: ["Android"],
    },
  ],

  skills: [
    { name: "React", category: "Frontend", logo: "/logos/react.svg" },
    { name: "Next.js", category: "Frontend", logo: "/logos/nextjs.svg" },
    { name: "TypeScript", category: "Frontend", logo: "/logos/typescript.svg" },
    { name: "JavaScript", category: "Frontend", logo: "/logos/javascript.svg" },
    { name: "Tailwind", category: "Frontend", logo: "/logos/tailwindcss.svg" },
    { name: "React Native", category: "Mobile", logo: "/logos/react.svg" },
    { name: "Expo", category: "Mobile", logo: "/logos/expo.svg" },
    { name: "Node.js", category: "Backend", logo: "/logos/nodejs.svg" },
    { name: "NestJS", category: "Backend", logo: "/logos/nestjs.svg" },
    { name: "Laravel", category: "Backend", logo: "/logos/laravel.svg" },
    { name: "Java", category: "Projets universitaires", logo: "/logos/java.svg" },
    { name: "PostgreSQL", category: "Base de données", logo: "/logos/postgresql.svg" },
    { name: "MySQL", category: "Base de données", logo: "/logos/mysql.svg" },
    { name: "MongoDB", category: "Base de données", logo: "/logos/mongodb.svg" },
    { name: "Supabase", category: "Base de données", logo: "/logos/supabase.svg" },
    { name: "Prisma", category: "Base de données", logo: "/logos/prisma.svg" },
    { name: "Docker", category: "Outils", logo: "/logos/docker.svg" },
    { name: "Git", category: "Outils", logo: "/logos/git.svg" },
    { name: "Vercel", category: "Outils", logo: "/logos/vercel.svg" },
    { name: "Figma", category: "Outils", logo: "/logos/figma.svg" },
  ],
  otherSkills: [
    "Zustand",
    "React Query",
    "EAS",
    "API REST",
    "Zod",
    "VPS OVH",
    "Jira",
    "Agile",
    "Architecture hexagonale",
    "Tests d’intégration",
    "Revues de code",
    "Recette utilisateur",
  ],

  degrees: [
    {
      title: "Master II Informatique",
      field: "Services Informatiques Connectés et Sécurisés, en alternance",
      school: "Université de La Réunion",
      period: "2025–2026",
    },
    {
      title: "Master I Informatique",
      field: "Ingénierie Informatique",
      school: "Université de La Réunion",
      period: "2024–2025",
    },
    {
      title: "Licence Informatique",
      field: "Option Développement",
      school: "IT-University, Antananarivo",
      period: "2020–2022",
    },
  ],

  languages: [
    { name: "Français", level: "courant" },
    { name: "Malgache", level: "natif" },
    { name: "Anglais", level: "intermédiaire (B2)" },
  ],
};
