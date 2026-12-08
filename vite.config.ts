import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, runnerImport, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

type ApiHandler = (
  req: import('node:http').IncomingMessage,
  res: import('node:http').ServerResponse,
) => Promise<void>;

function localApiYoutubePlugin(): Plugin {
  const mountHandler = async (
    req: import('node:http').IncomingMessage,
    res: import('node:http').ServerResponse,
    next: () => void,
    loader?: (id: string) => Promise<{ default: ApiHandler }>,
  ) => {
    if (!req.url?.startsWith('/api/youtube')) {
      next();
      return;
    }
    try {
      if (loader) {
        const mod = await loader('/api/youtube.ts');
        await mod.default(req, res);
      } else {
        try {
          const imported = await runnerImport<{ default: ApiHandler }>(
            '/api/youtube.ts',
          );
          await imported.module.default(req, res);
        } catch {
          const mod = (await import(
            pathToFileURL(path.resolve('api/youtube.ts')).href
          )) as { default: ApiHandler };
          await mod.default(req, res);
        }
      }
    } catch {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'Local API middleware failure' }));
    }
  };

  return {
    name: 'local-api-youtube',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void mountHandler(req, res, next, (id) =>
          server.ssrLoadModule(id) as Promise<{ default: ApiHandler }>,
        );
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        void mountHandler(req, res, next);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiYoutubePlugin()],
});
