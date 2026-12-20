/**
 * Foto's die iemand vroeger bij Mijn werkplaats op dit toestel zette (IndexedDB). Mijn werkplaats is opgegaan in Mijn
 * voortgang (plan Schakel 1.0 fase 2, keuze Rene 20 dec 2026); bij het wissen van je voortgang gaan deze foto's mee.
 */
/* ---------- Foto's op dit toestel ---------- */
const DB = 'schakel-fotos', STORE = 'fotos';
function db(): Promise<IDBDatabase> {
  return new Promise((ok, fail) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
}
/** Wis alleen de gekozen foto's in één transactie; laat gedeelde of andere profielen met rust. */
export async function removePhotos(matches: (key: IDBValidKey) => boolean): Promise<boolean> {
  try {
    const d = await db();
    try {
      return await new Promise((ok) => {
        const tx = d.transaction(STORE, 'readwrite');
        const read = tx.objectStore(STORE).openCursor();
        read.onsuccess = () => {
          const cursor = read.result;
          if (!cursor) return;
          if (matches(cursor.primaryKey)) cursor.delete();
          cursor.continue();
        };
        tx.oncomplete = () => ok(true);
        tx.onabort = () => ok(false);
      });
    } finally { d.close(); }
  } catch { return false; }
}
