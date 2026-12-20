/* Maakt vóór de tests de lessenlijsten (src/content/*.gen.ts) opnieuw als een bronbestand veranderd is. Zie scripts/lijsten.mjs. */
import { execFileSync } from 'node:child_process';

export default function setup(): void {
  execFileSync(process.execPath, ['scripts/lijsten.mjs'], { stdio: 'inherit' });
}
