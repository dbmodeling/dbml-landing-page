#!/usr/bin/env node
// Atualiza a documentação a partir de uma release do dbmodeling/dbml.
//
//   node scripts/sync-release.mjs --repo <checkout do dbml na tag> --cli <binário dbml da release>
//     copia assets/product-guide.json (página Novidades), gera gerado/vscode.json do
//     vscode-extension/package.json, gera gerado/acoes.json dos catálogos de ações do Desktop e da
//     Web e atualiza gerado/cli.json com a ajuda da CLI.
//     Sai com código 1 se alguma página ainda citar configuração ou comando removido.
//
//   node scripts/sync-release.mjs --check [--expect v0.9.5]
//     só confere que product-guide.json, gerado/cli.json e gerado/vscode.json estão na mesma
//     versão (e na esperada). Roda no prebuild; com DOCS_STRICT=1 a diferença vira erro.

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ACTIONS_SOURCES, buildActionsReference } from "./release-sync/acoes.mjs";
import {
  buildVscodeReference,
  checkVersions,
  findStaleReferences,
  mergeCliReference,
  removedVscodeKeys,
} from "./release-sync/lib.mjs";

const SITE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(SITE_ROOT, "src/content/docs");
const FILES = {
  productGuide: path.join(CONTENT_DIR, "product-guide.json"),
  cli: path.join(CONTENT_DIR, "gerado/cli.json"),
  vscode: path.join(CONTENT_DIR, "gerado/vscode.json"),
  actions: path.join(CONTENT_DIR, "gerado/acoes.json"),
};
const PRODUCT = {
  productGuide: "assets/product-guide.json",
  vscodePackage: "vscode-extension/package.json",
  vscodeNlsPt: "vscode-extension/package.nls.pt-br.json",
  vscodeNlsEn: "vscode-extension/package.nls.json",
  ...ACTIONS_SOURCES,
};
const STRICT = process.env.DOCS_STRICT === "1";

function arg(name) {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
}
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const writeJson = (file, data) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);

function check() {
  const problems = checkVersions(
    { productGuide: readJson(FILES.productGuide), cli: readJson(FILES.cli), vscode: readJson(FILES.vscode) },
    arg("--expect") ?? process.env.DOCS_RELEASE_VERSION,
  );
  for (const p of problems) console[STRICT ? "error" : "warn"](`[sync-release] ${p}`);
  if (problems.length && STRICT) process.exit(1);
  if (!problems.length) console.log("[sync-release] versões da documentação conferem");
}

function runHelp(cli, args) {
  const r = spawnSync(cli, args, { encoding: "utf8", env: { ...process.env, COLUMNS: "1000", NO_COLOR: "1" } });
  if (r.status !== 0) throw new Error(`\`${cli} ${args.join(" ")}\` saiu com ${r.status}: ${r.stderr}`);
  return r.stdout;
}

function cliVersion(cli) {
  const out = runHelp(cli, ["--version"]).trim();
  const m = /(\d+\.\d+\.\d+\S*)$/.exec(out);
  if (!m) throw new Error(`versão não reconhecida em \`${out}\``);
  return m[1];
}

function mdxPages() {
  const pages = {};
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (full.endsWith(".mdx")) pages[path.relative(CONTENT_DIR, full)] = readFileSync(full, "utf8");
    }
  };
  walk(CONTENT_DIR);
  return pages;
}

async function sync() {
  const repo = arg("--repo");
  const cli = arg("--cli");
  if (!repo || !cli) throw new Error("use --repo <checkout do dbml> --cli <binário dbml>, ou --check");
  for (const rel of Object.values(PRODUCT)) {
    if (!existsSync(path.join(repo, rel))) throw new Error(`${rel} não existe em ${repo}`);
  }

  // Novidades
  const guide = readJson(path.join(repo, PRODUCT.productGuide));
  writeJson(FILES.productGuide, guide);

  // VS Code
  const oldVscode = existsSync(FILES.vscode) ? readJson(FILES.vscode) : null;
  const vscode = buildVscodeReference(
    readJson(path.join(repo, PRODUCT.vscodePackage)),
    readJson(path.join(repo, PRODUCT.vscodeNlsPt)),
    readJson(path.join(repo, PRODUCT.vscodeNlsEn)),
  );
  writeJson(FILES.vscode, vscode);

  // Ações e atalhos (página Atalhos e tags <Atalho>)
  const oldActions = existsSync(FILES.actions) ? readJson(FILES.actions) : null;
  const actions = await buildActionsReference(repo, oldActions, (w) => console.warn(`[sync-release] ${w}`));
  writeJson(FILES.actions, actions);
  const actionIds = new Set(actions.acoes.map((a) => a.id));
  const removedActions = (oldActions?.acoes ?? []).map((a) => a.id).filter((id) => !actionIds.has(id));

  // CLI
  const version = cliVersion(cli);
  const topShort = runHelp(cli, ["-h"]);
  const commands = [...topShort.matchAll(/^ {2}([\w-]+) {2,}/gm)].map((m) => m[1]).filter((n) => n !== "help");
  const help = { top: { short: topShort, long: runHelp(cli, ["--help"]) }, subs: {} };
  for (const c of commands) help.subs[c] = { short: runHelp(cli, [c, "-h"]), long: runHelp(cli, [c, "--help"]) };
  const { reference, report } = mergeCliReference(readJson(FILES.cli), help, version);
  writeJson(FILES.cli, reference);

  console.log(
    `[sync-release] Novidades até ${guide.releases?.[0]?.version}, VS Code ${vscode.versao}, CLI ${version}, ${actions.acoes.length} ações`,
  );
  for (const [kind, items] of Object.entries(report)) {
    if (items.length) console.log(`[sync-release] CLI ${kind}: ${items.join(", ")}`);
  }

  const problems = checkVersions({ productGuide: guide, cli: reference, vscode }, arg("--expect"));
  const stale = findStaleReferences(mdxPages(), removedVscodeKeys(oldVscode, vscode));
  for (const p of problems) console.error(`[sync-release] ${p}`);
  for (const s of stale) console.error(`[sync-release] página cita algo removido: ${s}`);
  const staleActions = [];
  for (const [page, text] of Object.entries(mdxPages())) {
    for (const id of removedActions) if (text.includes(`acao="${id}"`)) staleActions.push(`${page}: <Atalho acao="${id}">`);
  }
  for (const s of staleActions) console.error(`[sync-release] página cita ação removida: ${s}`);
  if (problems.length || stale.length || staleActions.length) process.exit(1);
}

try {
  if (process.argv.includes("--check")) check();
  else await sync();
} catch (err) {
  console.error(`[sync-release] ${err.message}`);
  process.exit(1);
}
