export type NavSectionId = 'home' | 'projects' | 'stack' | 'about' | 'contact';

export type TechDomainId =
  | 'backend_and_languages'
  | 'infrastructure_and_devops'
  | 'cybersecurity_and_networking';

export type TechIconKey =
  | 'typescript'
  | 'bun'
  | 'nodejs'
  | 'express'
  | 'python'
  | 'cpp'
  | 'postgresql'
  | 'prisma'
  | 'redis'
  | 'linux'
  | 'proxmox'
  | 'docker'
  | 'nginx'
  | 'cloudflare'
  | 'git'
  | 'burpsuite'
  | 'wireshark'
  | 'wazuh';

export interface TechTileItem {
  name: string;
  domain: TechDomainId;
  domainLabel: string;
  iconKey: TechIconKey;
  rotation: number;
}

export interface TechDomainGroup {
  id: TechDomainId;
  index: string;
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  banner: string;
  url: string | null;
  urlKind?: 'live' | 'repo';
  statusLabel?: string;
  description: string;
  stack: string[];
  featured?: boolean;
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  kind: 'email' | 'github' | 'linkedin' | 'instagram';
}

export interface FocusPillar {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  icon: 'server' | 'shield';
}

export interface PortfolioData {
  identity: {
    fullName: string;
    shortName: string;
    monogram: string;
    avatarUrl?: string;
    role: string;
    headline: string;
    about: string;
    location: string;
    availability: string;
    personalWeb: string;
    personalWebDisplay: string;
  };
  hero: {
    tagline: string;
  };
  highlightMetric: {
    eyebrow: string;
    value: string;
    label: string;
    description: string;
  };
  github: {
    username: string;
    profileUrl: string;
    contributionsApiUrl: string;
    contributionsDocsUrl: string;
  };
  aboutSection: {
    eyebrow: string;
    heading: string;
    greeting: string;
    primaryFocus: string;
    exploring: string;
    pillars: [FocusPillar, FocusPillar];
    statusBarLeft: string;
  };
  projects: ProjectItem[];
  techStack: {
    tiles: TechTileItem[];
    groups: TechDomainGroup[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    email: string;
    socialLinks: SocialLinkItem[];
    footerTagline: string;
  };
}
