/* Gemaakt door tests/kijk-index.test.ts. Niet met de hand aanpassen: SCHRIJF=1 npx vitest run tests/kijk-index.test.ts */
import { KIJK_TERMS_1 } from './kijk-begrippen-1.gen';
import { KIJK_TERMS_2 } from './kijk-begrippen-2.gen';
/** Per kijkles de begrippen: [nl gewoon, nl vakwoorden, nl technisch, en gewoon, en vakwoorden, en technisch]. */
export const KIJK_TERMS: Record<string, string[]> = { ...KIJK_TERMS_1, ...KIJK_TERMS_2 };
