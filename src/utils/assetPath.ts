/**
 * Resolves an asset path to work correctly in both dev (base: '/') 
 * and production (base: '/anniversary_25/') environments.
 * 
 * Usage: assetPath('/pics/family-pic-1.jpeg') 
 *   → '/pics/family-pic-1.jpeg' in dev
 *   → '/anniversary_25/pics/family-pic-1.jpeg' in prod
 */
export function assetPath(path: string): string {
  const base = import.meta.env.BASE_URL;
  // Remove leading slash from path since base already ends with one
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}
