export function supabaseBackupDashboardUrl(projectUrl) {
  let url;
  try { url = new URL(projectUrl); } catch { throw new TypeError('Invalid Supabase project URL'); }
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.pathname !== '/' || url.search || url.hash) {
    throw new TypeError('Invalid Supabase project URL');
  }
  const match = url.hostname.match(/^([a-z0-9]{20})\.supabase\.co$/i);
  if (!match) throw new TypeError('Invalid Supabase project URL');
  return `https://supabase.com/dashboard/project/${match[1]}/database/backups`;
}
