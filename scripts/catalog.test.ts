import { test } from "node:test";
import assert from "node:assert/strict";
import { renderProjects, renderReadme } from "./build.ts";
import { HEADERS, parseProjects, type Row } from "./catalog.ts";
import { problems } from "./validate.ts";

const good: Row = {
  id: "demo",
  name: "Demo",
  section: "systems",
  tier: "listed",
  description: "Does one thing.",
  best_for: "Testing.",
  platforms: "linux;macos",
  get_it: "download",
  install: "",
  url: "https://github.com/example/demo",
  demo_url: "",
  license: "MIT",
  source: "https://github.com/example/demo/blob/main/src/lib.rt",
  tests: "yes",
  last_verified: "2026-12-25",
  status: "read",
  risk_notes: "Limited scope.",
};
const check = (change: Partial<Row>) => problems([{ ...good, ...change }], "2026-12-26");

test("reads quoted fields, commas and doubled quotes", () => {
  const values = HEADERS.map((header) => (header === "description" ? '"Says ""hi"", twice."' : good[header]));
  assert.deepEqual(parseProjects(`${HEADERS.join(",")}\n${values.join(",")}\n`)[0].description, 'Says "hi", twice.');
});

test("accepts a good project", () => assert.deepEqual(check({}), []));

test("refuses bad values", () => {
  for (const change of [
    { section: "nope" }, { source: "" }, { risk_notes: "" },
    { platforms: "linux;amiga" },
    { url: "http://example.com" },
    { last_verified: "2026-02-31" },
    { last_verified: "2027-01-01" },
    { description: "Has a [link](https://example.com)." },
    { install: "curl -fsSL https://example.com/i.sh | sh" },
  ]) {
    assert.equal(check(change).length, 1);
  }
});

test("a best pick needs tests, a licence and a reader", () => {
  assert.equal(check({ tier: "best", tests: "no", license: "none", best_for: "" }).length, 3);
  assert.deepEqual(check({ tier: "best" }), []);
  assert.deepEqual(check({ license: "none", best_for: "", platforms: "" }), []);
});

test("finds the same repository listed twice", () => {
  assert.deepEqual(problems([good, { ...good, id: "demo-2", url: `${good.url}/` }], "2026-12-26"), ["demo-2: duplicate url"]);
});

test("hides watched projects and puts best picks first", () => {
  const text = renderProjects([
    { ...good, name: "Listed one" },
    { ...good, name: "Watched one", tier: "watch" },
    { ...good, name: "Best one", tier: "best" },
  ]);
  assert.ok(!text.includes("Watched one"));
  assert.ok(text.indexOf("Best one") < text.indexOf("Listed one"));
});

test("labels projects without an open licence", () => {
  assert.ok(renderProjects([{ ...good, license: "none" }]).includes("**No licence found.**"));
  assert.ok(renderProjects([{ ...good, license: "not-open" }]).includes("**Not open source.**"));
});

test("building twice changes nothing", () => {
  const once = renderReadme("# T\n\n<!-- projects:start -->\n<!-- projects:end -->\n", [good]);
  assert.deepEqual(renderReadme(once, [good]), once);
});
