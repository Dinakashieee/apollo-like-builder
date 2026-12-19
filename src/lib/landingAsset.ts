// Landing-page images live in private storage and are linked through the
// landing-asset backend function, which serves them only for published pages.
const PATH = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.[a-z0-9]{2,5}$/;
const MARKER = '/functions/v1/landing-asset?path=';

export function landingAssetUrl(path: string, base: string = import.meta.env.VITE_SUPABASE_URL) {
  return `${base}${MARKER}${path}`;
}

export function landingAssetPath(url: string | null | undefined, base: string = import.meta.env.VITE_SUPABASE_URL) {
  const prefix = `${base}${MARKER}`;
  if (!url || !url.startsWith(prefix)) return null;
  const path = url.slice(prefix.length);
  return PATH.test(path) ? path : null;
}
