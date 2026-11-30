import { defineConfig } from 'vite';

/* base './' zodat de build overal werkt: op een eigen domein, in een submap en als los bestand. */
export default defineConfig({ base: './', build: { target: 'es2022' } });
