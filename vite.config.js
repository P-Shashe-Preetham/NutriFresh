import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        eggs: resolve(__dirname, 'eggs.html'),
        farms: resolve(__dirname, 'farms.html'),
        farmer: resolve(__dirname, 'farmer.html'),
        about: resolve(__dirname, 'about.html'),
        blog: resolve(__dirname, 'blog.html'),
        stores: resolve(__dirname, 'stores.html'),
      },
    },
  },
});
