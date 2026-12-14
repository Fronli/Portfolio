import rawData from '../../data.json';
import { appEnv } from '../config/env';
import type { PortfolioData } from '../types/portfolio';

/**
 * Resolve local project banners under `/src/public/*` via Vite's eager glob
 * so existing images bundle cleanly in both `dev` and `build`, while missing
 * files return `undefined` (triggering a clean monochrome fallback with zero 404s).
 */
const bundledPublicAssets = import.meta.glob<string>(
  '/src/public/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, import: 'default' }
);

export function resolveBannerAsset(bannerPath: string): string | undefined {
  if (!bannerPath) return undefined;
  if (bannerPath.startsWith('http://') || bannerPath.startsWith('https://')) {
    return bannerPath;
  }
  return bundledPublicAssets[bannerPath];
}

export const portfolioData: PortfolioData = {
  identity: {
    fullName: rawData.full_name,
    shortName: rawData.short_name,
    monogram: 'FI',
    avatarUrl: resolveBannerAsset(rawData.avatar),
    role: rawData.role,
    headline: rawData.headline,
    about: rawData.about,
    location: rawData.location,
    availability: rawData.availability,
    personalWeb: appEnv.siteUrl,
    personalWebDisplay: appEnv.siteDisplay,
  },

  hero: {
    tagline: 'BACKEND. INFRASTRUCTURE. SECURITY.',
  },

  highlightMetric: {
    eyebrow: 'FEATURED WORK',
    value: '03',
    label: 'CORE ENGINEERING BUILDS',
    description:
      'Self-hosted Proxmox virtualization, full-stack TypeScript ticketing, and low-level C memory management.',
  },

  github: {
    username: appEnv.githubUsername,
    profileUrl: appEnv.githubUrl,
    contributionsApiUrl: appEnv.githubContributionsApiUrl,
    contributionsDocsUrl: appEnv.githubContributionsDocsUrl,
  },

  aboutSection: {
    eyebrow: 'BEYOND THE CODE',
    heading: 'Engineering reliable backends and resilient self-hosted infrastructure',
    // Single emoji permitted by taste_design_system_guide.md (Section 2, Rule 4)
    greeting: 'Hey there! 👋',
    primaryFocus: 'Backend, Infrastructure & DevOps',
    exploring: 'Offensive Cybersecurity & CTF',
    pillars: [
      {
        eyebrow: 'BACKEND & INFRASTRUCTURE',
        title: 'Modular APIs & Self-Hosted Systems',
        description:
          'Building structured TypeScript and PostgreSQL services deployed cleanly across Docker, Nginx, and isolated Proxmox VE containers.',
        highlights: [
          '01 / TypeScript, Bun, Node.js, Express.js, PostgreSQL & Redis',
          '02 / Proxmox VE LXC orchestration & containerized workloads',
          '03 / Cloudflare Tunnel, Zero Trust & Nginx Proxy Manager',
        ],
        icon: 'server',
      },
      {
        eyebrow: 'OFFENSIVE SECURITY',
        title: 'Security Mindset Through Practice',
        description:
          'Sharpening offensive and network security fundamentals via Capture The Flag challenges, web exploitation labs, and traffic inspection.',
        highlights: [
          '01 / Web Exploitation labs on Hack The Box & PortSwigger',
          '02 / Traffic & request analysis with Burp Suite, Wireshark & tcpdump',
          '03 / Host monitoring with Wazuh SIEM & headless Kali Linux labs',
        ],
        icon: 'shield',
      },
    ],
    statusBarLeft: 'ALWAYS LEARNING / ALWAYS BUILDING',
  },

  projects: [
    {
      id: 'proxmox-homelab',
      title: rawData.project_1,
      category: rawData.project_1_category,
      banner: rawData.project_1_banner,
      url: appEnv.projectUrls.homelab,
      statusLabel: 'SELF-HOSTED INFRASTRUCTURE',
      description: rawData.project_1_explaination,
      stack: rawData.project_1_stack,
      featured: true,
    },
    {
      id: 'ticketa',
      title: rawData.project_2,
      category: rawData.project_2_category,
      banner: rawData.project_2_banner,
      url: appEnv.projectUrls.ticketa,
      urlKind: 'live',
      description: rawData.project_2_explaination,
      stack: rawData.project_2_stack,
    },
    {
      id: 'simple-heap-allocator',
      title: rawData.project_3,
      category: rawData.project_3_category,
      banner: rawData.project_3_banner,
      url: appEnv.projectUrls.heap,
      urlKind: 'repo',
      description: rawData.project_3_explaination,
      stack: rawData.project_3_stack,
    },
  ],

  techStack: {
    tiles: [
      {
        name: 'TypeScript',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'typescript',
        rotation: -5,
      },
      {
        name: 'Bun',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'bun',
        rotation: 4,
      },
      {
        name: 'Node.js',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'nodejs',
        rotation: -3,
      },
      {
        name: 'Express.js',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'express',
        rotation: 5,
      },
      {
        name: 'Python',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'python',
        rotation: -4,
      },
      {
        name: 'C / C++',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'cpp',
        rotation: 3,
      },
      {
        name: 'PostgreSQL',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'postgresql',
        rotation: -6,
      },
      {
        name: 'Prisma & Drizzle',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'prisma',
        rotation: 5,
      },
      {
        name: 'Redis',
        domain: 'backend_and_languages',
        domainLabel: 'Backend',
        iconKey: 'redis',
        rotation: -3,
      },
      {
        name: 'Linux',
        domain: 'infrastructure_and_devops',
        domainLabel: 'Infra & DevOps',
        iconKey: 'linux',
        rotation: 4,
      },
      {
        name: 'Proxmox VE',
        domain: 'infrastructure_and_devops',
        domainLabel: 'Infra & DevOps',
        iconKey: 'proxmox',
        rotation: -5,
      },
      {
        name: 'Docker',
        domain: 'infrastructure_and_devops',
        domainLabel: 'Infra & DevOps',
        iconKey: 'docker',
        rotation: 6,
      },
      {
        name: 'Nginx',
        domain: 'infrastructure_and_devops',
        domainLabel: 'Infra & DevOps',
        iconKey: 'nginx',
        rotation: -4,
      },
      {
        name: 'Cloudflare',
        domain: 'infrastructure_and_devops',
        domainLabel: 'Infra & DevOps',
        iconKey: 'cloudflare',
        rotation: 3,
      },
      {
        name: 'Git & Actions',
        domain: 'infrastructure_and_devops',
        domainLabel: 'Infra & DevOps',
        iconKey: 'git',
        rotation: -5,
      },
      {
        name: 'Burp Suite',
        domain: 'cybersecurity_and_networking',
        domainLabel: 'Security',
        iconKey: 'burpsuite',
        rotation: 4,
      },
      {
        name: 'Wireshark',
        domain: 'cybersecurity_and_networking',
        domainLabel: 'Security',
        iconKey: 'wireshark',
        rotation: -3,
      },
      {
        name: 'Wazuh SIEM',
        domain: 'cybersecurity_and_networking',
        domainLabel: 'Security',
        iconKey: 'wazuh',
        rotation: 5,
      },
    ],
    groups: [
      {
        id: 'backend_and_languages',
        index: '01',
        title: 'Backend & Languages',
        items: rawData.tech_stack.backend_and_languages,
      },
      {
        id: 'infrastructure_and_devops',
        index: '02',
        title: 'Infrastructure & DevOps',
        items: rawData.tech_stack.infrastructure_and_devops,
      },
      {
        id: 'cybersecurity_and_networking',
        index: '03',
        title: 'Cybersecurity & Networking',
        items: rawData.tech_stack.cybersecurity_and_networking,
      },
    ],
  },

  contact: {
    eyebrow: 'DIRECT MESSAGE',
    heading: "Let's discuss backend systems, infrastructure, or internship roles.",
    description:
      'Open to Backend, DevOps, and Infrastructure internship opportunities, technical collaborations, or security discussions. Reach out via email or connect on any platform below.',
    email: appEnv.contactEmail,
    socialLinks: [
      {
        label: 'Email',
        handle: appEnv.contactEmail,
        href: `mailto:${appEnv.contactEmail}`,
        kind: 'email',
      },
      {
        label: 'GitHub',
        handle: appEnv.githubDisplay,
        href: appEnv.githubUrl,
        kind: 'github',
      },
      {
        label: 'LinkedIn',
        handle: appEnv.linkedinDisplay,
        href: appEnv.linkedinUrl,
        kind: 'linkedin',
      },
      {
        label: 'Instagram',
        handle: appEnv.instagramHandle,
        href: appEnv.instagramUrl,
        kind: 'instagram',
      },
    ],
    footerTagline: rawData.headline,
  },
};
