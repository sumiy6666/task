// First sign-in to the website: new members land on the home page the first
// time, and on Discussions every time after. The forum keeps the marker in a
// hidden user field ("App first sign-in", staff-only, not on profiles), so it
// holds across browsers and devices and survives signing out.
import { discourseBaseUrl, discourseFetch } from './client';

const FIELD_NAME = 'App first sign-in';
const ADMIN = { asSite: true, revalidate: 0 };

async function markerField() {
  const data = await discourseFetch('/admin/config/user_fields.json', ADMIN).catch(() => null);
  return (data?.user_fields || []).find((f) => f.name === FIELD_NAME) || null;
}

// The member behind a freshly issued key (not yet in the cookies).
async function usernameFor(key, clientId) {
  const res = await fetch(`${discourseBaseUrl()}/session/current.json`, {
    headers: { Accept: 'application/json', 'User-Api-Key': key, 'User-Api-Client-Id': clientId },
    cache: 'no-store',
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  return data?.current_user?.username || null;
}

// True on the member's first sign-in to the website (and records it), false
// after that. Any failure counts as "not first", so sign-in never breaks.
export async function isFirstSignIn(key, clientId) {
  try {
    const field = await markerField();
    if (!field) return false;
    const username = await usernameFor(key, clientId);
    if (!username) return false;
    const path = `/u/${encodeURIComponent(username)}.json`;
    const user = await discourseFetch(path, ADMIN).then((d) => d.user).catch(() => null);
    if (!user || user.user_fields?.[String(field.id)]) return false;
    await discourseFetch(path, { method: 'PUT', asSite: true, body: { user_fields: { [field.id]: new Date().toISOString().slice(0, 10) } } });
    return true;
  } catch (error) {
    console.error('Could not check the first sign-in', error);
    return false;
  }
}
