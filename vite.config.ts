import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig, Plugin } from 'vite';

function portraitSaverPlugin(): Plugin {
  return {
    name: 'portrait-saver-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/.well-known/')) {
          const cleanUrl = req.url.split('?')[0];
          const filePath = path.join(process.cwd(), 'public', cleanUrl);
          if (fs.existsSync(filePath)) {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(fs.readFileSync(filePath));
            return;
          }
        }
        if (req.method === 'POST' && req.url === '/api/save-portrait') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              if (data.image && typeof data.image === 'string' && data.image.includes('base64,')) {
                const base64Data = data.image.split('base64,')[1];
                const buffer = Buffer.from(base64Data, 'base64');
                
                const publicDir = path.resolve(process.cwd(), 'public/images');
                if (!fs.existsSync(publicDir)) {
                  fs.mkdirSync(publicDir, { recursive: true });
                }
                fs.writeFileSync(path.join(publicDir, 'riad-portrait.jpg'), buffer);
                fs.writeFileSync(path.join(publicDir, 'consultant-profile.jpg'), buffer);

                const assetsDir = path.resolve(process.cwd(), 'src/assets/images');
                if (fs.existsSync(assetsDir)) {
                  fs.writeFileSync(path.join(assetsDir, 'hero_strategist_1789331615918.jpg'), buffer);
                  fs.writeFileSync(path.join(assetsDir, 'riad_portrait.jpg'), buffer);
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, path: '/images/riad-portrait.jpg' }));
                return;
              }
            } catch (err) {
              console.error('Failed to save portrait:', err);
            }
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid payload' }));
          });
          return;
        }
        next();
      });

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' || !req.url) return next();
        const rawPath = req.url.split('?')[0].split('#')[0];
        if (
          rawPath.startsWith('/@') ||
          rawPath.startsWith('/src/') ||
          rawPath.startsWith('/node_modules/') ||
          rawPath.startsWith('/api/') ||
          rawPath.includes('.')
        ) {
          return next();
        }
        const accept = req.headers.accept || '';
        if (accept && !accept.includes('text/html') && !accept.includes('*/*')) {
          return next();
        }

        const cleanPath = rawPath.replace(/\/+$/, '') || '/';
        const staticRoots = ['/consulting-preview', '/seo-legacy-homepage', '/seo-home', '/sitemap'];
        if (cleanPath === '/' || staticRoots.includes(cleanPath)) {
          return next();
        }

        try {
          const mod = await server.ssrLoadModule('/src/data/pagesRegistry.ts');
          if (mod.getPageBySlug(rawPath)) {
            return next();
          }
          res.statusCode = 404;
          const template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
          const html = await server.transformIndexHtml(req.url, template);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
          return;
        } catch {
          return next();
        }
      });
    },
    configurePreviewServer(server) {
      const distDir = path.resolve(process.cwd(), 'dist');
      const aliasMap: Record<string, string> = {
        '/consulting-preview': '/index.html',
        '/seo-home': '/index.html',
        '/seo-legacy-homepage': '/index.html',
        '/what-is-a-single-page-application-spa': '/what-is-a-single-page-application/index.html',
        '/single-page-application': '/what-is-a-single-page-application/index.html',
        '/spa': '/what-is-a-single-page-application/index.html',
        '/10-best-erp-software-in-bangladesh': '/best-erp-software-in-bangladesh/index.html',
        '/erp-software-in-bangladesh': '/best-erp-software-in-bangladesh/index.html',
        '/10-best-pos-software-in-bangladesh': '/best-pos-software-in-bangladesh/index.html',
        '/pos-software-in-bangladesh': '/best-pos-software-in-bangladesh/index.html',
        '/10-best-hr-software-in-bangladesh': '/best-hr-software-in-bangladesh/index.html',
        '/hr-software-in-bangladesh': '/best-hr-software-in-bangladesh/index.html',
        '/10-best-pharmacy-management-software-in-bangladesh': '/best-pharmacy-management-software-in-bangladesh/index.html',
        '/pharmacy-management-software-in-bangladesh': '/best-pharmacy-management-software-in-bangladesh/index.html',
        '/10-best-hospital-management-software-in-bangladesh': '/best-hospital-management-software-in-bangladesh/index.html',
        '/hospital-management-software-in-bangladesh': '/best-hospital-management-software-in-bangladesh/index.html',
        '/10-best-hotel-management-software-in-bangladesh': '/best-hotel-management-software-in-bangladesh/index.html',
        '/hotel-management-software-in-bangladesh': '/best-hotel-management-software-in-bangladesh/index.html',
        '/10-best-school-management-software-in-bangladesh': '/best-school-management-software-in-bangladesh/index.html',
        '/school-management-software-in-bangladesh': '/best-school-management-software-in-bangladesh/index.html',
        '/10-best-inventory-management-software-in-bangladesh': '/best-inventory-management-software-in-bangladesh/index.html',
        '/inventory-management-software-in-bangladesh': '/best-inventory-management-software-in-bangladesh/index.html',
      };

      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' || !req.url) return next();
        const rawPath = req.url.split('?')[0].split('#')[0];
        if (rawPath.includes('.')) return next();

        const cleanNoSlash = rawPath.replace(/\/+$/, '') || '/';
        if (cleanNoSlash === '/') return next();

        if (aliasMap[cleanNoSlash]) {
          const targetFile = path.join(distDir, aliasMap[cleanNoSlash].replace(/^\//, ''));
          if (fs.existsSync(targetFile)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(targetFile, 'utf8'));
            return;
          }
        }

        const effectiveSlug = cleanNoSlash.startsWith('/tools/')
          ? cleanNoSlash.replace(/^\/tools\//, '/')
          : cleanNoSlash;
        const candidateHtml = path.join(distDir, effectiveSlug.replace(/^\//, ''), 'index.html');
        if (fs.existsSync(candidateHtml)) {
          return next();
        }

        const notFoundFile = path.join(distDir, '404.html');
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.existsSync(notFoundFile) ? fs.readFileSync(notFoundFile, 'utf8') : '404 Not Found');
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), portraitSaverPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      target: 'es2020',
      minify: 'esbuild',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('motion')) return 'vendor-motion';
              if (id.includes('lucide-react')) return 'vendor-icons';
              if (id.includes('marked')) return 'vendor-marked';
              if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            }
            if (id.includes('guidesAndBlogPages') || id.includes('rankingsPages')) {
              return 'data-articles';
            }
            if (id.includes('allSeoToolsData') || id.includes('toolsPages')) {
              return 'data-tools';
            }
          }
        }
      }
    },
  };
});
