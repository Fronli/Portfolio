/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_SHORT_TITLE: string;
  readonly VITE_APP_SITE_NAME: string;
  readonly VITE_APP_AUTHOR: string;
  readonly VITE_APP_DESCRIPTION: string;
  readonly VITE_SITE_URL: string;
  readonly VITE_GITHUB_USERNAME: string;
  readonly VITE_GITHUB_CONTRIBUTIONS_API_URL: string;
  readonly VITE_GITHUB_CONTRIBUTIONS_DOCS_URL: string;
  readonly VITE_CONTACT_EMAIL: string;
  readonly VITE_GITHUB_URL: string;
  readonly VITE_LINKEDIN_URL: string;
  readonly VITE_INSTAGRAM_URL: string;
  readonly VITE_INSTAGRAM_HANDLE: string;
  readonly VITE_PROJECT_HOMELAB_URL?: string;
  readonly VITE_PROJECT_TICKETA_URL?: string;
  readonly VITE_PROJECT_HEAP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
