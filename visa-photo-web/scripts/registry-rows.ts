/**
 * VisaYes's rows in the shared tool registry (~/startups/shared/superduper-tools/registry/tools.json),
 * generated from the same list the header, footer and hub use (`toolsFor`), so the registry cannot
 * drift from the site. `npx vite-node -c scripts/vite.registry.config.mjs scripts/registry-rows.ts` prints the rows; `--write` replaces the rows.
 * Then commit superduper-tools and bump the sites that list other sites' tools.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { toolsFor } from "../src/data/tools";
import { dict, langsFor } from "../src/data/locales";

const SOURCE = `${process.env.HOME}/startups/shared/superduper-tools/registry/tools.json`;
const CATEGORY: Record<string, string> = { "photo-checker": "analyze", background: "edit", compress: "edit", "compress-pdf": "edit", "scans-to-pdf": "edit", signature: "edit", custom: "prepare" };

// `models` is a reference page about the background models, not a tool.
const rows = toolsFor("en" as never, dict("en" as never)).filter((t) => t.segment !== "models").map((t) => {
  const langs = langsFor([t.segment]) as string[];
  return {
    id: `visayes-${t.segment}`,
    category: CATEGORY[t.segment] ?? "edit",
    canonical_site: "visayes",
    path: `/${t.segment}/`, // the site adds /en/, /ru/ (locale_prefix: "all")
    languages: ["en", ...langs.filter((l) => l !== "en").sort()],
    schema: "WebApplication",
    name: t.name,
    blurb: t.blurb,
    // Other sites list this tool in their reader's language: each locale's own heading and lead.
    l10n: Object.fromEntries(
      langs.filter((l) => l !== "en").sort().flatMap((l) => {
        const x = toolsFor(l as never, dict(l as never)).find((y) => y.segment === t.segment);
        return x ? [[l, { name: x.name, blurb: x.blurb }]] : [];
      }),
    ),
  };
});

const reg = JSON.parse(readFileSync(SOURCE, "utf8"));
const others = reg.tools.filter((t: { canonical_site: string }) => t.canonical_site !== "visayes");
if (!process.argv.includes("--write")) {
  console.log(JSON.stringify(rows, null, 1));
} else {
  const block = (o: Record<string, unknown>) => Object.entries(o).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n");
  const tools = [...others, ...rows];
  writeFileSync(SOURCE, `{\n  "$comment": ${JSON.stringify(reg.$comment)},\n  "categories": {\n${block(reg.categories)}\n  },\n  "sites": {\n${block(reg.sites)}\n  },\n  "tools": [\n${tools.map((t) => `    ${JSON.stringify(t)}`).join(",\n")}\n  ]\n}\n`);
  console.log(`wrote ${rows.length} visayes rows`);
}
