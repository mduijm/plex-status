// Start the existing monitor outside GitHub's best-effort cron scheduler.
const repository = 'mduijm/plex-status';
const workflow = 'uptime.yml';
const active = new Set(['queued', 'in_progress', 'waiting', 'pending', 'requested']);

export async function triggerMonitor(env, fetcher = fetch, now = Date.now()) {
  if (!env.GITHUB_ACTIONS_TOKEN) throw new Error('GitHub Actions secret is missing');
  const headers = {
    Authorization: `Bearer ${env.GITHUB_ACTIONS_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'plex-status-external-scheduler',
  };
  const base = `https://api.github.com/repos/${repository}/actions/workflows/${workflow}`;
  const response = await fetcher(`${base}/runs?per_page=5`, {
    headers, redirect: 'error', signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Reading monitor runs failed: HTTP ${response.status}`);
  const { workflow_runs: runs } = await response.json();
  if (!Array.isArray(runs)) throw new Error('Invalid monitor run response');
  const recentActive = runs.some(run => active.has(run.status) &&
    now - Date.parse(run.created_at) < 8 * 60000);
  if (recentActive) return 'Monitor is already queued or running';
  const dispatched = await fetcher(`${base}/dispatches`, {
    method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ref: 'master' }),
    redirect: 'error', signal: AbortSignal.timeout(15000),
  });
  if (dispatched.status !== 204)
    throw new Error(`Starting monitor failed: HTTP ${dispatched.status}`);
  return 'Monitor dispatched';
}

export default {
  async scheduled(_event, env) {
    // Never log headers, token values or GitHub response bodies.
    console.log(await triggerMonitor(env));
  },
  async fetch() { return new Response('Not found', { status: 404 }); },
};
