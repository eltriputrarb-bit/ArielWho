import react from '@vitejs/plugin-react';
import JavaScriptObfuscator from 'javascript-obfuscator';
import { defineConfig, type Plugin } from 'vite';

function jsObfuscatorPlugin(): Plugin {
  return {
    name: 'js-obfuscator',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk' && file.fileName.endsWith('.js')) {
          const isVendor = file.fileName.includes('vendor');
          const result = JavaScriptObfuscator.obfuscate(
            file.code,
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
  plugins: [react(), jsObfuscatorPlugin()],
  build: {
    sourcemap: false,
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
