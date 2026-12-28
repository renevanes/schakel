/** Tekst veilig in HTML zetten, ook binnen een attribuut. */
const TEKENS: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => TEKENS[c]);
