/**
 * Prints a Markdown content-gap report from the quality gate (masterplan 13.3).
 * Run: npm run report:content
 */
import { allPages, qualityGate } from "@/content/registry";

const rows = allPages
  .map((p) => ({ p, g: qualityGate(p) }))
  .sort((a, b) => a.p.path.localeCompare(b.p.path));

const passing = rows.filter((r) => r.g.pass).length;
const tally = new Map<string, number>();
for (const { g } of rows)
  for (const f of g.failures) {
    const key = f.replace(/\d+/g, "N");
    tally.set(key, (tally.get(key) ?? 0) + 1);
  }

const out: string[] = [];
out.push(`# Content-gap report`, "", `${rows.length} content pages · ${passing} pass the quality gate · ${rows.length - passing} blocked.`, "");
out.push("## Blockers by frequency", "", "| Gate failure | Pages |", "|---|---|");
for (const [k, n] of [...tally.entries()].sort((a, b) => b[1] - a[1])) out.push(`| ${k} | ${n} |`);
out.push("", "## Per page", "", "| Page | Kind | Words | Failures |", "|---|---|---|---|");
for (const { p, g } of rows) out.push(`| \`${p.path}\` | ${p.kind} | ${g.words} | ${g.pass ? "✅ passes" : g.failures.join("; ")} |`);
console.log(out.join("\n"));
