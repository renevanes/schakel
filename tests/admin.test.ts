import { afterEach, expect, it, vi } from 'vitest';
const { currentUser } = vi.hoisted(() => ({ currentUser: vi.fn() }));
vi.mock('../src/google-account.ts', () => ({currentUser}));
import { allowed, readReview, writeReview } from '../src/admin-data.ts';

function server(body: object, status = 200) {
  currentUser.mockReturnValue({uid:'builder', getIdToken:async () => 'test'});
  const fetcher = vi.fn(async () => new Response(JSON.stringify(body),{status}));
  vi.stubGlobal('fetch', fetcher);
  return fetcher;
}
afterEach(() => {vi.unstubAllGlobals(); currentUser.mockReset();});
it('laat een gast geen beheerdata opvragen',async () => {
  currentUser.mockReturnValue(null);
  expect(await allowed()).toBe(false);
  await expect(readReview('lamp')).rejects.toThrow('denied');
});
it('vereist een expliciet ingeschakelde rol',async () => {
  server({fields:{enabled:{booleanValue:false}}});
  expect(await allowed()).toBe(false);
  server({fields:{enabled:{booleanValue:true}}});
  expect(await allowed()).toBe(true);
});
it('respecteert serverweigeringen en bewaart gelijktijdige wijzigingen',async () => {
  server({},403);
  await expect(readReview('lamp')).rejects.toThrow('denied');
  const fetcher = server({error:{status:'FAILED_PRECONDITION'}},400);
  await expect(writeReview('lamp',{state:'ready',note:'',revision:'rev1'})).rejects.toThrow('conflict');
  expect(fetcher).toHaveBeenCalledWith(expect.stringContaining('currentDocument.updateTime=rev1'),expect.objectContaining({method:'PATCH'}));
});
it('maakt nieuwe controles alleen aan als ze nog ontbreken',async () => {
  server({},404);
  const review = await readReview('lamp');
  expect(review).toEqual({state:'open',note:''});
  const fetcher = server({});
  await writeReview('lamp',review);
  expect(fetcher).toHaveBeenCalledWith(expect.stringContaining('currentDocument.exists=false'),expect.objectContaining({method:'PATCH'}));
});
