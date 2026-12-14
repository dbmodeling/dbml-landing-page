import { CommandBlock } from "@/components/ui/CommandBlock";
import { CellHeader } from "@/components/ui/CellHeader";
import { Keycap } from "@/components/ui/Keycap";

interface Capability {
  kind?: "shell" | "dbml" | "shortcut";
  index: string;
  label: string;
  meta: string;
  title: string;
  body: string;
  command: string;
  /** Illustrative excerpt of what the command produces. */
  output?: { label: string; text: string };
  /** Grid span on lg (6-column grid). */
  span: string;
}

const CAPABILITIES: Capability[] = [
  {
    index: "01",
    label: "SQL migrations & live drift",
    meta: "dbml-analysis · db-introspect",
    title: "Diff against a live database and generate up/down SQL migrations",
    body: "Compare your .dbml model against git HEAD or a live PostgreSQL, MySQL, SQL Server, or SQLite database in read-only mode. Pull drift back into DBML with minimal patches, or generate ALTER up/down scripts across 5 dialects with destructive-change warnings.",
    command: "dbml diff shop.dbml --against postgres://user@host/shop --format sql",
    output: {
      label: "migration.up.sql (excerpt)",
      text: "ALTER TABLE \"orders\" ADD COLUMN \"coupon_code\" varchar(32);\n-- WARNING: dropping column \"orders\".\"legacy_tag\" removes data\nALTER TABLE \"orders\" DROP COLUMN \"legacy_tag\";",
    },
    span: "lg:col-span-6",
  },
  {
    index: "02",
    label: "Connect & import SQL",
    meta: "db-introspect · sql-import",
    title: "Reverse-engineer live catalogs or .sql dumps into DBML",
    body: "Introspect PostgreSQL, MySQL, SQL Server, or SQLite catalogs (read-only, password via --password-stdin or DBML_PASSWORD), or parse DDL dumps from 5 dialects into clean DBML.",
    command: "dbml import --url postgres://user@host/shop -o shop.dbml",
    span: "lg:col-span-2",
  },
  {
    index: "03",
    label: "Live Rooms & P2P WebRTC",
    meta: "crates/collab · E2EE",
    title: "Real-time collaboration across Desktop, Web, and VS Code",
    body: "Host AES-256-GCM encrypted rooms with Editor/Viewer links and Follow mode. Run over LAN, self-hosted dbml relay, P2P with automatic relay fallback, or serverless direct P2P with QR codes.",
    command: "dbml run --share --relay https://relay.example.com --p2p",
    span: "lg:col-span-2",
  },
  {
    index: "04",
    label: "AI Agents via ACP",
    meta: "crates/acp-client",
    title: "Connect Claude Code, Gemini CLI, or Codex inside the workbench",
    body: "Attach active schema context and diagnostics to any locally installed ACP v1 agent with inline permission approval, workspace containment, and preserved Ctrl+Z undo history.",
    command: "Toggle ACP agent panel",
    kind: "shortcut",
    span: "lg:col-span-2",
  },
  {
    index: "05",
    label: "Full canvas editing",
    meta: "dbml-edit · sidecar",
    title: "Copy/paste pure DBML, align cards, and cycle detail levels",
    body: "Copy, cut, paste (cascading), duplicate, select all, right-click context menu, reorder columns, nudge with arrows (Alt+arrow in VS Code), 8 align/distribute actions, and 3 card detail levels (C).",
    command: "Ref: orders.user_id > users.id [delete: cascade]",
    kind: "dbml",
    span: "lg:col-span-3",
  },
  {
    index: "06",
    label: "DBML 2025–2026 parity",
    meta: "dbml-syntax · dbml-analysis",
    title: "TablePartial, Records, custom properties, and data lineage",
    body: "Full support for reusable ~partial blocks, paginated Records sample data (with INSERT export/import), inline/Metadata custom properties, Dep lineage layer, and multi-schema linting.",
    command: "Table sales.orders [owner: 'core'] { ~timestamps }",
    kind: "dbml",
    span: "lg:col-span-3",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-border bg-background">
      <div className="px-6 py-12 sm:py-16 border-b border-border text-center">
        <h2 className="text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.12] font-light text-muted-foreground max-w-2xl mx-auto">
          From a live database{" "}
          <strong className="font-bold text-foreground">
            to a diagram and back
          </strong>
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Detect live database drift, generate SQL up/down migrations, collaborate
          in E2EE P2P rooms, and pair with local ACP AI agents &mdash; all locally,
          with <code className="font-mono text-foreground">.dbml</code> as the
          single source of truth.
        </p>
      </div>

      {/* gap-px over a border-colored ground draws the hairlines, no per-cell border rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-px bg-border">
        {CAPABILITIES.map((item) => (
          <div
            key={item.index}
            className={`p-6 sm:p-8 bg-background ${
              item.output ? "md:col-span-2" : ""
            } ${item.span}`}
          >
            <div
              className={
                item.output
                  ? "grid gap-6 lg:grid-cols-2 lg:gap-10 h-full"
                  : "h-full"
              }
            >
              <div className="flex flex-col gap-2.5 h-full">
                <CellHeader
                  label={
                    <>
                      {item.index} &middot; {item.label}
                    </>
                  }
                  meta={item.meta}
                  stacked={!item.output && item.span !== "lg:col-span-3"}
                />
                <h3
                  className={`font-bold text-foreground tracking-tight ${
                    item.output ? "text-xl sm:text-2xl" : "text-base"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {item.body}
                </p>
                {item.kind === "shortcut" ? (
                  <div className="flex items-center gap-1.5 rounded border border-border bg-card p-3 font-mono text-xs text-foreground">
                    <Keycap>Ctrl</Keycap>
                    <Keycap>K</Keycap>
                    <span aria-hidden="true" className="text-muted-foreground">
                      &rarr;
                    </span>
                    <span>{item.command}</span>
                  </div>
                ) : (
                  <CommandBlock
                    command={item.command}
                    kind={item.kind}
                    copyLabel={`Copy: ${item.label}`}
                  />
                )}
              </div>

              {item.output && (
                <figure className="flex flex-col gap-2 justify-end">
                  <figcaption className="font-mono text-xs text-muted-foreground">
                    Output &middot; {item.output.label}
                  </figcaption>
                  <pre className="rounded border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground overflow-x-auto">
                    <code>{item.output.text}</code>
                  </pre>
                </figure>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
