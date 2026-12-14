import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  const port = Number(env.PORT);
  const previewPort = Number(env.PREVIEW_PORT);
  const host = env.HOST?.trim();
  const strictPort = env.STRICT_PORT === 'true';
  const allowedHosts = env.ALLOWED_HOSTS
    ? env.ALLOWED_HOSTS.split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    : undefined;

  return {
    plugins: [react(), tailwindcss()],
    server: {
      ...(host ? { host } : {}),
      ...(Number.isFinite(port) && port > 0 ? { port } : {}),
      strictPort,
      ...(allowedHosts && allowedHosts.length > 0 ? { allowedHosts } : {}),
    },
    preview: {
      ...(host ? { host } : {}),
      ...(Number.isFinite(previewPort) && previewPort > 0 ? { port: previewPort } : {}),
      strictPort,
      ...(allowedHosts && allowedHosts.length > 0 ? { allowedHosts } : {}),
    },
  };
});
