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
    <td>${r.denominator === null ? "—" : display(r.denominator)}</td><td>${r.sparse ? 'Suppressed' : pct(r.share)}</td></tr>`).join('')}</tbody>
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

function compareMonths(active, ratings, themes) {
  return active.map(month => {
    const stars = [1, 2, 3, 4, 5].map(score =>
      sum(ratings.filter(r => r.month === month && r.rating === score)));
    const total = stars.reduce((a, b) => a + b, 0);
    const low = stars[0] + stars[1];
    const friction = data.journeys.map(label => ({
      label, n: sum(themes.filter(r => r.month === month && r.journey === label && r.sentiment === 'friction')),
    }));
    return {month, stars, total, low, friction};
  });
}

function renderMix(comparison) {
  const mixRows = comparison.flatMap(({month, stars, total}) => rowsFor(stars.map((n, i) =>
    ({label: monthLabel(month) + ' · ' + (i + 1) + ' stars', n})), total));
  const legend = [1, 2, 3, 4, 5].map((score, i) =>
    '<span><i class="swatch mix-' + i + '"></i>' + score + '★</span>').join('');
  const stack = comparison.map(({month, stars, total}) =>
    '<div class="mix-row"><span>' + monthLabel(month).split(' ')[0] +
    '</span><div class="mix-track">' + stars.map((n, i) => {
      const share = rate(n, total) ?? 0;
      return '<span class="mix-' + i + '" style="width:' + share + '%" title="' +
        (i + 1) + ' stars · ' + pct(share) + '"></span>';
    }).join('') + '</div></div>').join('');
  byId('mix').innerHTML = '<div class="mix-key">' + legend + '</div><div aria-hidden="true">' +
    stack + '</div>' + table(mixRows, 'Rating mix by month');
  const first = comparison[0], last = comparison[comparison.length - 1];
  const topShare = month => rate(month.stars[3] + month.stars[4], month.total);
  byId('mix-take').textContent = comparison.length > 1
    ? 'The 4–5-star share moved from ' + pct(topShare(first)) + ' in ' + monthLabel(first.month) +
      ' to ' + pct(topShare(last)) + ' in ' + monthLabel(last.month) +
      '. The makeup of the people leaving reviews may have shifted as volume changed.'
    : pct(topShare(first)) + ' of written reviews were 4–5 stars in ' + monthLabel(first.month) + '.';
  return mixRows;
}

function renderFixedAnalysis() {
  const source = data.january_daily ?? [];
  if (!source.length) return;
  const total = sum(data.ratings);
  const low = sum(data.ratings.filter(row => row.rating <= 2));
  const trading = sum(data.themes.filter(row => row.journey === 'Trading' && row.sentiment === 'friction'));
  const burst = source.filter(row => row.day >= '2021-01-28' && row.day <= '2021-01-31');
  const count = field => burst.reduce((n, row) => n + row[field], 0);
  const rows = [
    ...rowsFor([{label: 'Full Jan–Apr sample', n: trading}], low),
    ...rowsFor([{label: 'Excluding Jan 28–31', n: trading - count('trading'), className: 'exclusion'}], low - count('low')),
  ];
  byId('sensitivity-chart').innerHTML = bars(rows, 20, 'share', 'Share, from 0 to 20 percent') +
    table(rows, 'Trading-friction rule matches in the full study and after excluding the January surge');
  byId('sensitivity-take').textContent = 'Trading was the most frequently coded friction theme. Using unrounded shares, the match rate rose by ' +
    (rows[1].share - rows[0].share).toFixed(2) + ' percentage points after removing the four days.';
  byId('january-take').innerHTML = '<strong>' + pct(rate(count('volume'), total)) +
    ' of all written reviews in the full Jan–Apr sample</strong> came from Jan 28–31 (' +
    display(count('volume')) + ' of ' + display(total) + ').';

  const days = Array.from({length: 31}, (_, index) => {
    const day = '2021-01-' + String(index + 1).padStart(2, '0');
    return source.find(row => row.day === day) ?? {day, volume: 0, low: 0, trading: 0};
  });
  const maximum = Math.max(4000, Math.ceil(Math.max(...days.map(d => d.volume)) / 4000) * 4000);
  const ticks = [1,.75,.5,.25,0].map(tick => '<span>' + display(maximum * tick) + '</span>').join('');
  const columns = days.map(row => '<i class="' + (row.day >= '2021-01-28' ? 'surge' : '') +
    '" title="' + row.day + ' · ' + display(row.volume) + ' reviews" style="height:' +
    (row.volume / maximum * 100) + '%"></i>').join('');
  const dailyRows = days.flatMap(row => [
    {label: row.day + ' · Written reviews', n: row.volume, denominator: null, share: null},
    ...rowsFor([{label: row.day + ' · 1–2 stars', n: row.low, sparse: row.volume < 30}], row.volume),
    ...rowsFor([{label: row.day + ' · Trading friction', n: row.trading, sparse: row.low < 30}], row.low),
  ]);
  byId('january').innerHTML = '<div class="daily-grid" aria-hidden="true"><div class="daily-axis">' +
    ticks + '</div><div class="daily-plot">' + columns +
    '</div><div class="daily-ticks"><span>Jan 1</span><span>Jan 10</span><span>Jan 20</span><span>Jan 31</span></div></div>' +
    '<div class="surge-days">' + burst.map(row =>
      '<span>Jan ' + row.day.slice(-2) + '<strong>' + display(row.volume) + '</strong></span>'
    ).join('') + '</div>' +
    table(dailyRows, 'Daily January volume, rating mix and coded trading friction');

}

function renderHeatmap(comparison, scale) {
  const heatRows = comparison.flatMap(({month, low, friction}) =>
    rowsFor(friction.map(row => ({...row, label: monthLabel(month) + ' · ' + row.label, sparse: low < 30})), low));
  const headers = comparison.map(({month}) => '<th scope="col">' + monthLabel(month).split(' ')[0] + '</th>').join('');
  const grid = data.journeys.map((label, index) => {
    const cells = comparison.map(({low, friction}) => {
      const n = friction[index].n;
      const value = low >= 30 ? rate(n, low) : null;
      const intensity = (value ?? 0) / scale;
      const shade = 97 - 53 * intensity;
      return '<td style="background-color:hsl(270 42% ' + shade + '%);color:' +
        (intensity > .65 ? '#fff' : '#221832') + '" title="' + display(n) + ' / ' + display(low) + '">' +
        pct(value) + '</td>';
    }).join('');
    return '<tr><th scope="row">' + label + '</th>' + cells + '</tr>';
  }).join('');
  byId('heatmap').innerHTML = '<table class="heat-table"><caption>Darker cells show a higher share. A dash means fewer than 30 low-rated reviews.</caption><thead><tr><th scope="col">Journey</th>' +
    headers + '</tr></thead><tbody>' + grid + '</tbody></table>' +
    table(heatRows, 'Monthly friction counts and low-rating denominators');
  const eligible = comparison.filter(row => row.low >= 30);
  const leads = eligible.filter(({friction}) => {
    const trading = friction.find(row => row.label === 'Trading').n;
    return trading > Math.max(...friction.filter(row => row.label !== 'Trading').map(row => row.n));
  }).length;
  byId('heatmap-take').textContent = eligible.length
    ? 'Trading was the most frequently coded friction theme in ' + leads + ' of ' + eligible.length +
      ' eligible months in this selection. The lower-volume months help test whether the ranking depends on the review surge.'
    : 'The selected months have too few low-rated reviews for a journey comparison.';
  return heatRows;
}

function renderTradingContext(friction) {
  const trading = friction.find(row => row.label === 'Trading');
  const contexts = data.contexts.filter(r => selected(r) && r.journey === 'Trading' && r.sentiment === 'friction');
  const rows = rowsFor([
    {label: 'App usability cues', context: 'app usability', className: 'context-ui'},
    {label: 'Policy or service cues', context: 'policy or service', className: 'context-policy'},
    {label: 'Unclear context', context: 'unclear', className: 'context-unclear'},
  ].map(row => ({...row, n: sum(contexts.filter(r => r.context === row.context))})), trading.n);
  byId('context-chart').innerHTML = bars(rows, 100) + table(rows, 'Trading friction context counts');
  byId('context-take').textContent = trading.n
    ? 'Policy or service cues appeared in ' + pct(rows[1].share) + ' of the selected trading-friction reviews. App usability cues appeared in ' +
      pct(rows[0].share) + '. A review can contribute to multiple bars. These terms help frame follow-up questions about where the problem occurred.'
    : 'No written reviews in this selection matched the trading friction rules.';
  return rows;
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
      ? `${leader.label} ${leader.n === runnerUp.n ? 'tied for most frequently coded' : 'was most frequently coded'} at ${pct(leader.share)}${leader.n > runnerUp.n ? `, ${(leader.share - runnerUp.share).toFixed(1)} percentage points ahead of ${runnerUp.label.toLowerCase()}` : ''}.`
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
  const active = months.filter(month => selected({month}));
  const comparison = compareMonths(active, ratings, themes);
  const mix = renderMix(comparison);
  const heatmap = renderHeatmap(comparison, scale);
  const context = renderTradingContext(friction);
  byId('summary-take').textContent = friction[0].n
    ? friction[0].label + ' was the most frequently coded friction theme in this selection at ' +
      pct(friction[0].share) + ' of low-rated reviews. ' +
      (praise[0].n ? praise[0].label + ' led coded praise at ' + pct(praise[0].share) +
        ' of high-rated reviews.' +
        (friction[0].label === praise[0].label ? ' The same journey can work well for some reviewers and surface problems for others.' : '') : '')
    : 'No low-rated review in this selection matched the journey and friction rules. The rating distribution still includes all written reviews.';
  downloadRows = [['rating', ratingRows], ['friction', friction], ['praise', praise], ['monthly_1_2_star', trend],
    ['monthly_rating_mix', mix], ['monthly_friction', heatmap], ['trading_context', context]]
    .flatMap(([metric, rows]) => rows.map(r => ['Robinhood', start, end, metric, r.label, r.n, r.denominator, r.sparse ? '' : r.share?.toFixed(4) ?? '']));
}

function download() {
  const headers = ['app', 'start_month', 'end_month', 'metric', 'category', 'count', 'denominator', 'share_percent'];
  const csv = [headers, ...downloadRows].map(row => row.join(',')).join('\r\n') + '\r\n';
  const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mobile-brokerage-review-aggregates.csv';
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
    byId('to').value = months[months.length - 1];
    render();
  };
  byId('reset').addEventListener('click', reset);
  byId('export').addEventListener('click', download);
  renderFixedAnalysis();
  reset();
}
init().catch(() => {
  byId('views').hidden = true;
  byId('status').textContent = 'Review aggregates could not be loaded. Reload the page to try again.';
});
