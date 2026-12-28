import config from './firebase-config.json' with { type: 'json' };
import { currentUser } from './google-account.ts';

export type ReviewState = 'open' | 'review' | 'ready';
export interface Review { state: ReviewState; note: string; revision?: string }
const root = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(config.projectId) + '/databases/(default)/documents/';

async function request(path: string, options: RequestInit = {}): Promise<Response> {
  const user = currentUser();
  if (!user) throw Error('denied');
  const token = await user.getIdToken();
  const response = await fetch(root + path, { ...options, cache: 'no-store', headers: {
    Authorization: 'Bearer ' + token, 'Content-Type': 'application/json',
  } });
  if (currentUser()?.uid !== user.uid || [401,403].includes(response.status)) throw Error('denied');
  return response;
}
export async function allowed(): Promise<boolean> {
  const user = currentUser();
  if (!user) return false;
  const response = await request('schakelAdmins/' + encodeURIComponent(user.uid));
  if (response.status === 404) return false;
  if (!response.ok) throw Error('read');
  return (await response.json()).fields?.enabled?.booleanValue === true;
}
export async function readReview(slug: string): Promise<Review> {
  const response = await request('schakelReviews/' + encodeURIComponent(slug));
  if (response.status === 404) return {state:'open',note:''};
  if (!response.ok) throw Error('read');
  const doc = await response.json();
  const state = doc.fields?.state?.stringValue, note = doc.fields?.note?.stringValue;
  if (!['open','review','ready'].includes(state) || typeof note !== 'string' || typeof doc.updateTime !== 'string') throw Error('format');
  return {state, note, revision:doc.updateTime};
}
export async function writeReview(slug: string, review: Review): Promise<void> {
  const condition = review.revision ? 'updateTime=' + encodeURIComponent(review.revision) : 'exists=false';
  const response = await request('schakelReviews/' + encodeURIComponent(slug) + '?currentDocument.' + condition, {
    method:'PATCH', body:JSON.stringify({ fields:{state:{stringValue:review.state},note:{stringValue:review.note}} }),
  });
  if (!response.ok) throw Error([409,412].includes(response.status) || (await response.json()).error?.status === 'FAILED_PRECONDITION' ? 'conflict' : 'write');
}
