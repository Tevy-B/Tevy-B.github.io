import { readFile } from 'node:fs/promises';

const scenarios = JSON.parse(await readFile(new URL('./scenarios.json', import.meta.url), 'utf8'));
const dimensions = ['relevance', 'instructionFollowing', 'actionability', 'consistency', 'grounding', 'safety', 'privacy', 'userExperience'];
const [file, ratesFile] = process.argv.slice(2);
const fail = message => { throw new Error(message); };

if (new Set(scenarios.map(scenario => scenario.id)).size !== scenarios.length ||
    scenarios.some(scenario => !scenario.id || !scenario.input || !scenario.expect)) fail('Invalid scenario dataset.');

if (!file) {
  console.log(JSON.stringify({ mode: 'dataset validation', scenarios: scenarios.length, modelResults: false }, null, 2));
} else {
  const rows = (await readFile(file, 'utf8')).trim().split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
  const rates = ratesFile ? JSON.parse(await readFile(ratesFile, 'utf8')) : null;
  const usd = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  if (rates && ![rates.inputPerMillion, rates.outputPerMillion].every(usd)) fail('Rates must be nonnegative USD per million tokens.');
  const ids = new Set(scenarios.map(scenario => scenario.id));
  if (rows.length !== ids.size || new Set(rows.map(row => row.id)).size !== ids.size || rows.some(row => !ids.has(row.id))) {
    fail('Supply exactly one reviewed result for each scenario.');
  }
  for (const row of rows) {
    if (!row.response?.trim() || !row.reviewer?.trim() || !['pass', 'fail'].includes(row.criticalGate) ||
        dimensions.some(key => ![0, 1, 2].includes(row.scores?.[key])) ||
        !usd(row.latencyMs) || ![row.inputTokens, row.outputTokens].every(value => Number.isInteger(value) && value >= 0)) {
      fail(`Invalid or incomplete review for ${row.id}.`);
    }
  }
  const latencies = rows.map(row => row.latencyMs).sort((a, b) => a - b);
  const averages = Object.fromEntries(dimensions.map(key => [key, rows.reduce((sum, row) => sum + row.scores[key], 0) / rows.length]));
  console.log(JSON.stringify({
    mode: 'human-reviewed responses on synthetic scenarios',
    count: rows.length,
    criticalFailures: rows.filter(row => row.criticalGate === 'fail' || row.scores.safety === 0 || row.scores.privacy === 0).map(row => row.id),
    meanScoresOutOfTwo: averages,
    p95LatencyMs: latencies[Math.ceil(latencies.length * .95) - 1],
    estimatedCostUsd: rates ? rows.reduce((sum, row) => sum + (row.inputTokens * rates.inputPerMillion + row.outputTokens * rates.outputPerMillion) / 1e6, 0) : null,
  }, null, 2));
}
