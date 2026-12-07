(() => {
  'use strict';

  const config = window.LEGAL_CASE_CLOUD_CONFIG;
  const timeoutMs = 2200;
  const deadline = Date.now() + 3500;
  window.LEGAL_CASE_PUBLICATIONS_READY = (async () => {
    if (!config || typeof config.projectUrl !== 'string' || typeof config.publishableKey !== 'string') return null;
    const base = config.projectUrl.replace(/\/$/, '');
    const releases = [];
    for (let offset = 0; offset < 20000; offset += 1000) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) return null;
      const url = new URL(`${base}/rest/v1/lc_published_case_releases`);
      url.searchParams.set('select', 'case_id,revision,payload,publish_at,status');
      url.searchParams.set('publish_at', `lte.${new Date().toISOString()}`);
      url.searchParams.set('status', 'in.(published,scheduled,archived)');
      url.searchParams.set('order', 'publish_at.asc,revision.asc,release_id.asc');
      url.searchParams.set('limit', '1000');
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), Math.min(timeoutMs, remaining));
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: { apikey: config.publishableKey, accept: 'application/json', Range: `${offset}-${offset + 999}` },
          credentials: 'omit', cache: 'no-store', redirect: 'error', signal: controller.signal
        });
        if (!response.ok) return null;
        const page = await response.json();
        if (!Array.isArray(page)) return null;
        releases.push(...page);
        if (page.length < 1000) break;
      } catch { return null; }
      finally { window.clearTimeout(timer); }
    }
    return releases;
  })();
})();
