import { defineConfig, mergeConfig } from 'vitest/config';
import { siteConfig } from './vite.config';

/* De tests gebruiken dezelfde instellingen als de site, plus het Engelse taalpakket vooraf (tests/setup.ts).
   Tests die alle lessen nalopen duren in CI langer dan de standaard 5 seconden, daarom 30 seconden. */
export default mergeConfig(siteConfig('test'), defineConfig({ test: { setupFiles: ['./tests/setup.ts'], testTimeout: 30_000 } }));
