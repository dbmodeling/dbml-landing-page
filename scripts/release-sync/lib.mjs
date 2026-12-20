// Funções puras da sincronia da documentação com uma release do dbmodeling/dbml.
// Sem dependências: rodam com `node` puro no CI e nos testes (`node --test`).

/** Seções da ajuda curta (`-h`) do clap. */
const SECTION = { ARGS: "Arguments:", OPTIONS: "Options:", COMMANDS: "Commands:", USAGE: "Usage:" };
/** Opções que a referência não lista (o próprio clap as gera em todo comando). */
const SKIPPED_OPTIONS = new Set(["--help"]);
/** Subcomandos que a referência não lista. */
const SKIPPED_COMMANDS = new Set(["help"]);
const TRAILERS = /\s*\[(default|env|possible values|aliases): ([^\]]*)\]\s*$/;

/** Troca `%chave%` pelo texto do pacote de idioma (pt-BR primeiro, inglês como reserva). */
export function resolveNls(text, nlsPt, nlsEn) {
  if (typeof text !== "string") return text;
  const m = /^%(.+)%$/.exec(text);
  if (!m) return text;
  return nlsPt[m[1]] ?? nlsEn[m[1]] ?? text;
}

/** Valor padrão como a referência mostra: string sem aspas, o resto em JSON compacto. */
function defaultAsText(value) {
  if (value === undefined) return null;
  return typeof value === "string" ? value : JSON.stringify(value);
}

/** Gera `gerado/vscode.json` a partir do `package.json` da extensão e dos pacotes de idioma. */
export function buildVscodeReference(pkg, nlsPt = {}, nlsEn = {}) {
  const r = (t) => resolveNls(t, nlsPt, nlsEn);
  const c = pkg.contributes ?? {};
  const cfg = c.configuration ?? {};
  const props = Array.isArray(cfg)
    ? Object.assign({}, ...cfg.map((x) => x.properties ?? {}))
    : (cfg.properties ?? {});
  const caps = pkg.capabilities ?? {};
  return {
    versao: pkg.version,
    comandos: (c.commands ?? []).map((cmd) => ({ id: cmd.command, titulo: r(cmd.title), categoria: r(cmd.category) })),
    configuracoes: Object.entries(props).map(([chave, p]) => {
      const out = {
        chave,
        tipo: p.type,
        padrao: defaultAsText(p.default),
        escopo: p.scope,
        descricao: r(p.markdownDescription ?? p.description),
      };
      if (Array.isArray(p.enum)) {
        out.valores = p.enum.map((valor, i) => ({ valor, descricao: r(p.enumDescriptions?.[i] ?? p.markdownEnumDescriptions?.[i] ?? "") }));
      }
      return out;
    }),
    editores: (c.customEditors ?? []).map((e) => ({
      id: e.viewType,
      nome: r(e.displayName),
      padroes: (e.selector ?? []).map((s) => s.filenamePattern),
      prioridade: e.priority,
    })),
    workspace_nao_confiavel: caps.untrustedWorkspaces?.description ?? null,
    workspace_nao_confiavel_suporte: caps.untrustedWorkspaces?.supported ?? null,
    configuracoes_restritas: caps.untrustedWorkspaces?.restrictedConfigurations ?? [],
    workspace_virtual: caps.virtualWorkspaces?.description ?? null,
    workspace_virtual_suporte: caps.virtualWorkspaces?.supported ?? null,
  };
}

/** Separa os `[default: x]`, `[env: X]`, `[possible values: a, b]` e `[aliases: y]` do fim da linha. */
function splitTrailers(text) {
  const meta = {};
  let rest = text;
  for (;;) {
    const m = TRAILERS.exec(rest);
    if (!m) break;
    meta[m[1]] = m[2];
    rest = rest.slice(0, m.index);
  }
  return { help: rest.trim(), meta };
}

/** Lê a ajuda curta (`-h`) de um comando do clap. */
export function parseShortHelp(text) {
  const lines = text.replace(/\r/g, "").split("\n");
  const out = { about: "", usage: "", positionals: [], options: [], commands: [] };
  let section = null;
  const aboutLines = [];
  for (const line of lines) {
    if (line.startsWith(SECTION.USAGE)) {
      out.usage = line.slice(SECTION.USAGE.length).trim();
      section = "usage";
      continue;
    }
    if (line === SECTION.ARGS || line === SECTION.OPTIONS || line === SECTION.COMMANDS) {
      section = line;
      continue;
    }
    if (section === null) {
      if (line.trim()) aboutLines.push(line.trim());
      continue;
    }
    if (!line.trim()) continue;
    if (section === SECTION.ARGS) {
      const m = /^\s{2}([<[])([^\]>]+)[\]>](\.\.\.)?\s{2,}(.*)$/.exec(line);
      if (m) {
        const { help } = splitTrailers(m[4]);
        out.positionals.push({ nome: m[2], obrigatorio: m[1] === "<", ajuda: help });
      }
    } else if (section === SECTION.OPTIONS) {
      const m = /^\s{2}(?:(-\w), )?\s*(--[\w-]+)(?: <([^>]+)>)?(?:\.\.\.)?\s{2,}(.*)$/.exec(line) ??
        /^\s{2}(?:(-\w), )?\s*(--[\w-]+)(?: <([^>]+)>)?(?:\.\.\.)?$/.exec(line);
      if (m && !SKIPPED_OPTIONS.has(m[2])) {
        const { help, meta } = splitTrailers(m[4] ?? "");
        out.options.push({
          nome: m[2],
          curto: m[1] ?? null,
          valor: m[3] ?? null,
          padrao: meta.default ?? null,
          env: meta.env ? meta.env.replace(/=.*$/, "") : null,
          aliases: meta.aliases ? meta.aliases.split(",").map((s) => s.trim()) : [],
          ajuda: help,
          valoresNomes: meta["possible values"] ? meta["possible values"].split(",").map((s) => s.trim()) : [],
        });
      }
    } else if (section === SECTION.COMMANDS) {
      const m = /^\s{2}([\w-]+)\s{2,}(.*)$/.exec(line);
      if (m && !SKIPPED_COMMANDS.has(m[1])) {
        const { help, meta } = splitTrailers(m[2]);
        out.commands.push({ nome: m[1], ajuda: help, aliases: meta.aliases ? meta.aliases.split(",").map((s) => s.trim()) : [] });
      }
    }
  }
  out.about = aboutLines.join(" ");
  const usageTokens = out.usage.replace(/\[[^\]]*\]/g, " ");
  const required = new Set(usageTokens.match(/--[\w-]+/g) ?? []);
  for (const o of out.options) o.obrigatorio = required.has(o.nome);
  return out;
}

/** Lê, da ajuda longa (`--help`), a descrição de cada valor possível: `{ "--format": { text: "..." } }`. */
export function parseValueHelps(text) {
  const lines = text.replace(/\r/g, "").split("\n");
  const out = {};
  let current = null;
  let inValues = false;
  for (const line of lines) {
    const opt = /^ {2,6}(?:-\w, )?(--[\w-]+)/.exec(line);
    if (opt) {
      current = opt[1];
      inValues = false;
      continue;
    }
    if (/^\s+Possible values:\s*$/.test(line)) {
      inValues = true;
      continue;
    }
    if (inValues) {
      const v = /^\s+- ([^:\s]+):\s*(.*)$/.exec(line);
      if (v && current) {
        (out[current] ??= {})[v[1]] = v[2].trim();
        continue;
      }
      if (line.trim()) inValues = false;
    }
  }
  return out;
}

/** Junta a lista de valores possíveis, mantendo apelidos e textos já documentados. */
function mergeValues(existing = [], names = [], helps = {}) {
  const byName = new Map(existing.map((v) => [v.nome, v]));
  return names.map((nome) => {
    const old = byName.get(nome);
    return { nome, aliases: old?.aliases ?? [], ajuda: helps[nome] ?? old?.ajuda ?? "" };
  });
}

/** Junta as opções lidas da ajuda com as já documentadas: atualiza o que mudou, mantém a ordem, avisa o que entrou e saiu. */
function mergeOptions(existing = [], parsed, valueHelps, where, report) {
  const byName = new Map(existing.map((o) => [o.nome, o]));
  const parsedNames = new Set(parsed.map((o) => o.nome));
  const result = [];
  for (const old of existing) {
    if (!parsedNames.has(old.nome)) {
      report.removed.push(`${where} ${old.nome}`);
      continue;
    }
    result.push(old.nome);
  }
  for (const p of parsed) {
    if (!byName.has(p.nome)) {
      report.added.push(`${where} ${p.nome}`);
      result.push(p.nome);
    }
  }
  const parsedByName = new Map(parsed.map((o) => [o.nome, o]));
  return result.map((nome) => {
    const p = parsedByName.get(nome);
    const old = byName.get(nome) ?? {};
    const next = {
      nome,
      curto: p.curto,
      valor: p.valor,
      padrao: p.padrao,
      env: p.env,
      aliases: p.aliases.length ? p.aliases : (old.aliases ?? []),
      ajuda: p.ajuda,
      obrigatorio: p.obrigatorio,
      valores: mergeValues(old.valores, p.valoresNomes, valueHelps[nome]),
    };
    if (old.nome && JSON.stringify(old) !== JSON.stringify(next)) report.changed.push(`${where} ${nome}`);
    return next;
  });
}

/**
 * Gera o novo `gerado/cli.json` a partir da ajuda da CLI da release.
 * `help` = { top: {short, long}, subs: { nome: {short, long} } }. Os códigos de saída vêm do arquivo atual.
 */
export function mergeCliReference(existing, help, version) {
  const report = { added: [], removed: [], changed: [] };
  const top = parseShortHelp(help.top.short);
  const topValues = parseValueHelps(help.top.long ?? "");
  const existingSubs = new Map((existing.subcomandos ?? []).map((s) => [s.nome, s]));
  const parsedSubNames = top.commands.map((c) => c.nome);
  const order = [
    ...(existing.subcomandos ?? []).map((s) => s.nome).filter((n) => parsedSubNames.includes(n)),
    ...parsedSubNames.filter((n) => !existingSubs.has(n)),
  ];
  for (const s of existing.subcomandos ?? []) if (!parsedSubNames.includes(s.nome)) report.removed.push(`subcomando ${s.nome}`);
  for (const n of parsedSubNames) if (!existingSubs.has(n)) report.added.push(`subcomando ${n}`);
  const subcomandos = order.map((nome) => {
    const listed = top.commands.find((c) => c.nome === nome);
    const sub = parseShortHelp(help.subs[nome]?.short ?? "");
    const subValues = parseValueHelps(help.subs[nome]?.long ?? "");
    const old = existingSubs.get(nome) ?? {};
    return {
      nome,
      aliases: listed.aliases.length ? listed.aliases : (old.aliases ?? []),
      ajuda: listed.ajuda,
      posicionais: sub.positionals,
      opcoes: mergeOptions(old.opcoes, sub.options, subValues, nome, report),
      // A CLI não tem subcomandos aninhados hoje; o site espera a lista mesmo vazia.
      subcomandos: old.subcomandos ?? [],
    };
  });
  return {
    reference: {
      binario: existing.binario ?? "dbml",
      versao: version,
      ajuda: top.about || existing.ajuda,
      posicionais: top.positionals,
      global: mergeOptions(existing.global, top.options, topValues, "global", report),
      subcomandos,
      codigos_saida: existing.codigos_saida ?? [],
    },
    report,
  };
}

/** Confere que Novidades, referência da CLI e referência do VS Code estão na mesma versão (e na esperada, se houver). */
export function checkVersions({ productGuide, cli, vscode }, expected) {
  const found = {
    "product-guide.json": productGuide?.releases?.[0]?.version ?? null,
    "gerado/cli.json": cli?.versao ?? null,
    "gerado/vscode.json": vscode?.versao ?? null,
  };
  const target = expected ? expected.replace(/^v/, "") : found["product-guide.json"];
  return Object.entries(found)
    .filter(([, v]) => v !== target)
    .map(([file, v]) => `${file} está na versão ${v ?? "(nenhuma)"}, esperado ${target}`);
}

/** Lista as páginas que ainda citam configurações ou comandos que a release removeu. */
export function findStaleReferences(pages, removedKeys) {
  const hits = [];
  for (const [file, text] of Object.entries(pages)) {
    for (const key of removedKeys) {
      if (text.includes(`\`${key}\``)) hits.push(`${file}: ${key}`);
    }
  }
  return hits;
}

/** Configurações e comandos que existiam na referência antiga e sumiram da nova. */
export function removedVscodeKeys(oldRef, newRef) {
  const newKeys = new Set([...newRef.configuracoes.map((c) => c.chave), ...newRef.comandos.map((c) => c.id)]);
  return [...(oldRef?.configuracoes ?? []).map((c) => c.chave), ...(oldRef?.comandos ?? []).map((c) => c.id)].filter(
    (k) => !newKeys.has(k),
  );
}
