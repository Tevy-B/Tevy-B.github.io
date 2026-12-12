const labels = {
  quit: "Quit rate",
  satisfaction: "Job satisfaction",
  balance: "Work–life balance",
  life: "Life satisfaction",
  recommend: "Recommend to friends",
};
const surveyKeys = ["satisfaction", "balance", "life", "recommend"];
const armLabel = {hybrid: "Hybrid eligible", office: "Office control"};
const signed = (v, digits) => (v < 0 ? "−" : "+") + Math.abs(v).toFixed(digits);
const rate = v => v.toFixed(2) + "%";
const byId = id => document.getElementById(id);
const reversed = groups => [...groups].reverse();

function axis(ticks, min, max, unit = "") {
  return `<div class="axis" aria-hidden="true">${ticks.map(tick =>
    `<span style="--x:${100 * (tick - min) / (max - min)}%">${tick}${unit}</span>`).join("")}</div>`;
}

function bars(groups, max, countLabel, valueLabel) {
  return reversed(groups).map(group => `<div class="bar-row ${group.group}">
    <div class="bar-label"><span class="arm">${armLabel[group.group]}</span>
    <span class="bar-detail"><strong>${valueLabel(group.value)}</strong><span>${countLabel(group)}</span></span></div>
    <div class="track" aria-hidden="true"><span style="width:${100 * group.value / max}%"></span></div>
    </div>`).join("");
}

function surveyChart(metrics) {
  return `<p class="chart-unit">Mean score · 0–10 points</p>` + surveyKeys.map(key => {
    const {groups, difference} = metrics[key];
    const [office, hybrid] = groups;
    return `<div class="dot-row">
      <div class="row-title"><h3>${labels[key]}</h3><strong>${signed(difference, 3)} points</strong></div>
      <div class="mean-plot" aria-hidden="true" style="--l:${office.value * 10}%;--r:${hybrid.value * 10}%">
      <span class="connector"></span><i class="office"></i><i class="hybrid"></i></div>
      <div class="direct-values">${reversed(groups).map(g =>
        `<span class="${g.group}">${armLabel[g.group]} <strong>${g.value.toFixed(3)}</strong> <small>n = ${g.n}</small></span>`).join("")}</div>
      </div>`;
  }).join("") + axis([0, 2, 4, 6, 8, 10], 0, 10);
}

function distributionsChart(key, data, metrics, max) {
  const [office, hybrid] = data[key];
  const [officeGroup, hybridGroup] = metrics[key].groups;
  const share = (count, n) => 100 * count / n;
  const columns = hybrid.map((count, score) =>
    `<div class="bin"><div class="bin-bars"><i class="hybrid" style="height:${100 * share(count, hybridGroup.n) / max}%"></i>
    <i class="office" style="height:${100 * share(office[score], officeGroup.n) / max}%"></i></div><span>${score}</span></div>`).join("");
  const topShare = (counts, group) => share(counts[9] + counts[10], group.n).toFixed(1) + "%";
  return `<article class="pane"><h3>${labels[key]}</h3><p class="chart-unit">Share of valid responses · %</p>
    <div class="hist" aria-hidden="true"><div class="hist-axis"><span>${max}%</span><span>${max / 2}%</span><span>0%</span></div>
    <div class="bins">${columns}</div></div><p class="axis-title">Score (0–10)</p>
    <p class="share" role="status"><strong>${labels[key]} · scored 9 or 10</strong> <span class="hybrid">Hybrid ${topShare(hybrid, hybridGroup)}</span>
    <span class="office">Office ${topShare(office, officeGroup)}</span></p></article>`;
}

function effectPanel(metrics, keys, title, unit, ticks, digits) {
  const min = ticks[0];
  const max = ticks.at(-1);
  const position = value => 100 * (value - min) / (max - min) + "%";
  return `<article class="pane"><h3>${title}</h3><p class="chart-unit">${unit} · hybrid minus office</p>` +
    keys.map(key => {
      const {difference, interval, groups} = metrics[key];
      return `<div class="effect-row"><div class="row-title"><h4>${labels[key]}</h4>
        <strong>${signed(difference, digits)}</strong></div>
        <div class="effect-track" aria-hidden="true" style="--zero:${position(0)};--l:${position(interval[0])};--r:${position(interval[1])};--x:${position(difference)}">
        <i class="zero"></i><i class="whisker"></i><i class="estimate"></i></div>
        <p class="fine">95% CI ${signed(interval[0], digits)} to ${signed(interval[1], digits)} · n = ${groups[0].n + groups[1].n}</p></div>`;
    }).join("") + axis(ticks, min, max) + "</article>";
}

function table(title, headers, rows) {
  return `<details><summary>${title}</summary><table><caption>${title}</caption>
    <thead><tr>${headers.map(text => `<th scope="col">${text}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([head, ...cells]) => `<tr><th scope="row">${head}</th>${cells.map(text =>
      `<td>${text}</td>`).join("")}</tr>`).join("")}</tbody></table></details>`;
}

function render(data) {
  const {metrics, distributions, subgroups} = data;
  const {quit} = metrics;
  const quitCount = g => `${g.events} quits / ${g.n} assigned`;
  byId("headline").textContent = signed(quit.difference, 2);
  byId("quit-chart").innerHTML = bars(quit.groups, 10, quitCount, rate)
    + axis([0, 2, 4, 6, 8, 10], 0, 10, "%");
  byId("survey-chart").innerHTML = surveyChart(metrics);
  const selector = byId("survey-item");
  selector.replaceChildren(...surveyKeys.map(key => new Option(labels[key], key)));
  const maxShare = Math.max(...surveyKeys.flatMap(key => distributions[key].flatMap((bins, index) =>
    bins.map(count => 100 * count / metrics[key].groups[index].n))));
  const distributionMax = Math.ceil(maxShare / 10) * 10;
  const showDistribution = () => {
    const key = selector.value;
    for (const group of metrics[key].groups) {
      byId(group.group + "-distribution-n").textContent = "· n = " + group.n;
    }
    byId("distribution-chart").innerHTML = distributionsChart(key, distributions, metrics, distributionMax);
  };
  selector.addEventListener("change", showDistribution);
  selector.disabled = false;
  showDistribution();
  byId("interval-chart").innerHTML =
    effectPanel(metrics, ["quit"], "Quit-rate difference", "Percentage points", [-5, -4, -3, -2, -1, 0, 1], 2)
    + effectPanel(metrics, surveyKeys, "Survey score differences", "Score points", [-.25, 0, .25, .5, .75, 1], 3);

  const coverage = key => bars(metrics[key].groups.map((g, i) => ({...g,
    assigned: quit.groups[i].n, value: 100 * g.n / quit.groups[i].n})), 100,
    g => `${g.n} / ${g.assigned} · ${g.assigned - g.n} missing`, v => v.toFixed(1) + "%");
  const sameCoverage = surveyKeys.every(key => metrics[key].groups.every((group, i) =>
    group.n === metrics.satisfaction.groups[i].n));
  const surveyCoverage = sameCoverage ? coverage("satisfaction") :
    surveyKeys.map(key => `<h4>${labels[key]}</h4>` + coverage(key)).join("");
  byId("coverage-chart").innerHTML = `<article class="pane"><h3>Quit records</h3>${coverage("quit")}</article>
    <article class="pane"><h3>${sameCoverage ? "Each of the four survey items" : "End-line survey"}</h3>${surveyCoverage}
    <p class="fine">Missing includes assigned employees without a valid recorded score.</p></article>`;

  const segments = ["Non-managers", "Managers", "Women", "Men", "Commute up to 90 min", "Commute over 90 min"];
  byId("subgroup-chart").innerHTML = segments.map(segment => `<article class="pane"><h3>${segment}</h3>
    ${bars(subgroups[segment], 10, quitCount, rate)}${axis([0,5,10],0,10,"%")}</article>`).join("");
  byId("data-tables").innerHTML = table("Outcome estimates and 95% intervals",
    ["Outcome", "Hybrid eligible", "Office control", "Difference (95% CI)"],
    Object.entries(metrics).map(([key, m]) => {
      const format = g => key === "quit" ? `${rate(g.value)} · ${g.events}/${g.n}` : `${g.value.toFixed(3)} · n = ${g.n}`;
      const digits = key === "quit" ? 2 : 3;
      return [labels[key], ...reversed(m.groups).map(format),
        `${signed(m.difference, digits)} ${key === "quit" ? "pp" : "points"} (${m.interval.map(v => signed(v, digits)).join(" to ")})`];
    })) + table("Response distribution counts", ["Item", "Score", "Hybrid", "Office"],
      surveyKeys.flatMap(key => distributions[key][1].map((count, score) =>
        [labels[key], score, count, distributions[key][0][score]])))
    + table("Outcome coverage", ["Outcome", "Hybrid valid / assigned", "Office valid / assigned"],
      Object.entries(metrics).map(([key, m]) => [
        labels[key], `${m.groups[1].n} / ${quit.groups[1].n}`, `${m.groups[0].n} / ${quit.groups[0].n}`]))
    + table("Exploratory subgroup quit rates", ["Subgroup", "Hybrid quits / assigned (rate)", "Office quits / assigned (rate)"],
      segments.map(segment => [segment, ...reversed(subgroups[segment]).map(g => `${g.events} / ${g.n} (${rate(g.value)})`)]));
}

fetch("aggregates.json").then(response => {
  if (!response.ok) throw new Error("Could not load aggregates");
  return response.json();
}).then(render).catch(() => {
  const status = byId("chart-error");
  status.textContent = "Figures could not load. Download the aggregates in Data & methods.";
  status.hidden = false;
});
