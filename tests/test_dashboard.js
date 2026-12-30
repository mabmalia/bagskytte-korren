const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

async function loadDashboard() {
  const nodes = new Map();
  const document = {
    querySelector(selector) {
      if (!nodes.has(selector)) {
        nodes.set(selector, {
          value: "",
          textContent: "",
          innerHTML: "",
          listeners: {},
          options: [],
          attributes: {},
          replaceChildren(...options) { this.options = options; this.value = options[0]?.value || ""; },
          add(option) { this.options.push(option); },
          addEventListener(type, handler) { this.listeners[type] = handler; },
          setAttribute(name, value) { this.attributes[name] = value; },
          removeAttribute(name) { delete this.attributes[name]; },
        });
      }
      return nodes.get(selector);
    },
    getElementById(id) { return nodes.get(`#${id}`); },
    querySelectorAll() { return []; },
  };
  const context = vm.createContext({
    document,
    Option: class { constructor(label, value) { this.label = label; this.value = value; } },
    fetch: async (url) => ({
      ok: true,
      json: async () => JSON.parse(fs.readFileSync(path.join(root, url), "utf8")),
    }),
    console,
  });
  vm.runInContext(fs.readFileSync(path.join(root, "app.js"), "utf8"), context);
  await new Promise((resolve) => setImmediate(resolve));
  return { context, nodes };
}

test("points card matches the filtered Skytteliga totals", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext('state.results = state.results.filter((result) => result.season.includes("/"))', context);
  nodes.get("#season-filter").value = "2025/2026";
  nodes.get("#search-input").value = "Jimmy Pålson";
  vm.runInContext("render(true)", context);

  assert.equal(nodes.get("#stat-points").textContent, (1088 + 793).toLocaleString("sv"));
  assert.match(nodes.get("#archer-rows").innerHTML, />1[ \s]?088<\/td>/);
  assert.match(nodes.get("#archer-rows").innerHTML, />793<\/td>/);

  nodes.get("#style-filter").value = "Recurve";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-points").textContent, (1088).toLocaleString("sv"));
  assert.doesNotMatch(nodes.get("#archer-rows").innerHTML, />793<\/td>/);

  nodes.get("#season-filter").value = "";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-points").textContent, (1900).toLocaleString("sv"));
  assert.match(nodes.get("#archer-rows").innerHTML, /<td class="numeric score-cell">270,7<\/td>/);

  nodes.get("#style-filter").value = "";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-points").textContent, (2693).toLocaleString("sv"));
  assert.match(nodes.get("#archer-rows").innerHTML, />1[ \s]?900<\/td>/);
  assert.match(nodes.get("#archer-rows").innerHTML, />793<\/td>/);

  nodes.get("#search-input").value = "no matching archer";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-points").textContent, "0");
  assert.equal(nodes.get("#archer-rows").innerHTML, "");
});

test("summer seasons load separately with their own results and update date", async () => {
  const { context, nodes } = await loadDashboard();
  const season = nodes.get("#season-filter");
  assert.ok(season.options.some((option) => option.value === "2026" && option.label === "2026 (sommar)"));
  assert.ok(season.options.some((option) => option.value === "2026/2027" && option.label === "2026/2027 (vinter)"));

  vm.runInContext(`
    state.metadata.winter = {
      individual_results_updated_at: "2025-01-01T00:00:00Z",
      schedule_updated_at: "2025-01-01T00:00:00Z",
      team_results_updated_at: "2025-01-01T00:00:00Z",
    };
    state.metadata.summer = {
      individual_results_updated_at: "2026-01-01T00:00:00Z",
      schedule_updated_at: "2026-01-01T00:00:00Z",
      team_results_updated_at: "2026-01-01T00:00:00Z",
    };
  `, context);
  season.value = "2026";
  season.listeners.change();
  assert.equal(nodes.get("#data-updated").attributes.datetime, "2026-01-01T00:00:00.000Z");
  assert.ok(Number(nodes.get("#fixture-count").textContent) > 0);
  assert.ok(nodes.get("#archer-rows").innerHTML.includes("archer-result-row"));
  assert.equal(vm.runInContext(`
    (() => {
      const data = filteredData();
      return data.schedule.length > 0 && data.results.length > 0 && data.teamResults.length > 0
        && [...data.schedule, ...data.results, ...data.teamResults].every((item) => item.season === "2026")
        && data.schedule.some((fixture) => {
          const match = state.matchResults.get(matchResultKey(
            fixture.season, fixture.style, fixture.division, fixture.round, fixture.home_team, fixture.away_team,
          ));
          return match && match.home_score !== null
            && state.teamArcherResults.has(teamArcherResultKey(
              fixture.season, fixture.style, fixture.division, fixture.round, fixture.home_team,
            ));
        });
    })()
  `, context), true);

  season.value = "2026/2027";
  season.listeners.change();
  assert.equal(nodes.get("#data-updated").attributes.datetime, "2025-01-01T00:00:00.000Z");
  assert.equal(vm.runInContext('filteredData().schedule.every((fixture) => fixture.season === "2026/2027")', context), true);
});

test("the latest available season is selected in summer and winter order", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    state.schedule = state.schedule.filter((fixture) =>
      fixture.season === "2026" || fixture.season === "2026/2027",
    );
    initializeFilters();
  `, context);
  const season = nodes.get("#season-filter");
  assert.equal(season.value, "2026/2027");
  assert.deepEqual(Array.from(season.options, (option) => option.value), ["2026/2027", "2026"]);

  vm.runInContext(`
    state.schedule.push({ ...state.schedule[0], season: "2027" });
    initializeFilters();
  `, context);
  assert.equal(season.value, "2027");
  assert.deepEqual(Array.from(season.options, (option) => option.value), ["2027", "2026/2027", "2026"]);
});

test("missing summer result files surface a loading error", async () => {
  const { context } = await loadDashboard();
  context.fetch = async (url) => {
    if (url.endsWith("schedule.json")) return { ok: false };
    if (url.endsWith("metadata.json")) return { ok: true, json: async () => ({}) };
    return { ok: true, json: async () => [] };
  };
  await assert.rejects(vm.runInContext('loadSeasonData("./data/parsed/summer/")', context),
    /Resultatfilerna kunde inte hämtas/);
});

test("archer card counts each name once across junior and senior results", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    state.results = [
      { season: "2026/2027", style: "Recurve", class: "RM", archer_type: "senior",
        club: "Club A", archer: "Archer One", round: 1, score: 200, total_score: 200 },
      { season: "2026/2027", style: "Recurve", class: "RU21M", archer_type: "junior",
        club: "Club B", archer: "Archer One", round: 1, score: 200, total_score: 200 },
      { season: "2026/2027", style: "Recurve", class: "RU21W", archer_type: "junior",
        club: "Club A", archer: "Archer Two", round: 1, score: 180, total_score: 180 },
    ];
  `, context);
  nodes.get("#season-filter").value = "2026/2027";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-archers").textContent, "2");
});

test("average card counts an identical score listed in two classes once", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    state.results = [
      { season: "2026/2027", style: "Recurve", class: "RM", archer_type: "senior",
        club: "Club", archer: "Archer One", round: 1, score: 200, total_score: 200 },
      { season: "2026/2027", style: "Recurve", class: "RU21M", archer_type: "junior",
        club: "Club", archer: "Archer One", round: 1, score: 200, total_score: 200 },
      { season: "2026/2027", style: "Recurve", class: "RU18M", archer_type: "junior",
        club: "Club", archer: "Archer One", round: 1, score: 203, total_score: 203 },
      { season: "2026/2027", style: "Recurve", class: "RW", archer_type: "senior",
        club: "Club", archer: "Archer Two", round: 1, score: 101, total_score: 101 },
    ];
  `, context);
  nodes.get("#season-filter").value = "2026/2027";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-average").textContent, "168,0");

  nodes.get("#search-input").value = "no matching archer";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-average").textContent, "–");
});

test("points card includes the leaderboard fallback for missing official totals", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    state.results = [
      { season: "2025/2026", style: "Recurve", class: "RM/RW", archer_type: "senior",
        club: "Club", archer: "Archer", round: 1, score: 200, total_score: null },
      { season: "2025/2026", style: "Recurve", class: "RM/RW", archer_type: "senior",
        club: "Club", archer: "Archer", round: 2, score: 220, total_score: null },
      { season: "2026/2027", style: "Recurve", class: "RM/RW", archer_type: "senior",
        club: "Club", archer: "Archer", round: 1, score: 90, total_score: null },
      { season: "2026/2027", style: "Recurve", class: "RM/RW", archer_type: "senior",
        club: "Club", archer: "Archer", round: 2, score: 110, total_score: 210 },
      { season: "2027/2028", style: "Recurve", class: "RM/RW", archer_type: "senior",
        club: "Club", archer: "Archer", round: 1, score: 100, total_score: 300 },
      { season: "2027/2028", style: "Recurve", class: "RM/RW", archer_type: "senior",
        club: "Club", archer: "Archer", round: 2, score: 150, total_score: null },
    ];
  `, context);
  nodes.get("#season-filter").value = "2025/2026";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-points").textContent, "420");
  assert.match(nodes.get("#archer-rows").innerHTML, />420<\/td>/);

  nodes.get("#season-filter").value = "";
  vm.runInContext("render(true)", context);
  assert.equal(nodes.get("#stat-points").textContent, "930");
  assert.match(nodes.get("#archer-rows").innerHTML, /<td class="numeric score-cell">145,0<\/td>/);
  assert.match(nodes.get("#archer-rows").innerHTML, />930<\/td>/);
});

test("archer round results follow the selected season and retain round labels", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    state.results = [
      { season: "2026/2027", style: "Recurve", class: "RM", archer_type: "senior",
        club: "Club", archer: "Archer", round: 3, score: 220, total_score: 420 },
      { season: "2025/2026", style: "Recurve", class: "RM", archer_type: "senior",
        club: "Club", archer: "Archer", round: 1, score: 180, total_score: 180 },
      { season: "2026/2027", style: "Recurve", class: "RM", archer_type: "senior",
        club: "Club", archer: "Archer", round: 1, score: 200, total_score: 420 },
      { season: "2026/2027", style: "Barebow", class: "BM", archer_type: "senior",
        club: "Other Club", archer: "Other", round: 4, score: 150, total_score: 150 },
      { season: "2026/2027", style: "Barebow", class: "BM", archer_type: "senior",
        club: "Other Club", archer: "Other", round: 2, score: 160, total_score: 150 },
      { season: "2026/2027", style: "Barebow", class: "BM", archer_type: "senior",
        club: "Other Club", archer: "Other", round: 6, score: 170, total_score: 150 },
    ];
  `, context);
  nodes.get("#season-filter").value = "2026/2027";
  nodes.get("#style-filter").value = "Recurve";
  vm.runInContext("render(true)", context);

  let html = nodes.get("#archer-rows").innerHTML;
  assert.match(html, /aria-label="Omgång 1: 200">1: 200<\/span>/);
  assert.match(html, /aria-label="Omgång 2: 0">2: 0<\/span>/);
  assert.match(html, /aria-label="Omgång 3: 220">3: 220<\/span>/);
  assert.match(html, /aria-label="Omgång 4: 0">4: 0<\/span>/);
  assert.match(html, /aria-label="Omgång 6: 0">6: 0<\/span>/);
  assert.ok(html.indexOf("Omgång 1: 200") < html.indexOf("Omgång 3: 220"));
  assert.doesNotMatch(html, /Omgång 5:|>180<\/span>/);
  assert.match(html, /aria-expanded="false" aria-controls="archer-detail-0"/);
  assert.match(html, /<tr id="archer-detail-0" class="archer-detail-row" hidden>/);
  assert.match(html, /<li aria-label="Omgång 1: 200">1: 200<\/li>/);
  assert.match(html, /<li aria-label="Omgång 2: 0">2: 0<\/li>/);
  assert.match(html, /<td class="numeric score-cell">210,0<\/td>/);
  assert.equal(nodes.get("#stat-points").textContent, "420");

  nodes.get("#season-filter").value = "";
  vm.runInContext("render(true)", context);
  html = nodes.get("#archer-rows").innerHTML;
  assert.match(html, /2025\/2026 · Omgång 1: 180/);
  assert.match(html, /2026\/2027 · Omgång 1: 200/);
  assert.doesNotMatch(html, /2025\/2026 · Omgång 2:/);
});

test("opening an archer closes the previously expanded archer", async () => {
  const { nodes } = await loadDashboard();
  const container = nodes.get("#archer-rows");
  const buttons = ["first", "second"].map((id) => ({
    expanded: "false",
    getAttribute(name) { return name === "aria-expanded" ? this.expanded : id; },
    setAttribute(name, value) { if (name === "aria-expanded") this.expanded = value; },
    getClientRects() { return [{}]; },
  }));
  const rows = buttons.map((button) => ({ querySelector() { return button; } }));
  nodes.set("#first", { hidden: true });
  nodes.set("#second", { hidden: true });
  container.contains = (row) => rows.includes(row);
  container.querySelectorAll = () => buttons.filter((button) => button.expanded === "true");
  const click = (row) => container.listeners.click({ target: { closest() { return row; } } });

  click(rows[0]);
  assert.equal(buttons[0].expanded, "true");
  assert.equal(nodes.get("#first").hidden, false);
  click(rows[1]);
  assert.equal(buttons[0].expanded, "false");
  assert.equal(nodes.get("#first").hidden, true);
  assert.equal(buttons[1].expanded, "true");
  assert.equal(nodes.get("#second").hidden, false);
  click(rows[1]);
  assert.equal(buttons[1].expanded, "false");
  assert.equal(nodes.get("#second").hidden, true);
});

test("opening a disclosure closes only siblings in its own group", async () => {
  const { nodes } = await loadDashboard();
  const makeDetail = (name, open) => ({
    open,
    matches(selector) { return selector === `.${name}`; },
  });
  const open = (container, detail) => {
    container.listeners.click({ target: { closest() { return { parentElement: detail }; } } });
    detail.open = true;
  };
  const roundOne = makeDetail("round-group", true);
  const roundTwo = makeDetail("round-group", false);
  const otherKind = makeDetail("fixture", true);
  roundTwo.parentElement = { children: [roundOne, roundTwo, otherKind] };
  open(nodes.get("#schedule-groups"), roundTwo);
  assert.equal(roundOne.open, false);
  assert.equal(roundTwo.open, true);
  assert.equal(otherKind.open, true);

  const matchOne = makeDetail("fixture", true);
  const matchTwo = makeDetail("fixture", false);
  matchTwo.parentElement = { children: [matchOne, matchTwo] };
  open(nodes.get("#schedule-groups"), matchTwo);
  assert.equal(matchOne.open, false);
  assert.equal(matchTwo.open, true);
  assert.equal(roundTwo.open, true);

  const standingOne = makeDetail("standings-group", true);
  const standingTwo = makeDetail("standings-group", false);
  standingTwo.parentElement = { children: [standingOne, standingTwo] };
  open(nodes.get("#team-standings"), standingTwo);
  assert.equal(standingOne.open, false);
  assert.equal(standingTwo.open, true);
});

test("match and standings headings capitalize bow styles", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    const fixtures = ["BAREBOW", "RECURVE"].map((style) => ({
      season: "2026/2027", style, division: "Div 1", round: 1,
      home_team: "Club A", away_team: "Club B", date_range: "",
    }));
    renderSchedule(fixtures, [], "");
    renderTeamStandings(fixtures.map((fixture) => ({
      ...fixture, standings: [{ club: "Club A", position: 1 }],
    })), "");
  `, context);

  const schedule = nodes.get("#schedule-groups").innerHTML;
  const standings = nodes.get("#team-standings").innerHTML;
  for (const style of ["Barebow", "Recurve"]) {
    assert.ok(schedule.includes(`<strong>${style} · Div 1 · Omgång 1</strong>`));
    assert.ok(standings.includes(`<strong>${style} · Div 1</strong>`));
    assert.ok(standings.includes(`aria-label="Lagställning ${style} · Div 1"`));
  }
});

test("match details show the correct team's recorded scores and missing data", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    const fixture = { season: "2026/2027", style: "RECURVE", division: "Div 1", round: 1,
      home_team: "Club A", away_team: "Club B", date_range: "" };
    state.teamArcherResults = indexTeamArcherResults([
      { ...fixture, club: "Club A", archer: "Archer <One>", score: 200 },
      { ...fixture, club: "Club A", archer: "Archer Two", score: 210 },
      { ...fixture, club: "Club B", archer: "Wrong round", score: 100, round: 2 },
      { ...fixture, club: "Club B", archer: "Wrong season", score: 100, season: "2025/2026" },
      { ...fixture, club: "Club B", archer: "Wrong style", score: 100, style: "BAREBOW" },
      { ...fixture, club: "Club B", archer: "Wrong division", score: 100, division: "Div 2" },
      { ...fixture, club: "Club B 1", archer: "Wrong team", score: 100 },
    ]);
    state.matchResults = indexMatchResults([{
      ...fixture, matches: [{ home_team: "Club A", away_team: "Club B", home_score: 410, away_score: 100 }],
    }]);
    renderSchedule([fixture], [], "");
  `, context);

  const html = nodes.get("#schedule-groups").innerHTML;
  assert.match(html, /<details class="fixture">/);
  assert.match(html, /Archer &lt;One&gt;<\/span><span>200<\/span>/);
  assert.match(html, /Archer Two<\/span><span>210<\/span>/);
  assert.match(html, /<h4>Club B<\/h4>\s*<p class="fixture-lineup-note">Inga skyttresultat tillgängliga\.<\/p>/);
  assert.doesNotMatch(html, /Wrong|Summan av skyttresultaten/);
});

test("match details flag a discrepancy without altering recorded scores", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    const fixture = { season: "2026/2027", style: "RECURVE", division: "Div 1", round: 1,
      home_team: "Club A", away_team: "Club B", date_range: "" };
    state.teamArcherResults = indexTeamArcherResults([
      { ...fixture, club: "Club A", archer: "Archer", score: 200 },
      { ...fixture, club: "Club B", archer: "Other", score: 0 },
    ]);
    state.matchResults = indexMatchResults([{
      ...fixture, matches: [{ home_team: "Club A", away_team: "Club B", home_score: 210, away_score: 0 }],
    }]);
    renderSchedule([fixture], [], "");
  `, context);

  const html = nodes.get("#schedule-groups").innerHTML;
  assert.match(html, /Archer<\/span><span>200<\/span>/);
  assert.match(html, /Other<\/span><span>0<\/span>/);
  assert.equal((html.match(/Summan av skyttresultaten/g) || []).length, 1);
});

test("match details show the same round scores in each of a team's matches", async () => {
  const { context, nodes } = await loadDashboard();
  vm.runInContext(`
    const fixture = { season: "2026/2027", style: "RECURVE", division: "Div 1", round: 1,
      home_team: "Club A", away_team: "Club B", date_range: "" };
    const secondFixture = { ...fixture, home_team: "Club C", away_team: "Club A" };
    state.teamArcherResults = indexTeamArcherResults([
      { ...fixture, club: "Club A", archer: "Archer One", score: 200 },
      { ...fixture, club: "Club A", archer: "Archer Two", score: 210 },
      { ...fixture, club: "Club A", archer: "Archer Three", score: 190 },
    ]);
    state.matchResults = indexMatchResults([{
      ...fixture, matches: [
        { home_team: "Club A", away_team: "Club B", home_score: 600, away_score: 500 },
        { home_team: "Club C", away_team: "Club A", home_score: 500, away_score: 605 },
      ],
    }]);
    renderSchedule([fixture, secondFixture], [], "");
  `, context);

  const html = nodes.get("#schedule-groups").innerHTML;
  const fixtures = html.split('<details class="fixture">').slice(1);
  assert.equal(fixtures.length, 2);
  for (const fixture of fixtures) {
    assert.match(fixture, /Archer One<\/span><span>200<\/span>/);
    assert.match(fixture, /Archer Two<\/span><span>210<\/span>/);
    assert.match(fixture, /Archer Three<\/span><span>190<\/span>/);
  }
  assert.doesNotMatch(fixtures[0], /Summan av skyttresultaten/);
  assert.match(fixtures[1], /Summan av skyttresultaten/);

  vm.runInContext('renderSchedule([secondFixture], [], "")', context);
  assert.match(nodes.get("#schedule-groups").innerHTML, /Archer One<\/span><span>200<\/span>/);
});
