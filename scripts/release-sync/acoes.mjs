// Gera `gerado/acoes.json` (página Atalhos e tags <Atalho>) a partir do checkout do dbmodeling/dbml.
//
// Fontes, lidas como texto (sem compilar o produto):
//   crates/app/src/actions.rs          catálogo do Desktop: e("tecla", Acao, "Grupo", "Rótulo")
//   packages/canvas-web/src/actions.ts catálogo da Web:    e('tecla', ['Tecla'], 'Acao', 'Grupo', 'Rótulo')
//   crates/app/src/i18n/catalog.rs e packages/canvas-web/src/i18n.ts   tradução pt-BR -> en
//   vscode-extension/package.json      comandos do VS Code (modalidade "vscode")
//
// O que não dá para ler (rótulo montado em tempo de execução, por exemplo) fica de fora com um aviso.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { build } from "esbuild";

export const ACTIONS_SOURCES = {
  desktop: "crates/app/src/actions.rs",
  web: "packages/canvas-web/src/actions.ts",
  i18nDesktop: "crates/app/src/i18n/catalog.rs",
  i18nWeb: "packages/canvas-web/src/i18n.ts",
  vscodePackage: "vscode-extension/package.json",
};

/** Mesma ação com id e rótulo diferentes no Desktop e na Web (Desktop -> Web). */
const DESKTOP_WEB_ALIASES = { DuplicateTable: "DuplicateTables", ToggleDiffMode: "ToggleDiff" };

const CONST_DIRS = ["crates/app/src", "packages/canvas-web/src"];
const MAC_MOD = "Cmd";

/** Separa os argumentos de uma chamada a partir do índice logo após `(`; devolve [args, fim]. */
function splitCall(src, start) {
  const args = [];
  let depth = 0;
  let cur = "";
  let quote = null;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      cur += c;
      if (c === "\\") {
        cur += src[++i];
      } else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      cur += c;
      continue;
    }
    if (c === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (c === "(" || c === "[" || c === "{") depth++;
    if (c === ")" || c === "]" || c === "}") {
      if (depth === 0) {
        args.push(cur.trim());
        return [args.filter((a) => a !== ""), i];
      }
      depth--;
    }
    if (c === "," && depth === 0) {
      args.push(cur.trim());
      cur = "";
      continue;
    }
    cur += c;
  }
  return [args, src.length];
}

function literal(token) {
  const m = /^(["'`])([\s\S]*)\1$/.exec(token);
  return m ? m[2].replace(/\\(["'\\])/g, "$1") : null;
}

/** Constantes de texto do produto: `const X: &str = "..."`, `export const X = '...'` e `X = { K: '...' }`. */
function collectConstants(repo) {
  const consts = new Map();
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name !== "node_modules" && e.name !== "dist") walk(full);
      } else if (/\.(rs|ts)$/.test(e.name) && !/\.test\.ts$/.test(e.name)) {
        const src = readFileSync(full, "utf8");
        for (const m of src.matchAll(/\bconst\s+([A-Z][A-Z0-9_]*)\s*:\s*&(?:'static\s+)?str\s*=\s*"((?:[^"\\]|\\.)*)"/g)) {
          if (!consts.has(m[1])) consts.set(m[1], m[2]);
        }
        for (const m of src.matchAll(/export\s+const\s+([A-Z][A-Z0-9_]*)\s*=\s*'((?:[^'\\]|\\.)*)'/g)) {
          if (!consts.has(m[1])) consts.set(m[1], m[2]);
        }
        for (const m of src.matchAll(/export\s+const\s+([A-Z][A-Z0-9_]*)\s*=\s*\{([\s\S]*?)\}\s*(?:as\s+const)?;/g)) {
          for (const p of m[2].matchAll(/\b([A-Z][A-Z0-9_]*)\s*:\s*'((?:[^'\\]|\\.)*)'/g)) {
            const key = `${m[1]}.${p[1]}`;
            if (!consts.has(key)) consts.set(key, p[2]);
          }
        }
      }
    }
  };
  for (const d of CONST_DIRS) if (existsSync(path.join(repo, d))) walk(path.join(repo, d));
  return consts;
}

function resolver(consts, locals) {
  return (token) => {
    const lit = literal(token);
    if (lit !== null) return lit;
    const id = token.replace(/^crate::(?:\w+::)*/, "");
    if (locals.has(id)) return locals.get(id);
    if (consts.has(id)) return consts.get(id);
    return null;
  };
}

function translations(src, re) {
  const map = new Map();
  for (const m of src.matchAll(re)) map.set(m[1], m[2]);
  return map;
}

/** "ctrl-shift-=" -> "Ctrl+Shift+=" (e "secondary" vira Ctrl, ou Cmd no macOS). */
export function formatKey(key, mac) {
  if (!key) return null;
  const parts = [];
  for (const raw of key.split(/-(?!$)/)) {
    const k = raw === "" ? "-" : raw;
    const named = {
      ctrl: "Ctrl",
      secondary: mac ? MAC_MOD : "Ctrl",
      cmd: MAC_MOD,
      alt: "Alt",
      shift: "Shift",
      escape: "Esc",
      delete: "Del",
      backspace: "Backspace",
      enter: "Enter",
      tab: "Tab",
      space: "Space",
      up: "↑",
      down: "↓",
      left: "←",
      right: "→",
    }[k.toLowerCase()];
    parts.push(named ?? (/^f\d+$/i.test(k) ? k.toUpperCase() : k.length === 1 ? k.toUpperCase() : k));
  }
  return parts.join("+");
}

function desktopEntries(repo, consts, warn) {
  const src = readFileSync(path.join(repo, ACTIONS_SOURCES.desktop), "utf8");
  const body = src.slice(src.indexOf("pub fn catalog()"));
  const locals = new Map();
  for (const m of body.matchAll(/let\s+(\w+)\s*=\s*([\w:]+)\s*;/g)) {
    const v = consts.get(m[2].replace(/^crate::(?:\w+::)*/, ""));
    if (v !== undefined) locals.set(m[1], v);
  }
  const resolve = resolver(consts, locals);
  const out = [];
  for (const m of body.matchAll(/\b(e|canvas)\(\s*/g)) {
    const [args] = splitCall(body, m.index + m[0].length);
    if (args.length !== 4 || !/^[A-Z]\w*$/.test(args[1])) continue;
    const [key, group, label] = [resolve(args[0]), resolve(args[2]), resolve(args[3])];
    if (key === null || group === null || label === null) {
      warn(`Desktop: ${args[1]} ficou de fora (rótulo ou grupo não é texto fixo)`);
      continue;
    }
    out.push({ id: args[1], key, group, label });
  }
  // Entradas montadas à mão: `Entry { binding: Some(KeyBinding::new("tecla", Acao, ..)), group, label: t("..") }`.
  for (const m of body.matchAll(/Entry\s*\{\s*binding:\s*Some\(\s*KeyBinding::new\(\s*"([^"]*)"\s*,\s*([A-Z]\w*)[\s\S]*?group:\s*([\w:"]+)\s*,\s*label:\s*crate::i18n::t\(\s*"((?:[^"\\]|\\.)*)"\s*\)/g)) {
    const group = resolve(m[3]);
    if (group !== null) out.push({ id: m[2], key: m[1], group, label: m[4] });
  }
  // `entries.extend(LISTA.iter().map(|&(x, label)| e("", Acao(x), grupo, label)))`: uma entrada por
  // item da lista, sem id próprio (junta-se à ação da Web de mesmo rótulo).
  for (const m of body.matchAll(/([A-Z][A-Z0-9_]+)\s*\.iter\(\)\s*\.map\(\s*\|&\(\w+,\s*\w+\)\|\s*e\(\s*/g)) {
    const [args] = splitCall(body, m.index + m[0].length);
    const list = new RegExp(`const\\s+${m[1]}\\s*:[^=]*=\\s*\\[([\\s\\S]*?)\\];`).exec(src);
    const group = resolve(args[2]);
    if (!list || group === null) {
      warn(`Desktop: lista ${m[1]} ficou de fora`);
      continue;
    }
    for (const t of list[1].matchAll(/\(\s*[\w:]+\s*,\s*"((?:[^"\\]|\\.)*)"\s*\)/g)) {
      out.push({ id: null, key: resolve(args[0]) ?? "", group, label: t[1] });
    }
  }
  return out;
}

/** Executa `catalog()` da Web (pt-BR e en) com o esbuild; pacotes externos viram módulos vazios. */
async function webEntries(repo) {
  const stub = {
    name: "stub",
    setup(b) {
      b.onResolve({ filter: /^[^./]/ }, (a) => ({ path: a.path, namespace: "stub" }));
      b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
        contents: "module.exports = new Proxy(function () {}, { get: (_t, k) => (k === '__esModule' ? false : function () {}) });",
        loader: "js",
      }));
    },
  };
  const result = await build({
    stdin: {
      contents: 'export { catalog } from "./src/actions.ts"; export { setLanguage } from "./src/i18n.ts";',
      resolveDir: path.join(repo, "packages/canvas-web"),
      loader: "ts",
    },
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    logLevel: "silent",
    plugins: [stub],
    loader: { ".wasm": "empty", ".css": "text", ".svg": "text", ".woff2": "empty", ".woff": "empty", ".ttf": "empty" },
  });
  const mod = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
  mod.setLanguage("pt-BR");
  const pt = mod.catalog();
  mod.setLanguage("en");
  const en = new Map(mod.catalog().map((e) => [e.id, e]));
  return pt.map((e) => ({ id: e.id, key: e.key, group: e.group, label: e.label, groupEn: en.get(e.id)?.group, labelEn: en.get(e.id)?.label }));
}

function webEntriesFromText(repo, consts, warn) {
  const src = readFileSync(path.join(repo, ACTIONS_SOURCES.web), "utf8");
  const body = src.slice(src.indexOf("export function catalog()"));
  const resolve = resolver(consts, new Map());
  const out = [];
  for (const m of body.matchAll(/\be\(\s*/g)) {
    const [args] = splitCall(body, m.index + m[0].length);
    if (args.length !== 5) continue;
    const id = literal(args[2]);
    if (!id) continue;
    const [key, group, label] = [resolve(args[0]), resolve(args[3]), resolve(args[4])];
    if (key === null || group === null || label === null) {
      warn(`Web: ${id} ficou de fora (rótulo ou grupo não é texto fixo)`);
      continue;
    }
    out.push({ id, key, group, label });
  }
  return out;
}

const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const lcFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/**
 * Monta o conteúdo de `gerado/acoes.json`. `previous` (o arquivo atual) só serve para manter a
 * modalidade "vscode" de ações que o arquivo antigo já dava como presentes na extensão.
 */
export async function buildActionsReference(repo, previous, warn = () => {}) {
  const consts = collectConstants(repo);
  const desktop = desktopEntries(repo, consts, warn);
  const web = await webEntries(repo);
  const trDesk = translations(
    readFileSync(path.join(repo, ACTIONS_SOURCES.i18nDesktop), "utf8"),
    /\(\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,?\s*\)/g,
  );
  const vscodeCommands = new Set(
    JSON.parse(readFileSync(path.join(repo, ACTIONS_SOURCES.vscodePackage), "utf8")).contributes.commands.map(
      (c) => c.command,
    ),
  );
  const previousIds = new Set((previous?.acoes ?? []).map((a) => a.id));
  const prevVscode = new Set((previous?.acoes ?? []).filter((a) => a.modalidades?.includes("vscode")).map((a) => a.id));

  // Desktop e Web às vezes dão ids diferentes à mesma ação (CycleDetail e CycleCardDetail): junta
  // pelo id e, sem id igual, pelo rótulo em pt-BR.
  const norm = (label) => label.replace(/…$/, "").trim().toLowerCase();
  const items = [];
  const byId = new Map();
  const byLabel = new Map();
  for (const w of web) {
    const item = { ids: new Set([w.id]), web: w, desktop: null };
    items.push(item);
    byId.set(w.id, item);
    if (!byLabel.has(norm(w.label))) byLabel.set(norm(w.label), item);
  }
  for (const d of desktop) {
    const item = (d.id && (byId.get(d.id) ?? byId.get(DESKTOP_WEB_ALIASES[d.id]))) ?? byLabel.get(norm(d.label));
    if (item && !item.desktop) {
      item.desktop = d;
      if (d.id) item.ids.add(d.id);
      continue;
    }
    if (!d.id) {
      warn(`Desktop: "${d.label}" não tem ação equivalente na Web e ficou de fora`);
      continue;
    }
    const own = { ids: new Set([d.id]), web: null, desktop: d };
    items.push(own);
    byId.set(d.id, own);
  }

  const acoes = items
    .map(({ ids, web: w, desktop: d }) => {
      const all = [...ids];
      const id = all.find((x) => previousIds.has(x)) ?? w?.id ?? d.id;
      const base = d ?? w;
      const modalidades = [];
      if (d) modalidades.push("desktop");
      if (w) modalidades.push("web");
      if (all.some((x) => vscodeCommands.has(`dbmodeling.${lcFirst(x)}`)) || (w && all.some((x) => prevVscode.has(x)))) {
        modalidades.push("vscode");
      }
      const atalhos = {};
      if (d) atalhos.desktop = d.key ? { padrao: formatKey(d.key, false), macos: formatKey(d.key, true) } : null;
      if (w) {
        const k = formatKey(w.key, false);
        atalhos.web = k ? { padrao: k, macos: k.replace(/\bCtrl\b/g, MAC_MOD) } : null;
      }
      const ptLabel = w?.label ?? base.label;
      const ptGroup = w?.group ?? base.group;
      return {
        id,
        grupo: slug(ptGroup),
        grupo_rotulo: { "pt-BR": ptGroup, en: w?.groupEn ?? trDesk.get(ptGroup) ?? ptGroup },
        rotulo: { "pt-BR": ptLabel, en: w?.labelEn ?? trDesk.get(ptLabel) ?? ptLabel },
        atalhos,
        modalidades,
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));

  return { gerado_de: [ACTIONS_SOURCES.desktop, ACTIONS_SOURCES.web], acoes };
}
