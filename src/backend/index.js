let Resolver;
try { ({ Resolver } = require('@forge/resolver')); } catch (_) { Resolver = null; }

const scenarios = {
  database: { signals: ['p95 latency 2.4s vs 180ms baseline', 'connection pool 98%', 'db-client v2.8 deployed 12m ago'], runbook: 'DB-07', hypothesis: 'Connection pool exhaustion after rollout is the leading hypothesis.', confidence: 91, actions: [{ title: 'Compare pool wait time', risk: 'read-only' }, { title: 'Reduce checkout worker concurrency 20%', risk: 'reversible' }, { title: 'Restart db-primary immediately', risk: 'destructive', blocked: true }] },
  payments: { signals: ['queue depth 48,200 vs normal <2,000', 'throughput fell 72% after credential rotation', 'DLQ stable; duplicate charge alerts 0'], runbook: 'PAY-12', hypothesis: 'A stale worker credential is the leading cause.', confidence: 88, actions: [{ title: 'Check auth failures on one shard', risk: 'read-only' }, { title: 'Refresh credentials on one canary', risk: 'reversible' }, { title: 'Replay all payment jobs', risk: 'destructive', blocked: true }] },
  storage: { signals: ['artifact-store volume 94% full', 'growth 3GB/hour', 'retention cleanup failed twice'], runbook: 'STOR-03', hypothesis: 'Failed retention cleanup is consuming available volume.', confidence: 94, actions: [{ title: 'List objects beyond retention', risk: 'read-only' }, { title: 'Generate dry-run cleanup manifest', risk: 'reversible' }, { title: 'Delete objects without review', risk: 'destructive', blocked: true }] }
};

function buildIncident(key) {
  const item = scenarios[key];
  if (!item) throw new Error('Unknown incident scenario');
  return { scenario: key, ...item, evidence: item.signals.map((claim, i) => ({ id: `E-${String(i + 1).padStart(2, '0')}`, claim, source: 'Synthetic replay fixture', verified: true })), actions: item.actions.map(a => ({ ...a, blocked: Boolean(a.blocked || a.risk === 'destructive') })) };
}

const resolver = Resolver ? new Resolver() : null;
if (resolver) resolver.define('getIncident', ({ payload }) => buildIncident(payload?.scenario || 'database'));
exports.handler = resolver ? resolver.getDefinitions() : async () => { throw new Error('@forge/resolver is required in Forge runtime'); };
exports.buildIncident = buildIncident;
