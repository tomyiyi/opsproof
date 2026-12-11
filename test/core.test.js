const test = require('node:test');
const assert = require('node:assert/strict');
const { buildIncident } = require('../src/backend');

test('known incident yields linked evidence and a conservative blocked action', () => {
  const result = buildIncident('payments');
  assert.equal(result.runbook, 'PAY-12');
  assert.equal(result.evidence.length, result.signals.length);
  assert.ok(result.evidence.every(e => e.verified && e.source));
  assert.ok(result.actions.some(a => a.blocked));
});

test('unknown scenario is rejected', () => {
  assert.throws(() => buildIncident('unknown'), /Unknown incident/);
});
