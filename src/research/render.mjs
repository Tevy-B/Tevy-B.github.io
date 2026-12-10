import { calculateEconomics, formatValue, thresholdLabel } from './economics.mjs';

export const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function citation(ids, available) {
  return `[${ids.map(id => {
    if (!available.has(id)) throw new Error(`Unknown research source ${id}`);
    return `<a href="#source-${id}" aria-label="Source ${id}">${id}</a>`;
  }).join(', ')}]`;
}

function table(headers, rows, caption, levels) {
  return `<table><caption>${escape(caption)}</caption><thead><tr>${
    headers.map(label => `<th scope="col">${escape(label)}</th>`).join('')
  }</tr></thead><tbody>${rows.map(([label, ...values], rowIndex) =>
    `<tr><th scope="row">${escape(label)}</th>${values.map((value, colIndex) => `<td${levels ? ` data-level="${levels[rowIndex][colIndex]}"` : ''}>${escape(value)}</td>`).join('')}</tr>`
  ).join('')}</tbody></table>`;
}
const dataTable = (headers, rows, caption) =>
  `<details><summary>View chart data</summary>${table(headers, rows, caption)}</details>`;

const capacityLabel = ({ qualifier, value }) => [qualifier, value].filter(Boolean).join(' ');

function bars(figure) {
  const max = Math.max(...figure.data.map(row => row.value));
  return `<p class="research-unit">${escape(figure.unit)}</p><ul class="research-bars">${figure.data.map(row =>
    `<li><div><span>${escape(row.name)}</span><strong>${escape(capacityLabel(row))} GB</strong></div><div class="research-bar-track" aria-hidden="true"><span style="--bar:${row.value / max * 100}%"></span></div></li>`
  ).join('')}</ul>${dataTable(['Accelerator', figure.unit], figure.data.map(row => [row.name, capacityLabel(row)]), 'Advertised memory capacity')}`;
}

function matrix(figure) {
  return table(['Requirement', ...figure.columns], figure.rows.map(row =>
    [row.name, ...row.values.map(value => figure.legend[value])]
  ), 'Relative priority by workload segment', figure.rows.map(row => row.values));
}

function roadmap(figure) {
  return `<p><strong>Shared foundation</strong></p><ul class="research-foundation">${figure.foundation.map(label => `<li>${escape(label)}</li>`).join('')}</ul><ol class="research-roadmap">${figure.stages.map(stage =>
    `<li><strong>${escape(stage.name)}</strong><span>Decision gate · ${escape(stage.gate)}</span></li>`
  ).join('')}</ol>`;
}

function line(figure) {
  const xs = figure.points.map(point => point.x);
  const ys = figure.points.map(point => point.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const x = value => 36 + 260 * (value - minX) / (maxX - minX);
  const y = value => 112 - 90 * (value - minY) / (maxY - minY);
  const breakeven = figure.highlight.find(point => point.y === 0);
  return `<p class="research-unit">Net platform benefit · ${escape(figure.yUnit)}</p>
    <svg class="research-line" viewBox="0 0 310 145" aria-hidden="true">
      <path class="research-axis" d="M36 22V112H296 M36 ${y(0)}H296"/>
      ${breakeven ? `<path class="research-guide" d="M${x(breakeven.x)} ${y(0)}V112"/>` : ''}
      <polyline class="research-trend" points="${figure.points.map(p => `${x(p.x)},${y(p.y)}`).join(' ')}"/>
      ${[minY, 0, maxY].map(n => `<text x="29" y="${y(n) + 4}" text-anchor="end">${n}</text>`).join('')}
      ${[minX, ...figure.highlight.map(p => p.x), maxX].map(n => `<text x="${x(n)}" y="133" text-anchor="middle">${n}%</text>`).join('')}
      ${figure.highlight.map(p => `<circle cx="${x(p.x)}" cy="${y(p.y)}" r="4"/>`).join('')}
    </svg>
    <p class="research-unit">${escape(figure.xUnit)}</p>
    <ul class="research-key-points">${figure.highlight.map(p => `<li>${p.y === 0 ? 'Break-even · ' : ''}${p.x}% avoided · ${p.y} net units</li>`).join('')}</ul>
    ${dataTable([figure.xUnit, figure.yUnit], figure.points.map(p => [`${p.x}%`, p.y]), 'Net platform benefit by downstream cost avoided')}`;
}

const visual = { bar: bars, matrix, 'stage-gated': roadmap, line };

export function renderFigure(key, figure, available) {
  if (!figure || !visual[figure.type]) throw new Error(`Unknown research figure ${key}`);
  return `<figure class="research-figure" id="figure-${escape(key)}"><p class="eyebrow">${escape(figure.classification ?? 'Figure')}</p><h3>${escape(figure.title ?? key)}</h3>${visual[figure.type](figure)}
    <figcaption>${escape(figure.caption)}${figure.sources?.length ? ` ${citation(figure.sources, available)}` : ''}</figcaption></figure>`;
}

const inputs = {
  downstream: ['Downstream development cost', 'cost units'],
  modularity: ['Modularity investment', 'cost units'],
  delay: ['Delayed-entry opportunity cost', 'cost units'],
  reusePercent: ['Downstream cost avoided', '%'],
};

export function renderSimulator(spec) {
  const values = Object.keys(inputs).map(key => spec.inputs[key].default);
  const result = calculateEconomics(...values);
  return `<section class="prototype-box research-simulator" id="platform-economics" aria-labelledby="sim-heading">
    <h3 id="sim-heading">Platform economics simulator</h3>
    <p id="sim-caption">${escape(spec.caption)}</p>
    <form data-economics aria-describedby="sim-caption">
      <fieldset><legend>Scenario inputs</legend>
      ${Object.entries(inputs).map(([key, [label, unit]]) => {
        const config = spec.inputs[key];
        return `<label for="sim-${key}">${label} (${unit})</label><input id="sim-${key}" name="${key}" type="number" min="${config.min}" max="${config.max}" step="${config.step}" value="${config.default}" required>`;
      }).join('')}
      </fieldset><div class="research-actions"><button class="button" type="submit">Calculate</button><button class="button secondary" type="reset">Reset</button></div>
      <div role="status" aria-atomic="true"><dl class="research-metrics">
        <div><dt>Net platform benefit</dt><dd><output data-metric="net">${formatValue(result.net)} cost units</output></dd></div>
        <div><dt>Development cost avoided</dt><dd><output data-metric="avoided">${formatValue(result.avoided)} cost units</output></dd></div>
        <div><dt>Break-even threshold</dt><dd><output data-metric="threshold">${thresholdLabel(result.threshold)}</output></dd></div>
      </dl></div>
    </form><noscript><p>Enable JavaScript to change the illustrative scenario.</p></noscript>
  </section>`;
}
