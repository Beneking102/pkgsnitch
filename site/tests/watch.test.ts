import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import axios from "../src/data/axios.json" with { type: "json" };
import demo from "../src/data/demo.json" with { type: "json" };
import week from "../src/data/week.json" with { type: "json" };
import { longDate, packageUrl, STATES, summarize, type Week } from "../src/lib/watch.ts";

const outcome = (name: string, verdict: string, more = {}) => ({
  ecosystem: "npm", name, from: "1.0.0", to: "1.0.1", advice: "apply",
  report: { verdict, findings: [], phases: [{ syscalls: 40 }, { syscalls: 2 }] }, ...more,
}) as Parameters<typeof summarize>[0]["outcomes"][number];

test("serious packages come first, then by name", () => {
  const { packages } = summarize({ outcomes: [outcome("b", "info"), outcome("a", "info"), outcome("d", "low"), outcome("c", "critical"), outcome("e", "medium")] }, "2026-12-28");
  assert.deepEqual(packages.map(({ name, state }) => [name, state]), [["c", "look"], ["e", "new"], ["d", "minor"], ["a", "quiet"], ["b", "quiet"]]);
  assert.equal(packages[0]!.calls, 42);
});

test("a failed run is never shown as clean", () => {
  const { packages } = summarize({
    outcomes: [outcome("a", "info", { error: "container stopped", report: null }), outcome("b", "info", { advice: "unknown", reason: "install broke off" })],
  }, "2026-12-28");
  assert.deepEqual(packages.map(({ state, reason }) => [state, reason]), [["unknown", "container stopped"], ["unknown", "install broke off"]]);
});

test("only what the new version adds is shown", () => {
  const finding = { severity: "high", phase: null, title: "install script added", target: "postinstall: x" };
  const { packages } = summarize({
    outcomes: [outcome("a", "high", { report: { verdict: "high", phases: [], findings: [{ ...finding, change: "added" }, { ...finding, change: "removed" }, { ...finding, severity: "info", change: "added" }] } })],
  }, "2026-12-28");
  assert.deepEqual(packages[0]!.findings, [{ ...finding, phase: "manifest" }]);
});

test("the data of the website is complete", () => {
  const { packages, date } = week as Week;
  assert.ok(packages.length >= 90, `only ${packages.length} packages`);
  assert.match(longDate(date), /^\d{1,2} \w+ 20\d\d$/);
  assert.equal(new Set(packages.map(({ registry, name }) => `${registry}/${name}`)).size, packages.length);
  for (const item of packages) {
    assert.ok(STATES[item.state], item.name);
    assert.ok(URL.canParse(packageUrl(item)), item.name);
  }
  assert.equal(demo.findings.length, 15);
});

// The case study says: three findings and "medium" before, nine and "critical" after.
test("the case study tells what the two runs really found", () => {
  const severities = (run: Array<{ severity: string }>) => new Set(run.map(({ severity }) => severity));
  assert.equal(axios.before.length, 3);
  assert.deepEqual(severities(axios.before), new Set(["medium"]));
  assert.equal(axios.after.length, 9);
  assert.ok(severities(axios.after).has("critical"));
});

// It also shows a line of setup.js with its meaning, and says: nine of twelve
// variants are attacks, 0.3.0 let five of them through, 0.4.0 none.
test("the case study shows the real script and the real verdicts", () => {
  const { script, variants } = axios;
  assert.equal(Buffer.from([...script.hidden].reverse().join(""), "base64").toString(), script.plain);
  assert.ok(readFileSync(new URL("../../demo/axios-2026/crypto-4.2.1/setup.js", import.meta.url), "utf8").includes(script.hidden));

  const { build, later, watched, ...attacks } = variants;
  const fails = (severity: string) => severity === "high" || severity === "critical";
  assert.equal(Object.keys(attacks).length, 9);
  assert.equal(Object.values(attacks).filter(({ before }) => !fails(before)).length, 5);
  assert.ok(Object.values(attacks).every(({ after }) => fails(after)));
  assert.ok([build, later, watched].every(({ before, after }) => before === after && !fails(after)));
});
