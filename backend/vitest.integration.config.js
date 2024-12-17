import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/integration/**/*.test.js'],
    // Aggiungi altre configurazioni se necessario, ad esempio setupFiles, globals, etc.
  },
});
