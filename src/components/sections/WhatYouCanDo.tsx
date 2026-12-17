import { useCallback, useState } from "react";
import { Maximize2 } from "lucide-react";
import { CellHeader } from "@/components/ui/CellHeader";
import { CaptureLightbox, type LightboxImage } from "@/components/ui/CaptureLightbox";

interface UseCase {
  index: string;
  label: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  /** Grid span on lg (2-column grid). */
  span: string;
}

/**
 * Real captures of the public demo (v0.9.2), taken with a sample shop schema.
 * Replace a file in /public/screenshots/product/ to refresh a capture; keep the name.
 */
const USE_CASES: UseCase[] = [
  {
    index: "01",
    label: "Start from what you already have",
    title: "Turn an existing database into a diagram",
    body: "Paste a CREATE TABLE script or drop a .sql file, and DB Modeling finds the tables and relationships.",
    image: "/screenshots/product/import-sql.webp",
    alt: "Import SQL dialog with a PostgreSQL script on the left, the generated DBML preview on the right and the message 5 tables and 4 relationships detected",
    span: "lg:col-span-1",
  },
  {
    index: "02",
    label: "See the whole picture",
    title: "Understand how your data connects",
    body: "Every table becomes a card and every foreign key a line, so anyone can follow the structure.",
    image: "/screenshots/product/diagram-dark.webp",
    alt: "Dark diagram of a shop database with customers, orders, order items, products and payments connected by relationship lines, and a sidebar listing the tables",
    span: "lg:col-span-1",
  },
  {
    index: "03",
    label: "Edit by drawing or by typing",
    title: "Change the model the way you prefer",
    body: "Draw on the canvas or type in the editor beside it. Both stay in sync, in a plain text file you keep in Git.",
    image: "/screenshots/product/split-editor-light.webp",
    alt: "Light theme split view with the DBML text editor on the left and the matching diagram on the right",
    span: "lg:col-span-2",
  },
  {
    index: "04",
    label: "Hand it off",
    title: "Export SQL, images and documentation",
    body: "Get SQL for 5 databases, a Mermaid diagram, HTML or Markdown docs, or a PNG or SVG picture.",
    image: "/screenshots/product/export-code.webp",
    alt: "Export code menu listing PostgreSQL, MySQL, SQLite, SQL Server and Oracle SQL, Mermaid, and HTML or Markdown documentation",
    span: "lg:col-span-1",
  },
  {
    index: "05",
    label: "Work on it together",
    title: "Invite your team to a live session",
    body: "Edit the same diagram together in a live, end-to-end encrypted room.",
    image: "/screenshots/product/live-room.webp",
    alt: "Live Mode panel with options for local network, encrypted relay or direct peer-to-peer room, next to the diagram",
    span: "lg:col-span-1",
  },
];

/** Features without a capture yet, one line each. */
const MORE = [
  {
    title: "Keep the model and the database in line",
    body: "Compare your model with a live database and get the SQL migration to apply.",
  },
  {
    title: "Work with your AI agent",
    body: "Use Claude Code, Gemini CLI or Codex inside the app, with your schema as context.",
  },
];

export function WhatYouCanDo() {
  const [preview, setPreview] = useState<LightboxImage | null>(null);
  const close = useCallback(() => setPreview(null), []);

  return (
    <section id="use-cases" className="border-b border-border bg-background">
      <div className="px-6 py-12 sm:py-16 border-b border-border text-center">
        <h2 className="text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.12] font-light text-muted-foreground max-w-2xl mx-auto">
          What you can{" "}
          <strong className="font-bold text-foreground">do with it</strong>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
        {USE_CASES.map((item) => (
          <article key={item.index} className={`${item.span} bg-background p-6 sm:p-8 space-y-4`}>
            <CellHeader label={`${item.index} · ${item.label}`} />
            <button
              type="button"
              onClick={() => setPreview({ src: item.image, title: item.title })}
              className="group relative block w-full rounded border border-border overflow-hidden bg-[#121215] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              aria-label={`Enlarge: ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                width={1389}
                height={868}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-200 group-hover:scale-[1.01]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2 py-1 rounded bg-background/90 border border-border font-mono text-[10px] text-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" />
                Enlarge
              </span>
            </button>
            <h3 className="text-lg font-bold text-foreground tracking-tight">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">{item.body}</p>
          </article>
        ))}
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border-t border-border">
        {MORE.map((item) => (
          <li key={item.title} className="bg-background px-6 sm:px-8 py-5">
            <p className="text-sm font-semibold text-foreground">{item.title}</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ul>

      <CaptureLightbox image={preview} onClose={close} />
    </section>
  );
}
