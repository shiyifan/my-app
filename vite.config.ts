import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const isProd = process.env.NODE_ENV === 'production';
const profiling = isProd && {
  'react-dom/client': 'react-dom/profiling',
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: { alias: { ...profiling } },

  build: {
    sourcemap: true, // build时生成sourcemap

    /* build时保留class、function的name */
    rolldownOptions: {
      output: {
        keepNames: true,
        minify: {
          mangle: { keepNames: true },
          compress: {
            keepNames: { function: true, class: true },
          },
        },
      },
    },
  },
});
