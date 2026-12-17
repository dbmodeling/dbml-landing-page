import { CellHeader } from "@/components/ui/CellHeader";

const STEPS = [
  {
    index: "01",
    title: "Bring your schema",
    body: "Import a SQL script, connect to a database in read-only mode, open a .dbml file you already have, or start from a blank canvas.",
  },
  {
    index: "02",
    title: "Shape it visually",
    body: "Drag tables, connect columns, group related tables and tidy the layout with one click. Every change is saved as readable text.",
  },
  {
    index: "03",
    title: "Share and ship",
    body: "Export SQL, pictures or docs, compare your model with the real database and generate the migration scripts to bring them in line.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border bg-background">
      <div className="px-6 sm:px-8 py-3 border-b border-border bg-card flex items-center gap-2.5">
        <span aria-hidden="true" className="w-2 h-2 bg-signal-strong inline-block shrink-0" />
        <span className="text-xs font-bold tracking-tight text-foreground">How it works</span>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
        {STEPS.map((step) => (
          <li key={step.index} className="bg-background p-6 sm:p-8 space-y-3">
            <CellHeader label={step.index} />
            <h3 className="text-xl font-bold text-foreground tracking-tight">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
