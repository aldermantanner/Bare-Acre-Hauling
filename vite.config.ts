import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuildBuild, type BuildResult } from 'esbuild';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const root = path.dirname(fileURLToPath(import.meta.url));
const callTrackingEntry = path.join(root, 'src/websiteCallTrackingEntry.ts');

function bundleCallTracking(): Promise<BuildResult> {
  return esbuildBuild({
    absWorkingDir: root,
    entryPoints: [callTrackingEntry],
    bundle: true,
    format: 'esm',
    platform: 'browser',
    target: 'es2020',
    write: false,
    legalComments: 'none',
  });
}

/** One bundle for the SPA shell and the static HTML pages. The label stays in googleAds.ts. */
function websiteCallTrackingPlugin(): Plugin {
  return {
    name: 'website-call-tracking',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url !== '/website-call-tracking.js') return next();
        try {
          const result = await bundleCallTracking();
          const code = result.outputFiles?.[0]?.text;
          if (!code) throw new Error('website call tracking bundle was empty');
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(code);
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml: {
      order: 'post',
      handler() {
        return [
          {
            tag: 'script',
            attrs: { type: 'module', src: '/website-call-tracking.js' },
            injectTo: 'head',
          },
        ];
      },
    },
    async writeBundle(options) {
      const dir = options.dir ?? path.join(root, 'dist');
      const result = await bundleCallTracking();
      const code = result.outputFiles?.[0]?.text;
      if (!code) throw new Error('website call tracking bundle was empty');
      const { writeFile } = await import('node:fs/promises');
      await writeFile(path.join(dir, 'website-call-tracking.js'), code);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), websiteCallTrackingPlugin()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
