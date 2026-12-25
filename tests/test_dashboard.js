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
          replaceChildren(option) { this.value = option.value; },
          add() {},
          addEventListener() {},
          setAttribute() {},
          removeAttribute() {},
        });
      }
      return nodes.get(selector);
    },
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
  assert.match(nodes.get("#archer-rows").innerHTML, />10<\/td>\s*<td class="numeric score-cell">270,7<\/td>/);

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
  assert.match(nodes.get("#archer-rows").innerHTML, />6<\/td>\s*<td class="numeric score-cell">145,0<\/td>/);
  assert.match(nodes.get("#archer-rows").innerHTML, />930<\/td>/);
});
