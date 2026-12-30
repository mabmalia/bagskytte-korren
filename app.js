const DATA_PATH = "./data/parsed/";
const ARCHER_PAGE_SIZE = 25;
const state = {
  schedule: [],
  results: [],
  teamResults: [],
  matchResults: new Map(),
  teamArcherResults: new Map(),
  metadata: {},
  activeTab: "archers",
  archerPage: 1,
};

const elements = {
  season: document.querySelector("#season-filter"),
  style: document.querySelector("#style-filter"),
  division: document.querySelector("#division-filter"),
  divisionField: document.querySelector("#class-filter-field"),
  scheduleDivision: document.querySelector("#schedule-division-filter"),
  scheduleDivisionField: document.querySelector("#schedule-division-field"),
  dataUpdated: document.querySelector("#data-updated"),
  search: document.querySelector("#search-input"),
  searchClear: document.querySelector("#search-clear"),
  archerCount: document.querySelector("#archer-count"),
  fixtureCount: document.querySelector("#fixture-count"),
  archerPagination: [...document.querySelectorAll(".archer-pagination")],
  archerPrevious: [...document.querySelectorAll(".archer-previous")],
  archerNext: [...document.querySelectorAll(".archer-next")],
  archerPageStatus: [...document.querySelectorAll(".archer-page-status")],
  archers: document.querySelector("#archer-rows"),
  schedule: document.querySelector("#schedule-groups"),
  standings: document.querySelector("#team-standings"),
  emptyArchers: document.querySelector("#empty-archers"),
  emptySchedule: document.querySelector("#empty-schedule"),
  emptyStandings: document.querySelector("#empty-standings"),
  statArchers: document.querySelector("#stat-archers"),
  statClubs: document.querySelector("#stat-clubs"),
  statAverage: document.querySelector("#stat-average"),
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
    scheduleDivision: elements.scheduleDivision.value,
    search: elements.search.value.trim().toLocaleLowerCase("sv"),
  };
}

function styleMatches(style, filter) {
  return !filter || style.toLocaleLowerCase("sv") === filter.toLocaleLowerCase("sv");
}

function formatBowStyle(style) {
  return style.charAt(0).toLocaleUpperCase("sv") + style.slice(1).toLocaleLowerCase("sv");
}

function archerClassGroup(classCode) {
  const seniorClass = /^([RBCLT])[MW]$/i.exec(classCode);
  return seniorClass ? `${seniorClass[1].toUpperCase()}M/${seniorClass[1].toUpperCase()}W` : classCode;
}

function matchesSearch(text, query) {
  return !query || text.toLocaleLowerCase("sv").includes(query);
}

function filteredData() {
  const filters = getSelections();
  const isTeamView = state.activeTab !== "archers";
  const schedule = state.schedule.filter((fixture) =>
    (!filters.season || fixture.season === filters.season)
    && styleMatches(fixture.style, filters.style)
    && (!isTeamView || !filters.scheduleDivision || fixture.division === filters.scheduleDivision)
    && matchesSearch(`${fixture.home_team} ${fixture.away_team}`, filters.search),
  );
  const results = state.results.filter((result) =>
    (!filters.season || result.season === filters.season)
    && styleMatches(result.style, filters.style)
    && (state.activeTab !== "archers" || !filters.division || archerClassGroup(result.class) === filters.division)
    && matchesSearch(`${result.archer} ${result.club}`, filters.search),
  );
  const teamResults = state.teamResults.filter((result) =>
    (!filters.season || result.season === filters.season)
    && styleMatches(result.style, filters.style)
    && (!isTeamView || !filters.scheduleDivision || result.division === filters.scheduleDivision),
  );
  return { schedule, results, teamResults, search: filters.search };
}

function groupArchers(results) {
  const grouped = new Map();
  const reportedRounds = new Map();
  for (const result of state.results) {
    if (!reportedRounds.has(result.season)) reportedRounds.set(result.season, new Set());
    reportedRounds.get(result.season).add(result.round);
  }
  for (const result of results) {
    const key = `${result.class}\u0000${result.archer_type}\u0000${result.club}\u0000${result.archer}`;
    const totalScore = Number(result.total_score);
    const hasOfficialTotal = result.total_score !== null
      && result.total_score !== undefined
      && Number.isFinite(totalScore);
    if (!grouped.has(key)) {
      grouped.set(key, {
        archer: result.archer,
        class: archerClassGroup(result.class),
        club: result.club,
        rounds: new Set(),
        roundResults: [],
        seasonTotals: new Map(),
        roundTotal: 0,
      });
    }
    const archer = grouped.get(key);
    if (!archer.seasonTotals.has(result.season)) {
      archer.seasonTotals.set(result.season, { total: 0, hasOfficialTotal: false });
    }
    const season = archer.seasonTotals.get(result.season);
    archer.rounds.add(`${result.season}\u0000${result.round}`);
    const score = Number(result.score) || 0;
    archer.roundTotal += score;
    archer.roundResults.push({ season: result.season, round: result.round, score });
    if (hasOfficialTotal) {
      season.total = totalScore;
      season.hasOfficialTotal = true;
    } else if (!season.hasOfficialTotal) {
      season.total += score;
    }
  }
  return [...grouped.values()]
    .map(({ rounds, roundTotal, seasonTotals, ...archer }) => {
      for (const season of seasonTotals.keys()) {
        for (const round of reportedRounds.get(season)) {
          if (!rounds.has(`${season}\u0000${round}`)) {
            archer.roundResults.push({ season, round, score: 0 });
          }
        }
      }
      return {
        ...archer,
        total: [...seasonTotals.values()].reduce((total, season) => total + season.total, 0),
        average: roundTotal / rounds.size,
        roundResults: archer.roundResults.sort((a, b) =>
          a.season.localeCompare(b.season, "sv") || a.round - b.round,
        ),
      };
    })
    .sort((a, b) => b.total - a.total || b.average - a.average || a.archer.localeCompare(b.archer, "sv"));
}

function renderStats(results, archers) {
  // Juniors shooting a senior match are listed in both classes, so identical repeated scores count once.
  const roundScores = [...new Map(results.map((result) => [
    [result.season, result.style, result.archer, result.round, result.score].join("\u0000"),
    Number(result.score) || 0,
  ])).values()];
  elements.statArchers.textContent = unique(results.map((result) => result.archer)).length.toLocaleString("sv");
  elements.statClubs.textContent = unique(results.map((result) => result.club)).length.toLocaleString("sv");
  elements.statAverage.textContent = roundScores.length
    ? (roundScores.reduce((total, score) => total + score, 0) / roundScores.length)
      .toLocaleString("sv", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    : "–";
  elements.statPoints.textContent = archers
    .reduce((total, archer) => total + archer.total, 0)
    .toLocaleString("sv");
}

function renderArcherRounds(archer, compact) {
  const showSeason = unique(archer.roundResults.map((result) => result.season)).length > 1;
  return archer.roundResults.map((result) => {
    const season = showSeason ? `${escapeHtml(result.season)} · ` : "";
    const round = escapeHtml(result.round);
    const score = result.score.toLocaleString("sv");
    const label = `${season}Omgång ${round}: ${score}`;
    return compact
      ? `<span class="archer-round" aria-label="${label}">${season}${round}: ${score}</span>`
      : `<li aria-label="${label}">${season}${round}: ${score}</li>`;
  }).join("");
}

function renderArchers(archers) {
  elements.archerCount.textContent = archers.length.toLocaleString("sv");
  const pageCount = Math.max(1, Math.ceil(archers.length / ARCHER_PAGE_SIZE));
  state.archerPage = Math.min(state.archerPage, pageCount);
  const start = (state.archerPage - 1) * ARCHER_PAGE_SIZE;
  const visibleArchers = archers.slice(start, start + ARCHER_PAGE_SIZE);
  elements.archers.innerHTML = visibleArchers.map((archer, index) => `
    <tr class="archer-result-row">
      <td class="rank-cell">${String(start + index + 1).padStart(2, "0")}</td>
      <td class="archer-cell">
        <div class="archer-desktop-info">
          <span class="archer-name" title="${escapeHtml(archer.archer)}">${escapeHtml(archer.archer)}</span>
          <span class="archer-club" title="${escapeHtml(archer.club)}">${escapeHtml(archer.club)}</span>
        </div>
        <button class="archer-toggle" type="button" aria-expanded="false" aria-controls="archer-detail-${start + index}" aria-label="Omgångsresultat för ${escapeHtml(archer.archer)}, ${escapeHtml(archer.club)}, ${escapeHtml(archer.class)}">
          <span class="archer-identity">
            <span class="archer-name">${escapeHtml(archer.archer)}</span>
            <span class="archer-club">${escapeHtml(archer.club)}</span>
          </span>
          <span class="archer-disclosure" aria-hidden="true"></span>
        </button>
      </td>
      <td class="class-cell">${escapeHtml(archer.class)}</td>
      <td class="score-cell archer-round-results">${renderArcherRounds(archer, true)}</td>
      <td class="numeric score-cell">${archer.average.toLocaleString("sv", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
      <td class="numeric total-cell">${archer.total.toLocaleString("sv")}</td>
    </tr>
    <tr id="archer-detail-${start + index}" class="archer-detail-row" hidden>
      <td colspan="4"><strong>Omgångsresultat – ${escapeHtml(archer.archer)}</strong><ul class="archer-round-list">${renderArcherRounds(archer, false)}</ul></td>
    </tr>
  `).join("");
  elements.emptyArchers.hidden = archers.length > 0;
  for (const pagination of elements.archerPagination) {
    pagination.hidden = archers.length <= ARCHER_PAGE_SIZE;
  }
  for (const previous of elements.archerPrevious) {
    previous.disabled = state.archerPage === 1;
  }
  for (const next of elements.archerNext) {
    next.disabled = state.archerPage === pageCount;
  }
  const pageStatus = archers.length
    ? `Visar ${start + 1}–${Math.min(start + ARCHER_PAGE_SIZE, archers.length)} av ${archers.length.toLocaleString("sv")}`
    : "Visar 0 av 0";
  for (const status of elements.archerPageStatus) {
    status.textContent = pageStatus;
  }
}

function matchResultKey(season, style, division, round, homeTeam, awayTeam) {
  return [season, style, division, round, homeTeam, awayTeam].join("\u0000");
}

function indexMatchResults(teamResults) {
  const matches = new Map();
  for (const result of teamResults) {
    for (const match of result.matches || []) {
      matches.set(
        matchResultKey(
          result.season,
          result.style,
          result.division,
          result.round,
          match.home_team,
          match.away_team,
        ),
        match,
      );
    }
  }
  return matches;
}

function teamArcherResultKey(season, style, division, round, club) {
  return [season, style, division, round, club].join("\u0000");
}

function indexTeamArcherResults(results) {
  const teams = new Map();
  for (const result of results) {
    const key = teamArcherResultKey(
      result.season, result.style, result.division, result.round, result.club,
    );
    if (!teams.has(key)) teams.set(key, []);
    teams.get(key).push(result);
  }
  return teams;
}

function renderTeamArchers(fixture, team, score) {
  const key = teamArcherResultKey(
    fixture.season, fixture.style, fixture.division, fixture.round, team,
  );
  const results = state.teamArcherResults.get(key) || [];
  const mismatch = score !== null && score !== undefined && results.length
    && results.reduce((total, result) => total + Number(result.score), 0) !== Number(score);
  return `
    <section class="fixture-lineup">
      <h4>${escapeHtml(team)}</h4>
      ${results.length ? `
        <ul class="fixture-archers">
          ${results.map((result) => `
            <li><span>${escapeHtml(result.archer)}</span><span>${Number(result.score).toLocaleString("sv")}</span></li>
          `).join("")}
        </ul>
        ${mismatch ? '<p class="fixture-lineup-note">Summan av skyttresultaten stämmer inte med lagets resultat.</p>' : ""}
      ` : '<p class="fixture-lineup-note">Inga skyttresultat tillgängliga.</p>'}
    </section>
  `;
}

function renderTeamStandings(teamResults, search) {
  const snapshots = new Map();
  for (const result of teamResults) {
    if (!result.standings.length) continue;
    const key = `${result.season}\u0000${result.style}\u0000${result.division}`;
    const hasPlayed = result.standings.some((team) =>
      Number(team.matches_played) > 0 || Number(team.points) > 0 || Number(team.total_score) > 0,
    );
    const current = snapshots.get(key);
    if (
      !current
      || (hasPlayed && !current.hasPlayed)
      || (hasPlayed === current.hasPlayed && result.round > current.result.round)
    ) {
      snapshots.set(key, { result, hasPlayed });
    }
  }

  const groups = [...snapshots.values()]
    .map(({ result, hasPlayed }) => ({
      ...result,
      hasPlayed,
      standings: result.standings
        .filter((team) => matchesSearch(team.club, search))
        .sort((a, b) => a.position - b.position),
    }))
    .filter((group) => group.standings.length)
    .sort((a, b) =>
      a.season.localeCompare(b.season, "sv")
      || a.style.localeCompare(b.style, "sv")
      || a.division.localeCompare(b.division, "sv", { numeric: true }),
    );
  const showSeason = unique(groups.map((group) => group.season)).length > 1;

  elements.standings.innerHTML = groups.map((group) => {
    const title = [showSeason ? group.season : "", formatBowStyle(group.style), group.division]
      .filter(Boolean)
      .join(" · ");
    const snapshotLabel = group.hasPlayed
      ? `Ställning efter omgång ${group.round}`
      : "Inga matcher rapporterade";
    return `
      <details class="standings-group" ${groups.length === 1 ? "open" : ""}>
        <summary class="standings-group-heading">
          <strong>${escapeHtml(title)}</strong>
          <span>${snapshotLabel} · ${group.standings.length} lag</span>
          <span class="disclosure-icon" aria-hidden="true"></span>
        </summary>
        <div class="table-wrap" role="region" tabindex="0" aria-label="Lagställning ${escapeHtml(title)}">
          <table class="standings-table">
            <thead>
              <tr><th scope="col" aria-label="Plats"><span class="standings-full-label">PLATS</span><span class="standings-mobile-label" aria-hidden="true">#</span></th><th scope="col">LAG</th><th scope="col" class="numeric standings-record">M–V–O–F</th><th scope="col" class="numeric standings-detail">M</th><th scope="col" class="numeric standings-detail">V</th><th scope="col" class="numeric standings-detail">O</th><th scope="col" class="numeric standings-detail">F</th><th scope="col" class="numeric" aria-label="Bågpoäng"><span class="standings-full-label">BÅGPOÄNG</span><span class="standings-mobile-label" aria-hidden="true">BP</span></th><th scope="col" class="numeric" aria-label="Matchpoäng"><span class="standings-full-label">MATCHPOÄNG</span><span class="standings-mobile-label" aria-hidden="true">MP</span></th></tr>
            </thead>
            <tbody>
              ${group.standings.map((team) => `
                <tr>
                  <td class="rank-cell">${escapeHtml(team.position ?? "–")}</td>
                  <td class="club-cell" title="${escapeHtml(team.club)}">${escapeHtml(team.club)}</td>
                  <td class="numeric standings-record">${Number(team.matches_played || 0).toLocaleString("sv")}–${Number(team.wins || 0).toLocaleString("sv")}–${Number(team.draws || 0).toLocaleString("sv")}–${Number(team.losses || 0).toLocaleString("sv")}</td>
                  <td class="numeric standings-detail">${Number(team.matches_played || 0).toLocaleString("sv")}</td>
                  <td class="numeric standings-detail">${Number(team.wins || 0).toLocaleString("sv")}</td>
                  <td class="numeric standings-detail">${Number(team.draws || 0).toLocaleString("sv")}</td>
                  <td class="numeric standings-detail">${Number(team.losses || 0).toLocaleString("sv")}</td>
                  <td class="numeric">${Number(team.total_score || 0).toLocaleString("sv")}</td>
                  <td class="numeric total-cell">${Number(team.points || 0).toLocaleString("sv")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <p class="standings-legend">
          <span>M matcher · V vinster · O oavgjorda · F förluster</span>
          <span class="standings-legend-points">BP bågpoäng · MP matchpoäng</span>
        </p>
      </details>
    `;
  }).join("");
  elements.emptyStandings.hidden = groups.length > 0;
}

function renderSchedule(schedule, teamResults, search) {
  const groups = new Map();
  for (const fixture of schedule) {
    const key = `${fixture.season}\u0000${fixture.style}\u0000${fixture.division}\u0000${fixture.round}`;
    if (!groups.has(key)) {
      groups.set(key, {
        season: fixture.season,
        style: fixture.style,
        division: fixture.division,
        round: fixture.round,
        date: fixture.date_range,
        fixtures: [],
      });
    }
    groups.get(key).fixtures.push(fixture);
  }

  const rounds = [...groups.values()].sort((a, b) =>
    a.style.localeCompare(b.style, "sv")
    || a.division.localeCompare(b.division, "sv", { numeric: true })
    || b.season.localeCompare(a.season, "sv", { numeric: true })
    || a.round - b.round,
  );
  const showSeason = unique(rounds.map((group) => group.season)).length > 1;
  elements.fixtureCount.textContent = schedule.length.toLocaleString("sv");
  elements.schedule.innerHTML = rounds.map((group) => `
    <details class="round-group">
      <summary class="round-heading">
        <strong>${showSeason ? `${escapeHtml(group.season)} · ` : ""}${escapeHtml(formatBowStyle(group.style))} · ${escapeHtml(group.division)} · Omgång ${group.round}</strong>
        <span>${escapeHtml(group.date || "")} · ${group.fixtures.length} ${group.fixtures.length === 1 ? "match" : "matcher"}</span>
        <span class="disclosure-icon" aria-hidden="true"></span>
      </summary>
      ${group.fixtures.map((fixture) => {
        const match = state.matchResults.get(matchResultKey(
          fixture.season,
          fixture.style,
          fixture.division,
          fixture.round,
          fixture.home_team,
          fixture.away_team,
        ));
        const hasScore = match
          && match.home_score !== null
          && match.home_score !== undefined
          && match.away_score !== null
          && match.away_score !== undefined;
        const scoreLabel = hasScore
          ? `${Number(match.home_score).toLocaleString("sv")}–${Number(match.away_score).toLocaleString("sv")}`
          : match ? "–" : "MÖTER";
        return `
          <details class="fixture">
            <summary class="fixture-row">
              <span class="fixture-team">${escapeHtml(fixture.home_team)}</span>
              <span class="${hasScore ? "fixture-score" : "fixture-vs"}">${scoreLabel}</span>
              <span class="fixture-team fixture-team-away">${escapeHtml(fixture.away_team)}</span>
              <span class="disclosure-icon" aria-hidden="true"></span>
            </summary>
            <div class="fixture-lineups">
              ${renderTeamArchers(fixture, fixture.home_team, match?.home_score)}
              ${renderTeamArchers(fixture, fixture.away_team, match?.away_score)}
            </div>
          </details>
        `;
      }).join("")}
    </details>
  `).join("");
  elements.emptySchedule.hidden = schedule.length > 0;
  renderTeamStandings(teamResults, search);
}

function render(resetArcherPage = false) {
  if (resetArcherPage) state.archerPage = 1;
  const { schedule, results, teamResults, search } = filteredData();
  const archers = groupArchers(results);
  renderStats(results, archers);
  renderArchers(archers);
  renderSchedule(schedule, teamResults, search);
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
  const matchingStyle = previous ? styles.find((style) => styleMatches(style, previous)) : "";
  if (matchingStyle) elements.style.value = matchingStyle;
}

function updateClasses() {
  const previous = elements.division.value;
  const categories = unique(
    state.results
      .filter((item) =>
        (!elements.season.value || item.season === elements.season.value)
        && styleMatches(item.style, elements.style.value),
      )
      .map((item) => archerClassGroup(item.class))
      .filter(Boolean),
  ).sort((a, b) => a.localeCompare(b, "sv", { numeric: true }));
  const options = categories.map((category) => [category, category]);
  populateSelect(elements.division, options, "Alla klasser");
  if (options.some(([value]) => value === previous)) elements.division.value = previous;
}

function updateScheduleDivisions() {
  const previous = elements.scheduleDivision.value;
  const divisions = unique(
    state.schedule
      .filter((fixture) =>
        (!elements.season.value || fixture.season === elements.season.value)
        && styleMatches(fixture.style, elements.style.value),
      )
      .map((fixture) => fixture.division)
      .filter(Boolean),
  ).sort((a, b) => a.localeCompare(b, "sv", { numeric: true }));
  const options = divisions.map((division) => [division, division]);
  populateSelect(elements.scheduleDivision, options, "Alla divisioner");
  if (options.some(([value]) => value === previous)) elements.scheduleDivision.value = previous;
}

function setActiveTab(tabName) {
  state.activeTab = tabName;
  for (const tab of elements.tabs) {
    const selected = tab.id === `${tabName}-tab`;
    tab.classList.toggle("is-active", selected);
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
  }
  document.querySelector("#archers-panel").hidden = tabName !== "archers";
  document.querySelector("#matches-panel").hidden = tabName !== "matches";
  document.querySelector("#standings-panel").hidden = tabName !== "standings";
  const isArcherView = tabName === "archers";
  elements.divisionField.hidden = !isArcherView;
  elements.scheduleDivisionField.hidden = isArcherView;
  updateStyles();
  updateClasses();
  updateScheduleDivisions();
  render();
}

function handleTabKeydown(event) {
  const currentIndex = elements.tabs.indexOf(event.currentTarget);
  let nextIndex;
  switch (event.key) {
    case "ArrowRight":
      nextIndex = (currentIndex + 1) % elements.tabs.length;
      break;
    case "ArrowLeft":
      nextIndex = (currentIndex - 1 + elements.tabs.length) % elements.tabs.length;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = elements.tabs.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  const nextTab = elements.tabs[nextIndex];
  setActiveTab(nextTab.id.replace(/-tab$/, ""));
  nextTab.focus();
}

function handleSingleDisclosure(event) {
  const summary = event.target.closest("summary");
  if (!summary) return;
  const detail = summary.parentElement;
  const selector = [".round-group", ".fixture", ".standings-group"]
    .find((candidate) => detail.matches(candidate));
  if (!selector || detail.open) return;
  for (const sibling of detail.parentElement.children) {
    if (sibling !== detail && sibling.matches(selector) && sibling.open) sibling.open = false;
  }
}

function initializeFilters() {
  const seasons = unique(state.schedule.map((fixture) => fixture.season).filter(Boolean))
    .sort((a, b) => Number(b.slice(0, 4)) - Number(a.slice(0, 4))
      || Number(b.includes("/")) - Number(a.includes("/")));
  const seasonOptions = seasons.map((value) => [
    value,
    /^\d{4}\/\d{4}$/.test(value) ? `${value} (vinter)`
      : /^\d{4}$/.test(value) ? `${value} (sommar)` : value,
  ]);
  elements.season.replaceChildren(...seasonOptions.map(([value, label]) => new Option(label, value)));
  elements.season.value = seasons[0] || "";
  elements.style.value = "";
  updateDataUpdated(state.metadata[seasonKind(elements.season.value)]);

  elements.season.addEventListener("change", () => {
    updateDataUpdated(state.metadata[seasonKind(elements.season.value)]);
    updateStyles();
    updateClasses();
    updateScheduleDivisions();
    render(true);
  });
  elements.style.addEventListener("change", () => {
    updateClasses();
    updateScheduleDivisions();
    render(true);
  });
  elements.division.addEventListener("change", () => render(true));
  elements.scheduleDivision.addEventListener("change", render);
  elements.search.addEventListener("input", () => {
    elements.searchClear.hidden = !elements.search.value;
    render(true);
  });
  elements.searchClear.addEventListener("click", () => {
    elements.search.value = "";
    elements.searchClear.hidden = true;
    render(true);
    elements.search.focus();
  });
  elements.archers.addEventListener("click", (event) => {
    const row = event.target.closest(".archer-result-row");
    if (!row || !elements.archers.contains(row)) return;
    const button = row.querySelector(".archer-toggle");
    if (!button.getClientRects().length) return;
    const detail = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = button.getAttribute("aria-expanded") === "true";
    if (!expanded) {
      for (const other of elements.archers.querySelectorAll('.archer-toggle[aria-expanded="true"]')) {
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
        other.setAttribute("aria-expanded", "false");
      }
    }
    detail.hidden = expanded;
    button.setAttribute("aria-expanded", String(!expanded));
  });
  elements.schedule.addEventListener("click", handleSingleDisclosure);
  elements.standings.addEventListener("click", handleSingleDisclosure);
  for (const previous of elements.archerPrevious) {
    previous.addEventListener("click", () => {
      state.archerPage -= 1;
      render();
    });
  }
  for (const next of elements.archerNext) {
    next.addEventListener("click", () => {
      state.archerPage += 1;
      render();
    });
  }
  for (const tab of elements.tabs) {
    tab.addEventListener("click", () => setActiveTab(tab.id.replace("-tab", "")));
    tab.addEventListener("keydown", handleTabKeydown);
  }
  setActiveTab(state.activeTab);
}

function seasonKind(season) {
  return /^\d{4}$/.test(season) ? "summer" : "winter";
}

async function loadDataMetadata(dataPath) {
  const response = await fetch(`${dataPath}metadata.json`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Uppdateringsdatumet kunde inte hämtas.");
  const metadata = await response.json();
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    throw new Error("Uppdateringsmetadata har ett ogiltigt format.");
  }
  return metadata;
}

function updateDataUpdated(metadata) {
  const timestamps = [
    metadata?.individual_results_updated_at,
    metadata?.schedule_updated_at,
    metadata?.team_results_updated_at,
  ];
  if (timestamps.some((timestamp) => typeof timestamp !== "string")) {
    elements.dataUpdated.textContent = "Uppdateringsdatum saknas";
    elements.dataUpdated.removeAttribute("datetime");
    return;
  }
  const dates = timestamps.map((timestamp) => new Date(timestamp));
  if (dates.some((date) => Number.isNaN(date.getTime()))) {
    throw new Error("Uppdateringsmetadata innehåller ett ogiltigt datum.");
  }
  const lastUpdated = new Date(Math.max(...dates.map((date) => date.getTime())));
  elements.dataUpdated.setAttribute("datetime", lastUpdated.toISOString());
  elements.dataUpdated.textContent = `Data senast uppdaterad ${new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "medium",
  }).format(lastUpdated)}`;
}

async function loadSeasonData(dataPath) {
  const [scheduleResponse, resultsResponse, teamResultsResponse, teamArcherResponse, metadata] = await Promise.all([
    fetch(`${dataPath}schedule.json`),
    fetch(`${dataPath}archer_results.json`),
    fetch(`${dataPath}team_results.json`),
    fetch(`${dataPath}team_archer_results.json`),
    loadDataMetadata(dataPath),
  ]);
  if (!scheduleResponse.ok || !resultsResponse.ok || !teamResultsResponse.ok || !teamArcherResponse.ok) {
    throw new Error("Resultatfilerna kunde inte hämtas.");
  }
  const [schedule, results, teamResults, teamArcherResults] = await Promise.all([
    scheduleResponse.json(),
    resultsResponse.json(),
    teamResultsResponse.json(),
    teamArcherResponse.json(),
  ]);
  if (
    !Array.isArray(schedule)
    || !Array.isArray(results)
    || !Array.isArray(teamResults)
    || !Array.isArray(teamArcherResults)
  ) {
    throw new Error("Resultatfilerna har ett ogiltigt format.");
  }
  return { schedule, results, teamResults, teamArcherResults, metadata };
}

async function loadData() {
  const [winter, summer] = await Promise.all([
    loadSeasonData(DATA_PATH),
    loadSeasonData(`${DATA_PATH}summer/`),
  ]);
  state.schedule = [...winter.schedule, ...summer.schedule];
  state.results = [...winter.results, ...summer.results];
  state.teamResults = [...winter.teamResults, ...summer.teamResults];
  state.metadata = { winter: winter.metadata, summer: summer.metadata };
  state.matchResults = indexMatchResults(state.teamResults);
  state.teamArcherResults = indexTeamArcherResults([...winter.teamArcherResults, ...summer.teamArcherResults]);
  initializeFilters();
}

loadData().catch((error) => {
  console.error(error);
  document.querySelector(".content-panel").innerHTML = `
    <p class="empty-state">Kunde inte läsa resultatfilerna eller uppdateringsdatumet. Kontrollera att
    data/parsed/schedule.json, data/parsed/archer_results.json, data/parsed/team_results.json,
    data/parsed/team_archer_results.json och motsvarande filer i data/parsed/summer finns publicerade tillsammans med sidan.</p>
  `;
});
