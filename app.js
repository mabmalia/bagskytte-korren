const DATA_PATH = "./data/parsed/";
const state = {
  schedule: [],
  results: [],
  activeTab: "archers",
};

const elements = {
  season: document.querySelector("#season-filter"),
  style: document.querySelector("#style-filter"),
  division: document.querySelector("#division-filter"),
  divisionLabel: document.querySelector("#category-filter-label"),
  search: document.querySelector("#search-input"),
  archerCount: document.querySelector("#archer-count"),
  fixtureCount: document.querySelector("#fixture-count"),
  archers: document.querySelector("#archer-rows"),
  schedule: document.querySelector("#schedule-groups"),
  emptyArchers: document.querySelector("#empty-archers"),
  emptySchedule: document.querySelector("#empty-schedule"),
  statSeniors: document.querySelector("#stat-seniors"),
  statJuniors: document.querySelector("#stat-juniors"),
  statClubs: document.querySelector("#stat-clubs"),
  statPoints: document.querySelector("#stat-points"),
  tabs: [...document.querySelectorAll(".tab")],
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function unique(values) {
  return [...new Set(values)];
}

function populateSelect(select, options, allLabel) {
  select.replaceChildren(new Option(allLabel, ""));
  for (const [value, label] of options) {
    select.add(new Option(label, value));
  }
}

function getSelections() {
  return {
    season: elements.season.value,
    style: elements.style.value,
    division: elements.division.value,
    search: elements.search.value.trim().toLocaleLowerCase("sv"),
  };
}

function matchesSearch(text, query) {
  return !query || text.toLocaleLowerCase("sv").includes(query);
}

function filteredData() {
  const filters = getSelections();
  const schedule = state.schedule.filter((fixture) =>
    (!filters.season || fixture.season === filters.season)
    && (!filters.style || fixture.style === filters.style)
    && (state.activeTab !== "schedule" || !filters.division || fixture.division === filters.division)
    && matchesSearch(`${fixture.home_team} ${fixture.away_team}`, filters.search),
  );
  const results = state.results.filter((result) =>
    (!filters.season || result.season === filters.season)
    && (!filters.style || result.style === filters.style)
    && (state.activeTab !== "archers" || !filters.division || result.class === filters.division)
    && matchesSearch(`${result.archer} ${result.club}`, filters.search),
  );
  return { schedule, results };
}

function groupArchers(results) {
  const grouped = new Map();
  const officialTotals = new Set();
  for (const result of results) {
    const key = `${result.class}\u0000${result.archer_type}\u0000${result.club}\u0000${result.archer}`;
    const totalScore = Number(result.total_score);
    const hasOfficialTotal = result.total_score !== null
      && result.total_score !== undefined
      && Number.isFinite(totalScore);
    if (!grouped.has(key)) {
      grouped.set(key, {
        archer: result.archer,
        class: result.class,
        club: result.club,
        rounds: new Set(),
        total: hasOfficialTotal ? totalScore : 0,
        roundTotal: 0,
      });
    }
    const archer = grouped.get(key);
    archer.rounds.add(result.round);
    const score = Number(result.score) || 0;
    archer.roundTotal += score;
    if (hasOfficialTotal) {
      archer.total = totalScore;
      officialTotals.add(key);
    } else if (!officialTotals.has(key)) {
      archer.total += score;
    }
  }
  return [...grouped.values()]
    .map(({ rounds, roundTotal, ...archer }) => ({
      ...archer,
      roundCount: rounds.size,
      average: roundTotal / rounds.size,
    }))
    .sort((a, b) => b.total - a.total || b.average - a.average || a.archer.localeCompare(b.archer, "sv"));
}

function renderStats(results) {
  const countArchers = (type) => unique(
    results
      .filter((result) => result.archer_type === type)
      .map((result) => `${result.club}\u0000${result.archer}`),
  ).length;
  elements.statSeniors.textContent = countArchers("senior").toLocaleString("sv");
  elements.statJuniors.textContent = countArchers("junior").toLocaleString("sv");
  elements.statClubs.textContent = unique(results.map((result) => result.club)).length.toLocaleString("sv");
  elements.statPoints.textContent = results
    .reduce((total, result) => total + (Number(result.score) || 0), 0)
    .toLocaleString("sv");
}

function renderArchers(archers) {
  elements.archerCount.textContent = archers.length.toLocaleString("sv");
  elements.archers.innerHTML = archers.map((archer, index) => `
    <tr>
      <td class="rank-cell">${String(index + 1).padStart(2, "0")}</td>
      <td class="archer-cell">${escapeHtml(archer.archer)}</td>
      <td class="class-cell">${escapeHtml(archer.class)}</td>
      <td class="club-cell">${escapeHtml(archer.club)}</td>
      <td class="numeric score-cell">${archer.roundCount}</td>
      <td class="numeric score-cell">${archer.average.toLocaleString("sv", { maximumFractionDigits: 1 })}</td>
      <td class="numeric total-cell">${archer.total.toLocaleString("sv")}</td>
    </tr>
  `).join("");
  elements.emptyArchers.hidden = archers.length > 0;
}

function renderSchedule(schedule) {
  const groups = new Map();
  for (const fixture of schedule) {
    if (!groups.has(fixture.round)) {
      groups.set(fixture.round, { date: fixture.date_range, fixtures: [] });
    }
    groups.get(fixture.round).fixtures.push(fixture);
  }

  const rounds = [...groups.entries()].sort(([a], [b]) => a - b);
  elements.fixtureCount.textContent = schedule.length.toLocaleString("sv");
  elements.schedule.innerHTML = rounds.map(([round, group]) => `
    <section class="round-group">
      <div class="round-heading">
        <strong>Omgång ${round}</strong>
        <span>${escapeHtml(group.date || "")}</span>
      </div>
      ${group.fixtures.map((fixture) => `
        <div class="fixture-row">
          <span class="fixture-team">${escapeHtml(fixture.home_team)}</span>
          <span class="fixture-vs">MÖTER</span>
          <span class="fixture-team">${escapeHtml(fixture.away_team)}</span>
        </div>
      `).join("")}
    </section>
  `).join("");
  elements.emptySchedule.hidden = schedule.length > 0;
}

function render() {
  const { schedule, results } = filteredData();
  const archers = groupArchers(results);
  renderStats(results);
  renderArchers(archers);
  renderSchedule(schedule);
}

function updateStyles() {
  const previous = elements.style.value;
  const data = state.activeTab === "archers" ? state.results : state.schedule;
  const styles = unique(
    data
      .filter((item) => !elements.season.value || item.season === elements.season.value)
      .map((item) => item.style),
  ).sort((a, b) => a.localeCompare(b, "sv"));
  populateSelect(elements.style, styles.map((value) => [value, value]), "Alla bågklasser");
  if (styles.includes(previous)) elements.style.value = previous;
}

function updateDivisions() {
  const previous = elements.division.value;
  const isArcherView = state.activeTab === "archers";
  const data = isArcherView ? state.results : state.schedule;
  const categories = unique(
    data
      .filter((item) =>
        (!elements.season.value || item.season === elements.season.value)
        && (!elements.style.value || item.style === elements.style.value),
      )
      .map((item) => isArcherView ? item.class : item.division)
      .filter(Boolean),
  ).sort((a, b) => a.localeCompare(b, "sv", { numeric: true }));
  const options = categories.map((category) => [category, category]);
  const label = isArcherView ? "KLASS" : "DIVISION";
  elements.divisionLabel.textContent = label;
  elements.division.setAttribute("aria-label", `Filtrera på ${label.toLocaleLowerCase("sv")}`);
  populateSelect(
    elements.division,
    options,
    isArcherView ? "Alla klasser" : "Alla divisioner",
  );
  if (options.some(([value]) => value === previous)) elements.division.value = previous;
}

function setActiveTab(tabName) {
  state.activeTab = tabName;
  for (const tab of elements.tabs) {
    const selected = tab.id === `${tabName}-tab`;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  }
  document.querySelector("#archers-panel").hidden = tabName !== "archers";
  document.querySelector("#schedule-panel").hidden = tabName !== "schedule";
  updateStyles();
  updateDivisions();
  render();
}

function initializeFilters() {
  const seasons = unique(state.schedule.map((fixture) => fixture.season).filter(Boolean))
    .sort((a, b) => Number(b.slice(0, 4)) - Number(a.slice(0, 4)));
  populateSelect(elements.season, seasons.map((value) => [value, value]), "Alla säsonger");
  const now = new Date();
  const seasonStart = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
  const currentSeason = `${seasonStart}/${seasonStart + 1}`;
  elements.season.value = seasons.includes(currentSeason) ? currentSeason : seasons[0] || "";

  elements.season.addEventListener("change", () => {
    updateStyles();
    updateDivisions();
    render();
  });
  elements.style.addEventListener("change", () => {
    updateDivisions();
    render();
  });
  elements.division.addEventListener("change", render);
  elements.search.addEventListener("input", render);
  elements.tabs[0].addEventListener("click", () => setActiveTab("archers"));
  elements.tabs[1].addEventListener("click", () => setActiveTab("schedule"));
  setActiveTab(state.activeTab);
}

async function loadData() {
  const [scheduleResponse, resultsResponse] = await Promise.all([
    fetch(`${DATA_PATH}schedule.json`),
    fetch(`${DATA_PATH}archer_results.json`),
  ]);
  if (!scheduleResponse.ok || !resultsResponse.ok) {
    throw new Error("Resultatfilerna kunde inte hämtas.");
  }
  [state.schedule, state.results] = await Promise.all([
    scheduleResponse.json(),
    resultsResponse.json(),
  ]);
  if (!Array.isArray(state.schedule) || !Array.isArray(state.results)) {
    throw new Error("Resultatfilerna har ett ogiltigt format.");
  }
  initializeFilters();
}

loadData().catch((error) => {
  console.error(error);
  document.querySelector(".content-panel").innerHTML = `
    <p class="empty-state">Kunde inte läsa resultatfilerna. Kontrollera att data/parsed/schedule.json och
    data/parsed/archer_results.json finns publicerade tillsammans med sidan.</p>
  `;
});
