/** Gebruik bestaande uitleg, maar herhaal niet woordelijk wat het doel al zegt. */
export function coverDescription(goal: string, learn: string, ...sources: Array<string | undefined>): string[] {
  const words = (s: string) => new Set(s.replace(/<[^>]*>/g, ' ').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
  const seen = [words(goal), words(learn)];
  const result: string[] = [];
  for (const source of sources) {
    if (!source?.trim()) continue;
    const sentences = source.trim().split(/(?<=[.!?])\s+/);
    const keep: string[] = [];
    for (const sentence of sentences) {
      const current = words(sentence);
      if (!current.size) continue;
      const repeats = seen.some(other => {
        let common = 0;
        for (const word of current) if (other.has(word)) common++;
        return common / Math.max(current.size, other.size) >= .77;
      });
      if (!repeats) { keep.push(sentence); seen.push(current); }
      if (keep.length === 2) break;
    }
    if (keep.length) result.push(keep.join(' '));
    if (result.length === 2) break;
  }
  return result;
}
