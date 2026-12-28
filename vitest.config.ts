import { defineConfig, mergeConfig } from 'vitest/config';
import { siteConfig } from './vite.config.ts';

/* Vóór de tests maakt tests/lijsten.ts de lessenlijsten (src/content/*.gen.ts) opnieuw als een les veranderd is.
   De tests gebruiken dezelfde instellingen als de site, plus het Engelse taalpakket vooraf (tests/setup.ts).
   Tests die alle lessen nalopen duren in CI langer dan de standaard 5 seconden, daarom 30 seconden. */
export default mergeConfig(siteConfig('test'), defineConfig({ test: { globalSetup: ['./tests/lijsten.ts'], setupFiles: ['./tests/setup.ts'], testTimeout: 30_000 } }));
