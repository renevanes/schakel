import { defineConfig, mergeConfig } from 'vitest/config';
import vite from './vite.config';

/* De tests gebruiken dezelfde instellingen als de site, plus het Engelse taalpakket vooraf (tests/setup.ts). */
export default mergeConfig(vite, defineConfig({ test: { setupFiles: ['./tests/setup.ts'] } }));
