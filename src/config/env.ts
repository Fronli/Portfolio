function readEnv(value: string | undefined): string {
  return (value ?? '').trim();
}

function readOptionalUrl(value: string | undefined): string | null {
  const trimmed = readEnv(value);
  return trimmed.length > 0 ? trimmed : null;
}

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

function formatDisplayHost(url: string): string {
  return stripTrailingSlash(url.replace(/^https?:\/\//, '').replace(/^www\./, ''));
}

export const appEnv = {
  appTitle: readEnv(import.meta.env.VITE_APP_TITLE),
  siteUrl: stripTrailingSlash(readEnv(import.meta.env.VITE_SITE_URL)),
  siteDisplay: formatDisplayHost(readEnv(import.meta.env.VITE_SITE_URL)),

  githubUsername: readEnv(import.meta.env.VITE_GITHUB_USERNAME),
  githubUrl: stripTrailingSlash(readEnv(import.meta.env.VITE_GITHUB_URL)),
  githubDisplay: formatDisplayHost(readEnv(import.meta.env.VITE_GITHUB_URL)),
  githubContributionsApiUrl: stripTrailingSlash(
    readEnv(import.meta.env.VITE_GITHUB_CONTRIBUTIONS_API_URL)
  ),
  githubContributionsDocsUrl: readEnv(
    import.meta.env.VITE_GITHUB_CONTRIBUTIONS_DOCS_URL
  ),

  contactEmail: readEnv(import.meta.env.VITE_CONTACT_EMAIL),
  linkedinUrl: stripTrailingSlash(readEnv(import.meta.env.VITE_LINKEDIN_URL)),
  linkedinDisplay: formatDisplayHost(readEnv(import.meta.env.VITE_LINKEDIN_URL)).replace(
    /^linkedin\.com\//,
    ''
  ),
  instagramUrl: stripTrailingSlash(readEnv(import.meta.env.VITE_INSTAGRAM_URL)),
  instagramHandle: readEnv(import.meta.env.VITE_INSTAGRAM_HANDLE),

  projectUrls: {
    homelab: readOptionalUrl(import.meta.env.VITE_PROJECT_HOMELAB_URL),
    ticketa: readOptionalUrl(import.meta.env.VITE_PROJECT_TICKETA_URL),
    heap: readOptionalUrl(import.meta.env.VITE_PROJECT_HEAP_URL),
  },
} as const;
