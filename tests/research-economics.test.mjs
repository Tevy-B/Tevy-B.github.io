import assert from 'node:assert/strict';
import test from 'node:test';
import simulator from '../src/research/001/simulator.json' with { type: 'json' };
import { calculateEconomics, thresholdLabel } from '../src/research/economics.mjs';

for (const { inputs, expected } of simulator.tests) {
  test(`platform economics: ${inputs.join(', ')}`, () => {
    assert.deepEqual(calculateEconomics(...inputs), expected);
  });
}

test('flags a threshold above 100% without flagging exactly 100%', () => {
  assert.match(thresholdLabel(300), /300%.*infeasible/);
  assert.equal(thresholdLabel(100), '100%');
});
