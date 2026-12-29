// Turns the JSON of `pkgsnitch watch` into the part the website shows.
//
//   node scripts/data.ts <watch.json> [date]

import { readFileSync, writeFileSync } from "node:fs";
import { summarize } from "../src/lib/watch.ts";

const [input, date = new Date().toISOString().slice(0, 10)] = process.argv.slice(2);
if (!input) throw new Error("usage: node scripts/data.ts <watch.json> [date]");
const week = summarize(JSON.parse(readFileSync(input, "utf8")), date);
writeFileSync(new URL("../src/data/week.json", import.meta.url), `${JSON.stringify(week, null, 1)}\n`);
console.log(`${week.packages.length} packages, observed on ${week.date}`);
