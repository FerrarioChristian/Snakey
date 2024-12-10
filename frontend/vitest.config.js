import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['frontend/tests/*.test.{js,ts,tsx}','tests/*.test.{js,ts,tsx}'],
    
  },
});
