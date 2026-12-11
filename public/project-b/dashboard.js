'use strict';

const byId = id => document.getElementById(id);
const number = new Intl.NumberFormat('en-US');
const display = n => number.format(n);
const rate = (n, base) => base ? n / base * 100 : null;
const pct = value => value === null ? '—' : value.toFixed(1) + '%';
const monthLabel = month => new Intl.DateTimeFormat('en-US', {
  month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(new Date(month + '-01T00:00:00Z'));
const sum = rows => rows.reduce((total, row) => total + row.n, 0);
const selected = row => row.month >= byId('from').value && row.month <= byId('to').value;
let data, months, downloadRows;

function rowsFor(values, denominator) {
  return values.map(({label, n, ...other}) => ({
    label, n, denominator, share: rate(n, denominator), ...other,
  }));
}

function bars(rows, scale, mode = 'share', axisLabel = '') {
  const markup = rows.map(({label, n, denominator, share, className = '', sparse}) => {
    const value = mode === 'share' ? share : n;
    const text = mode === 'count' ? display(n) :
      sparse ? `Suppressed · ${display(denominator)} reviews` :
      `${pct(share)} · ${display(n)} / ${display(denominator)}`;
    return `<div><div class="row-top"><span>${label}</span><strong>${text}</strong></div>
      <div class="track" aria-hidden="true"><div class="fill ${className}" style="width:${sparse ? 0 : 100 * (value ?? 0) / scale}%"></div></div></div>`;
  }).join('');
  const tick = value => mode === 'count' ? display(value) : value + '%';
  return `<div class="chart">${markup}</div><div class="axis" aria-label="${axisLabel}">
    ${[0, .25, .5, .75, 1].map(i => `<span>${tick(i * scale)}</span>`).join('')}</div>`;
}

function table(rows, caption) {
  return `<details><summary>View data table</summary><div class="table-wrap"><table>
    <caption>${caption}</caption><thead><tr><th scope="col">Category</th><th scope="col">Count</th>
    <th scope="col">Reviews</th><th scope="col">Share</th></tr></thead>
    <tbody>${rows.map(r => `<tr><th scope="row">${r.label}</th><td>${display(r.n)}</td>
    <td>${display(r.denominator)}</td><td>${r.sparse ? 'Suppressed' : pct(r.share)}</td></tr>`).join('')}</tbody>
    </table></div></details>`;
}

function journeyScale() {
  const peak = Math.max(...data.themes.map(theme => {
    const base = sum(data.ratings.filter(row => row.month === theme.month &&
      (theme.sentiment === 'friction' ? row.rating <= 2 : row.rating >= 4)));
    return rate(theme.n, base) ?? 0;
  }));
  return Math.max(20, Math.ceil(peak / 20) * 20);
}

function render() {
  const start = byId('from').value, end = byId('to').value;
  const window = start === end ? monthLabel(start) : `${monthLabel(start)} – ${monthLabel(end)}`;
  const ratings = data.ratings.filter(selected);
  const themes = data.themes.filter(selected);
  const total = sum(ratings);
  const low = sum(ratings.filter(r => r.rating <= 2));
  const high = sum(ratings.filter(r => r.rating >= 4));
  byId('window').textContent = total ? window : '—';
  byId('total').textContent = display(total);
  byId('low').textContent = pct(rate(low, total));
  byId('status').textContent = total ? `Showing Robinhood · ${window}` :
    'No reviews in this selection. Choose a start month on or before the end month, or reset.';
  byId('views').hidden = !total;
  byId('export').disabled = !total;
  if (!total) return;

  const ratingRows = rowsFor([1, 2, 3, 4, 5].map(rating => ({
    label: rating === 1 ? '1 star' : rating + ' stars',
    n: sum(ratings.filter(r => r.rating === rating)),
    className: rating <= 2 ? 'negative' : rating === 3 ? 'neutral' : '',
  })), total);
  byId('rating').innerHTML = bars(ratingRows, 100) + table(ratingRows, 'Robinhood written review rating distribution');
  byId('rating-take').textContent = `${display(low)} of ${display(total)} written reviews had 1–2 stars.`;

  const themeRows = (sentiment, denominator) => rowsFor(data.journeys.map(label => ({
    label, n: sum(themes.filter(r => r.journey === label && r.sentiment === sentiment)),
  })), denominator);
  const friction = themeRows('friction', low).sort((a,b) => b.n - a.n);
  const praise = themeRows('praise', high).sort((a,b) => b.n - a.n);
  const scale = journeyScale();
  for (const [id, rows] of [['friction', friction], ['praise', praise]]) {
    const leader = rows[0], runnerUp = rows[1];
    byId(id).innerHTML = bars(rows, scale) + table(rows, `Robinhood ${id} by journey`);
    byId(id + '-take').textContent = leader.n
      ? `${leader.label} ${leader.n === runnerUp.n ? 'tied for the lead' : 'led'} at ${pct(leader.share)}${leader.n > runnerUp.n ? `, ${(leader.share - runnerUp.share).toFixed(1)} percentage points ahead of ${runnerUp.label.toLowerCase()}` : ''}.`
      : leader.denominator ? 'No reviews in this cohort matched a journey and sentiment.' : 'No written reviews in this rating cohort.';
  }

  const trend = months.filter(month => selected({month})).map(month => {
    const volume = sum(ratings.filter(r => r.month === month));
    const count = sum(ratings.filter(r => r.month === month && r.rating <= 2));
    return rowsFor([{label: monthLabel(month), n: count, sparse: volume < 30}], volume)[0];
  });
  const volumes = trend.map(row => ({label: row.label, n: row.denominator}));
  const volumeScale = Math.max(4000, Math.ceil(Math.max(...volumes.map(r => r.n)) / 4000) * 4000);
  byId('trend').innerHTML = `<div class="trend-pair"><div><h3>1–2-star share</h3>${bars(trend, 100)}</div>
    <div class="volume"><h3>Written reviews</h3>${bars(volumes, volumeScale, 'count')}</div></div>` + table(trend, 'Monthly review mix and volume');
  const valid = trend.filter(r => !r.sparse);
  const peak = valid.reduce((best, r) => !best || r.share > best.share ? r : best, null);
  byId('trend-take').textContent = peak
    ? `${peak.label} had ${valid.length > 1 ? 'the largest 1–2-star share in this selection' : 'a 1–2-star share'} at ${pct(peak.share)}. Rates are suppressed below 30 reviews.`
    : 'Rates are suppressed below 30 written reviews per month.';
  downloadRows = [['rating', ratingRows], ['friction', friction], ['praise', praise], ['monthly_1_2_star', trend]]
    .flatMap(([metric, rows]) => rows.map(r => ['Robinhood', start, end, metric, r.label, r.n, r.denominator, r.sparse ? '' : r.share?.toFixed(4) ?? '']));
}

function download() {
  const headers = ['app', 'start_month', 'end_month', 'metric', 'category', 'count', 'denominator', 'share_percent'];
  const csv = [headers, ...downloadRows].map(row => row.join(',')).join('\r\n') + '\r\n';
  const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'project-b-aggregates.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function init() {
  const response = await fetch('aggregates.json');
  if (!response.ok) throw Error('Aggregate file unavailable');
  data = await response.json();
  months = [...new Set(data.ratings.map(r => r.month))].sort();
  for (const id of ['from', 'to']) {
    for (const month of months) byId(id).add(new Option(monthLabel(month), month));
    byId(id).addEventListener('change', render);
  }
  const reset = () => {
    byId('from').value = months[0];
    byId('to').value = months.at(-1);
    render();
  };
  byId('reset').addEventListener('click', reset);
  byId('export').addEventListener('click', download);
  reset();
}
init().catch(() => {
  byId('views').hidden = true;
  byId('status').textContent = 'Review aggregates could not be loaded. Reload the page to try again.';
});
