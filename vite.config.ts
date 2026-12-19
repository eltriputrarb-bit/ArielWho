import react from '@vitejs/plugin-react';
import JavaScriptObfuscator from 'javascript-obfuscator';
import { defineConfig, type Plugin } from 'vite';

const CUSTOM_CSS_CLASSES = [
  'filter-pill-active',
  'footer-link-active',
  'site-header-inner',
  'site-footer-inner',
  'animate-surface-enter',
  'nav-link-active',
  'container-wrap',
  'media-protect',
  'page-band-alt',
  'showcase-card',
  'section-title',
  'gallery-card',
  'profile-card',
  'page-section',
  'btn-secondary',
  'site-header',
  'site-footer',
  'footer-copy',
  'footer-link',
  'status-pill',
  'btn-primary',
  'filter-pill',
  'brand-link',
  'brand-text',
  'dot-primary',
  'dot-accent',
  'hero-title',
  'app-shell',
  'nav-group',
  'nav-links',
  'theme-btn',
  'page-band',
  'body-copy',
  'nav-link',
  'eyebrow',
];

function obfuscateAssetsPlugin(): Plugin {
  return {
    name: 'assets-obfuscator',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const classMap = new Map<string, string>();
      CUSTOM_CSS_CLASSES.forEach((cls, index) => {
        classMap.set(cls, `_x${index.toString(16)}`);
      });

      // 1. Obfuscate custom CSS class names & strip comments in all CSS files
      for (const file of Object.values(bundle)) {
        if (file.type === 'asset' && file.fileName.endsWith('.css')) {
          let css =
            typeof file.source === 'string'
              ? file.source
              : Buffer.from(file.source).toString('utf8');

          css = css.replace(/\/\*[\s\S]*?\*\//g, '');
          css = css.replace(/\beltri-fade-up\b/g, '_k0');

          for (const [original, obfuscated] of classMap.entries()) {
            const cssRegex = new RegExp(
              `\\.${original}(?=[^a-zA-Z0-9_-]|$)`,
              'g'
            );
            css = css.replace(cssRegex, `.${obfuscated}`);
          }

          file.source = css;
        }
      }

      // 2. Sync renamed CSS classes in JS chunks, then obfuscate JS
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk' && file.fileName.endsWith('.js')) {
          const isVendor = file.fileName.includes('vendor');
          let code = file.code;

          if (!isVendor) {
            for (const [original, obfuscated] of classMap.entries()) {
              const jsRegex = new RegExp(
                `(?<=["'\`\\s])${original}(?=["'\`\\s])`,
                'g'
              );
              code = code.replace(jsRegex, obfuscated);
            }
          }

          const result = JavaScriptObfuscator.obfuscate(
            code,
            isVendor
              ? {
                  compact: true,
                  identifierNamesGenerator: 'hexadecimal',
                  renameGlobals: false,
                  selfDefending: false,
                  stringArray: true,
                  stringArrayEncoding: ['base64'],
                  stringArrayThreshold: 0.75,
                }
              : {
                  compact: true,
                  controlFlowFlattening: true,
                  controlFlowFlatteningThreshold: 0.75,
                  deadCodeInjection: false,
                  disableConsoleOutput: true,
                  identifierNamesGenerator: 'hexadecimal',
                  numbersToExpressions: true,
                  renameGlobals: false,
                  selfDefending: true,
                  simplify: true,
                  splitStrings: true,
                  splitStringsChunkLength: 5,
                  stringArray: true,
                  stringArrayCallsTransform: true,
                  stringArrayCallsTransformThreshold: 1,
                  stringArrayEncoding: ['rc4'],
                  stringArrayIndexShift: true,
                  stringArrayRotate: true,
                  stringArrayShuffle: true,
                  stringArrayWrappersCount: 2,
                  stringArrayWrappersChainedCalls: true,
                  stringArrayWrappersType: 'function',
                  stringArrayThreshold: 1,
                  transformObjectKeys: true,
                  unicodeEscapeSequence: true,
                }
          );
          file.code = result.getObfuscatedCode();
        }
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), obfuscateAssetsPlugin()],
  build: {
    sourcemap: false,
    cssMinify: true,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
});
