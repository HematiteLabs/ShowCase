export type ProjectCategory = "client" | "own";

export type PortfolioProject = {
  id: string;
  name: string;
  url: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  category: ProjectCategory;
};

export type SiteContent = {
  brandName: string;
  logoUrl: string;
  socialGitHub: string;
  socialInstagram: string;
  socialFacebook: string;
  socialX: string;
  socialHeading: string;
  socialDescription: string;
  navProjects: string;
  navContact: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsDescription: string;
  clientWorkTitle: string;
  ownProjectsTitle: string;
  clientBadgeLabel: string;
  ownBadgeLabel: string;
  projectVisitLabel: string;
  projectsEmptyTitle: string;
  projectsEmptyDescription: string;
  contactEyebrow: string;
  contactTitle: string;
  contactDescription: string;
  contactButtonText: string;
  contactEmail: string;
  footerTagline: string;
  footerOwnerAccess: string;
};

export const DEFAULT_CONTENT: SiteContent = {
  brandName: "HematiteLabs",
  logoUrl: "/hematite-mark.svg",
  socialGitHub: "https://github.com/HematiteLabs",
  socialInstagram: "https://www.instagram.com/hematitelabs/",
  socialFacebook: "https://www.facebook.com/hematitelabs",
  socialX: "https://x.com/hematitelabs",
  socialHeading: "Find us across the web.",
  socialDescription: "Our work, ideas and studio updates — every channel in one place.",
  navProjects: "Work",
  navContact: "Contact",
  heroEyebrow: "Independent Digital Studio · HematiteLabs",
  heroTitle: "Ideas forged into digital experiences.",
  heroSubtitle: "We build purposeful digital products, distinctive brands, and thoughtful interfaces — with precision in every detail.",
  heroPrimaryCta: "Explore work",
  heroSecondaryCta: "Get in touch",
  projectsEyebrow: "Selected Work",
  projectsTitle: "Projects & Case Studies",
  projectsDescription: "A curated showcase of client collaborations and internal studio ventures.",
  clientWorkTitle: "Client Work",
  ownProjectsTitle: "Personal Projects",
  clientBadgeLabel: "Client Work",
  ownBadgeLabel: "Studio Project",
  projectVisitLabel: "Visit live site",
  projectsEmptyTitle: "New work arriving soon",
  projectsEmptyDescription: "We are currently updating our case studies. Reach out directly for recent samples.",
  contactEyebrow: "Start a Conversation",
  contactTitle: "Have a project in mind?",
  contactDescription: "Let's collaborate to turn your idea into a refined, high-performing product.",
  contactButtonText: "Send an email",
  contactEmail: "hematitelabs@outlook.com",
  footerTagline: "Designed & engineered by HematiteLabs.",
  footerOwnerAccess: "Owner access",
};

export const CONTENT_FIELDS: { key: keyof SiteContent; label: string; multiline?: boolean }[] = [
  { key: "brandName", label: "Brand name" },
  { key: "logoUrl", label: "Brand logo (direct image URL)" },
  { key: "socialGitHub", label: "GitHub URL" },
  { key: "socialInstagram", label: "Instagram URL" },
  { key: "socialFacebook", label: "Facebook URL" },
  { key: "socialX", label: "X URL" },
  { key: "socialHeading", label: "Social section heading" },
  { key: "socialDescription", label: "Social section description", multiline: true },
  { key: "navProjects", label: "Navigation: Work" },
  { key: "navContact", label: "Navigation: Contact" },
  { key: "heroEyebrow", label: "Hero eyebrow" },
  { key: "heroTitle", label: "Hero title" },
  { key: "heroSubtitle", label: "Hero subtitle", multiline: true },
  { key: "heroPrimaryCta", label: "Hero primary button" },
  { key: "heroSecondaryCta", label: "Hero secondary link" },
  { key: "projectsEyebrow", label: "Work section eyebrow" },
  { key: "projectsTitle", label: "Work section title" },
  { key: "projectsDescription", label: "Work section description", multiline: true },
  { key: "clientWorkTitle", label: "Client work section heading" },
  { key: "ownProjectsTitle", label: "Personal projects section heading" },
  { key: "clientBadgeLabel", label: "Client work card badge" },
  { key: "ownBadgeLabel", label: "Personal project card badge" },
  { key: "projectVisitLabel", label: "Project visit label" },
  { key: "projectsEmptyTitle", label: "Empty state title" },
  { key: "projectsEmptyDescription", label: "Empty state description", multiline: true },
  { key: "contactEyebrow", label: "Contact eyebrow" },
  { key: "contactTitle", label: "Contact title" },
  { key: "contactDescription", label: "Contact description", multiline: true },
  { key: "contactButtonText", label: "Contact button text" },
  { key: "contactEmail", label: "Contact email" },
  { key: "footerTagline", label: "Footer tagline" },
  { key: "footerOwnerAccess", label: "Footer owner access label" },
];
