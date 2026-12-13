const DATA_PATH = "./data/parsed/";
const state = {
  schedule: [],
  results: [],
  activeTab: "archers",
};

const elements = {
  season: document.querySelector("#season-label"),
  style: document.querySelector("#style-filter"),
  division: document.querySelector("#division-filter"),
  round: document.querySelector("#round-filter"),
  search: document.querySelector("#search-input"),
  archerCount: document.querySelector("#archer-count"),
  fixtureCount: document.querySelector("#fixture-count"),
  archers: document.querySelector("#archer-rows"),
  top: document.querySelector("#top-archers"),
  schedule: document.querySelector("#schedule-groups"),
  emptyArchers: document.querySelector("#empty-archers"),
  emptySchedule: document.querySelector("#empty-schedule"),
  statArchers: document.querySelector("#stat-archers"),
  statClubs: document.querySelector("#stat-clubs"),
  statScores: document.querySelector("#stat-scores"),
  statRounds: document.querySelector("#stat-rounds"),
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
    style: elements.style.value,
    division: elements.division.value,
    round: elements.round.value === "" ? null : Number(elements.round.value),
    search: elements.search.value.trim().toLocaleLowerCase("sv"),
  };
}

function matchesSearch(text, query) {
  return !query || text.toLocaleLowerCase("sv").includes(query);
}

function filteredData() {
  const filters = getSelections();
  const schedule = state.schedule.filter((fixture) =>
    (!filters.style || fixture.style === filters.style)
    && (!filters.division || fixture.division === filters.division)
    && (filters.round === null || fixture.round === filters.round)
    && matchesSearch(`${fixture.home_team} ${fixture.away_team}`, filters.search),
  );
  const results = state.results.filter((result) =>
    (!filters.style || result.style === filters.style)
    && (!filters.division || result.division === filters.division)
    && (filters.round === null || result.round === filters.round)
    && matchesSearch(`${result.archer} ${result.club}`, filters.search),
  );
  return { schedule, results };
}

function groupArchers(results) {
  const grouped = new Map();
  for (const result of results) {
    const key = `${result.club}\u0000${result.archer}`;
    if (!grouped.has(key)) {
      grouped.set(key, {
        archer: result.archer,
        club: result.club,
        rounds: new Set(),
        total: 0,
        best: 0,
      });
    }
    const archer = grouped.get(key);
    archer.rounds.add(result.round);
    archer.total += Number(result.score) || 0;
    archer.best = Math.max(archer.best, Number(result.score) || 0);
  }
  return [...grouped.values()]
    .map((archer) => ({
      ...archer,
      roundCount: archer.rounds.size,
      average: archer.total / archer.rounds.size,
    }))
    .sort((a, b) => b.total - a.total || b.average - a.average || a.archer.localeCompare(b.archer, "sv"));
}

function renderStats(schedule, results, archers) {
  elements.statArchers.textContent = archers.length.toLocaleString("sv");
  elements.statClubs.textContent = unique(results.map((result) => result.club)).length.toLocaleString("sv");
  elements.statScores.textContent = results.length.toLocaleString("sv");
  elements.statRounds.textContent = unique(schedule.map((fixture) => fixture.round)).length.toLocaleString("sv");
}

function renderTop(archers) {
  elements.top.innerHTML = archers.slice(0, 3).map((archer, index) => `
    <article class="podium-card">
      <span class="podium-rank">${String(index + 1).padStart(2, "0")}</span>
      <div class="podium-copy">
        <div class="podium-name">${escapeHtml(archer.archer)}</div>
        <div class="podium-club">${escapeHtml(archer.club)}</div>
      </div>
      <span class="podium-score">${archer.total.toLocaleString("sv")}<small>POÄNG</small></span>
    </article>
  `).join("");
}

function renderArchers(archers) {
  elements.archerCount.textContent = archers.length.toLocaleString("sv");
  renderTop(archers);
  elements.archers.innerHTML = archers.map((archer, index) => `
    <tr>
      <td class="rank-cell">${String(index + 1).padStart(2, "0")}</td>
      <td class="archer-cell">${escapeHtml(archer.archer)}</td>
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
  renderStats(schedule, results, archers);
  renderArchers(archers);
  renderSchedule(schedule);
}

function updateDivisions() {
  const previous = elements.division.value;
  const divisions = unique(
    state.schedule
      .filter((fixture) => !elements.style.value || fixture.style === elements.style.value)
      .map((fixture) => fixture.division),
  ).sort((a, b) => a.localeCompare(b, "sv", { numeric: true }));
  populateSelect(elements.division, divisions.map((value) => [value, value]), "Alla divisioner");
  if (divisions.includes(previous)) elements.division.value = previous;
}

function updateRounds() {
  const previous = elements.round.value;
  const fixtures = state.schedule.filter((fixture) =>
    (!elements.style.value || fixture.style === elements.style.value)
    && (!elements.division.value || fixture.division === elements.division.value),
  );
  const rounds = unique(fixtures.map((fixture) => fixture.round)).sort((a, b) => a - b);
  populateSelect(elements.round, rounds.map((value) => [value, `Omgång ${value}`]), "Alla omgångar");
  if (rounds.includes(Number(previous))) elements.round.value = previous;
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
}

function initializeFilters() {
  const styles = unique(state.schedule.map((fixture) => fixture.style))
    .sort((a, b) => a.localeCompare(b, "sv"));
  populateSelect(elements.style, styles.map((value) => [value, value]), "Alla bågklasser");
  elements.style.addEventListener("change", () => {
    updateDivisions();
    updateRounds();
    render();
  });
  elements.division.addEventListener("change", () => {
    updateRounds();
    render();
  });
  elements.round.addEventListener("change", render);
  elements.search.addEventListener("input", render);
  elements.tabs[0].addEventListener("click", () => setActiveTab("archers"));
  elements.tabs[1].addEventListener("click", () => setActiveTab("schedule"));
  updateDivisions();
  updateRounds();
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
  const season = unique(state.schedule.map((fixture) => fixture.season).filter(Boolean));
  elements.season.textContent = season.join(" · ") || "Resultat tillgängliga";
  initializeFilters();
  render();
}

loadData().catch((error) => {
  console.error(error);
  elements.season.textContent = "Resultaten kunde inte laddas";
  document.querySelector(".content-panel").innerHTML = `
    <p class="empty-state">Kunde inte läsa resultatfilerna. Kontrollera att data/parsed/schedule.json och
    data/parsed/archer_results.json finns publicerade tillsammans med sidan.</p>
  `;
});
