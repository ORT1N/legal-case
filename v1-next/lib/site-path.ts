export const SITE_BASE_PATH = process.env.NEXT_PUBLIC_SITE_BASE_PATH || '/legal-case';

export function sitePath(path: string) {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_BASE_PATH}${suffix === '/' ? '/' : suffix}`;
}

export function isAccountPath(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return path === `${SITE_BASE_PATH}/account` || path === '/account';
}
