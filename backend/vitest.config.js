import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['backend/tests/*.test.{js,ts,tsx}','tests/*.test.{js,ts,tsx}'],
    // Aggiungi altre configurazioni se necessario, ad esempio setupFiles, globals, etc.
  },
});
