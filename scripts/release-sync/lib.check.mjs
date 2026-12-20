// Testes da sincronia com a release. Rodam com `npm run test:sync` (node --test, sem dependências).
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildVscodeReference,
  checkVersions,
  findStaleReferences,
  mergeCliReference,
  parseShortHelp,
  parseValueHelps,
  removedVscodeKeys,
} from "./lib.mjs";

const TOP_SHORT = `DB Modeling CLI - Interactive database schema viewer and editor

Usage: dbml [OPTIONS] [FILE] [COMMAND]

Commands:
  run     Start the local server
  diff    Compare two .dbml files
  help    Print this message or the help of the given subcommand(s)

Arguments:
  [FILE]  Path to the .dbml file

Options:
  -p, --port <PORT>          Local web server port [default: 3000]
      --allowed-host <HOST>  Extra Host [env: DBML_ALLOWED_HOSTS=]
      --no-open              Do not open browser
  -h, --help                 Print help
  -V, --version              Print version
`;

const DIFF_SHORT = `Compare two .dbml files

Usage: dbml diff [OPTIONS] --mode <MODE> <OLD> [NEW]

Arguments:
  <OLD>  Baseline .dbml file
  [NEW]  .dbml file to compare

Options:
      --format <FORMAT>  Output format [default: text] [possible values: text, json]
      --mode <MODE>      Mode
  -h, --help             Print help (see more with '--help')
`;

const DIFF_LONG = `Compare two .dbml files

Usage: dbml diff [OPTIONS] --mode <MODE> <OLD> [NEW]

Options:
      --format <FORMAT>
          Output format

          Possible values:
          - text: Human-readable text
          - json: The serialized diff as JSON
          
          [default: text]

      --mode <MODE>
          Mode

  -h, --help
          Print help (see a summary with '-h')
`;

const RUN_SHORT = `Start the local server

Usage: dbml run [OPTIONS] [FILE]

Arguments:
  [FILE]  Path

Options:
      --share  Start a room
  -h, --help   Print help
`;

describe("parseShortHelp", () => {
  const top = parseShortHelp(TOP_SHORT);

  it("lê descrição, posicionais e subcomandos (sem o help)", () => {
    assert.equal(top.about, "DB Modeling CLI - Interactive database schema viewer and editor");
    assert.deepEqual(top.positionals, [{ nome: "FILE", obrigatorio: false, ajuda: "Path to the .dbml file" }]);
    assert.deepEqual(top.commands.map((c) => c.nome), ["run", "diff"]);
  });

  it("lê opções com curto, valor, padrão e env, e pula --help", () => {
    const names = top.options.map((o) => o.nome);
    assert.deepEqual(names, ["--port", "--allowed-host", "--no-open", "--version"]);
    const port = top.options[0];
    assert.equal(port.curto, "-p");
    assert.equal(port.valor, "PORT");
    assert.equal(port.padrao, "3000");
    assert.equal(port.ajuda, "Local web server port");
    assert.equal(top.options[1].env, "DBML_ALLOWED_HOSTS");
  });

  it("marca como obrigatórios os posicionais <X> e as opções fora de colchetes no uso", () => {
    const diff = parseShortHelp(DIFF_SHORT);
    assert.deepEqual(diff.positionals.map((p) => [p.nome, p.obrigatorio]), [["OLD", true], ["NEW", false]]);
    assert.equal(diff.options.find((o) => o.nome === "--mode").obrigatorio, true);
    assert.equal(diff.options.find((o) => o.nome === "--format").obrigatorio, false);
    assert.deepEqual(diff.options.find((o) => o.nome === "--format").valoresNomes, ["text", "json"]);
  });
});

describe("parseValueHelps", () => {
  it("lê a descrição de cada valor possível na ajuda longa", () => {
    assert.deepEqual(parseValueHelps(DIFF_LONG), {
      "--format": { text: "Human-readable text", json: "The serialized diff as JSON" },
    });
  });
});

describe("mergeCliReference", () => {
  const existing = {
    binario: "dbml",
    versao: "0.9.3",
    ajuda: "old",
    posicionais: [],
    global: [
      { nome: "--port", curto: "-p", valor: "PORT", padrao: "3000", env: null, aliases: [], ajuda: "Port", obrigatorio: false, valores: [] },
      { nome: "--gone", curto: null, valor: null, padrao: null, env: null, aliases: [], ajuda: "Removed", obrigatorio: false, valores: [] },
    ],
    subcomandos: [
      {
        nome: "diff",
        aliases: [],
        ajuda: "old",
        posicionais: [],
        opcoes: [
          {
            nome: "--format", curto: null, valor: "FORMAT", padrao: "text", env: null, aliases: [], ajuda: "Output format",
            obrigatorio: false, valores: [{ nome: "text", aliases: ["txt"], ajuda: "old text" }],
          },
        ],
      },
    ],
    codigos_saida: [{ comando: "diff", codigo: 2, significado: "Error" }],
  };
  const help = {
    top: { short: TOP_SHORT, long: "" },
    subs: { run: { short: RUN_SHORT, long: "" }, diff: { short: DIFF_SHORT, long: DIFF_LONG } },
  };
  const { reference, report } = mergeCliReference(existing, help, "0.9.5");

  it("atualiza a versão e mantém os códigos de saída", () => {
    assert.equal(reference.versao, "0.9.5");
    assert.deepEqual(reference.codigos_saida, existing.codigos_saida);
  });

  it("mantém as mesmas chaves que o site lê em cada subcomando", () => {
    for (const sub of reference.subcomandos) {
      assert.deepEqual(Object.keys(sub), ["nome", "aliases", "ajuda", "posicionais", "opcoes", "subcomandos"]);
      assert.ok(Array.isArray(sub.subcomandos));
    }
  });

  it("mantém a ordem antiga, acrescenta o que é novo e avisa o que saiu", () => {
    assert.deepEqual(reference.subcomandos.map((s) => s.nome), ["diff", "run"]);
    assert.deepEqual(reference.global.map((o) => o.nome), ["--port", "--allowed-host", "--no-open", "--version"]);
    assert.ok(report.removed.includes("global --gone"));
    assert.ok(report.added.includes("subcomando run"));
  });

  it("guarda os apelidos dos valores e troca o texto pelo da release", () => {
    const format = reference.subcomandos[0].opcoes.find((o) => o.nome === "--format");
    assert.deepEqual(format.valores, [
      { nome: "text", aliases: ["txt"], ajuda: "Human-readable text" },
      { nome: "json", aliases: [], ajuda: "The serialized diff as JSON" },
    ]);
    assert.equal(reference.subcomandos[0].opcoes.find((o) => o.nome === "--mode").obrigatorio, true);
  });
});

describe("buildVscodeReference", () => {
  const pkg = {
    version: "0.9.5",
    contributes: {
      commands: [{ command: "dbmodeling.openSample", title: "%cmd.sample%", category: "DB Modeling" }],
      configuration: {
        properties: {
          "dbmodeling.defaultEditor": { type: "string", enum: ["text", "both"], enumDescriptions: ["%e.text%", "Both"], default: "both", scope: "application", description: "%cfg.editor%" },
          "dbmodeling.list": { type: "array", default: ["a"], scope: "application", markdownDescription: "List" },
          "dbmodeling.flag": { type: "boolean", default: true, scope: "machine", description: "Flag" },
        },
      },
      customEditors: [{ viewType: "dbmodeling.editor", displayName: "Canvas", selector: [{ filenamePattern: "*.dbml" }], priority: "option" }],
    },
    capabilities: {
      untrustedWorkspaces: { supported: "limited", description: "U", restrictedConfigurations: ["dbmodeling.cliPath"] },
      virtualWorkspaces: { supported: "limited", description: "V" },
    },
  };
  const ref = buildVscodeReference(pkg, { "cmd.sample": "Ver exemplo", "cfg.editor": "Editor" }, { "e.text": "Text" });

  it("traduz títulos e descrições com o pacote pt-BR e usa o inglês como reserva", () => {
    assert.deepEqual(ref.comandos, [{ id: "dbmodeling.openSample", titulo: "Ver exemplo", categoria: "DB Modeling" }]);
    assert.equal(ref.configuracoes[0].descricao, "Editor");
    assert.deepEqual(ref.configuracoes[0].valores, [{ valor: "text", descricao: "Text" }, { valor: "both", descricao: "Both" }]);
  });

  it("mostra padrões que não são texto em JSON compacto e só põe valores em enum", () => {
    assert.equal(ref.configuracoes[1].padrao, '["a"]');
    assert.equal(ref.configuracoes[2].padrao, "true");
    assert.equal("valores" in ref.configuracoes[1], false);
  });

  it("lê editores e capacidades", () => {
    assert.deepEqual(ref.editores, [{ id: "dbmodeling.editor", nome: "Canvas", padroes: ["*.dbml"], prioridade: "option" }]);
    assert.deepEqual(ref.configuracoes_restritas, ["dbmodeling.cliPath"]);
    assert.equal(ref.workspace_virtual, "V");
  });
});

describe("checkVersions", () => {
  const files = (a, b, c) => ({ productGuide: { releases: [{ version: a }] }, cli: { versao: b }, vscode: { versao: c } });

  it("aceita os três arquivos na mesma versão", () => {
    assert.deepEqual(checkVersions(files("0.9.5", "0.9.5", "0.9.5")), []);
  });

  it("acusa o arquivo atrasado", () => {
    assert.equal(checkVersions(files("0.9.5", "0.9.5", "0.9.3")).length, 1);
  });

  it("compara com a tag esperada, com ou sem v", () => {
    assert.equal(checkVersions(files("0.9.5", "0.9.5", "0.9.5"), "v0.9.6").length, 3);
    assert.deepEqual(checkVersions(files("0.9.5", "0.9.5", "0.9.5"), "v0.9.5"), []);
  });
});

describe("referências removidas", () => {
  it("lista configurações e comandos que sumiram e as páginas que ainda os citam", () => {
    const removed = removedVscodeKeys(
      { configuracoes: [{ chave: "dbmodeling.acpCommand" }, { chave: "dbmodeling.cliPath" }], comandos: [{ id: "dbmodeling.old" }] },
      { configuracoes: [{ chave: "dbmodeling.cliPath" }], comandos: [] },
    );
    assert.deepEqual(removed, ["dbmodeling.acpCommand", "dbmodeling.old"]);
    const hits = findStaleReferences({ "a.mdx": "use `dbmodeling.acpCommand`", "b.mdx": "nada" }, removed);
    assert.deepEqual(hits, ["a.mdx: dbmodeling.acpCommand"]);
  });
});
