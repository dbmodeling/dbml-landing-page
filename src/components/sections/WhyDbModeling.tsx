import { CellHeader } from "@/components/ui/CellHeader";

const QUALITIES = [
  {
    label: "Free and open source",
    body: "No plan to pick and no seat limit. The code is public under the Apache 2.0 licence.",
  },
  {
    label: "Your schema stays with you",
    body: "It runs on your computer, with no account and no telemetry. The online demo keeps everything in your own browser.",
  },
  {
    label: "Plain files you own",
    body: "Your model is a .dbml text file that works with dbdiagram.io, reads well in a code review and lives in Git next to your code.",
  },
  {
    label: "Wherever you work",
    body: "A desktop app for Windows, macOS and Linux, a version that runs in the browser, and an extension for VS Code.",
  },
  {
    label: "Five databases",
    body: "Import from and export to PostgreSQL, MySQL, SQLite, SQL Server and Oracle.",
  },
  {
    label: "Built for teamwork",
    body: "Live sessions with end-to-end encryption, and changes you can compare like any other file in your repository.",
  },
];

const AUDIENCES = [
  {
    who: "Developers who keep the schema in Git",
    why: "Review database changes in a pull request, the same way you review code.",
  },
  {
    who: "Teams that can't upload a schema to the cloud",
    why: "Model sensitive databases without sending them to anyone's server.",
  },
  {
    who: "Whoever owns the migrations",
    why: "See what changed between the model and the real database, and get the SQL to apply it.",
  },
  {
    who: "Students and small teams",
    why: "Learn and document a database visually, for free, without signing up.",
  },
];

export function WhyDbModeling() {
  return (
    <section id="why" className="border-b border-border bg-background">
      <div className="px-6 py-12 sm:py-16 border-b border-border text-center">
        <h2 className="text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.12] font-light text-muted-foreground max-w-2xl mx-auto">
          Why teams{" "}
          <strong className="font-bold text-foreground">pick DB Modeling</strong>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border-b border-border">
        {QUALITIES.map((q, i) => (
          <div key={q.label} className="bg-background p-6 sm:p-8 space-y-2">
            <CellHeader label={String(i + 1).padStart(2, "0")} />
            <h3 className="text-base font-bold text-foreground tracking-tight">{q.label}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{q.body}</p>
          </div>
        ))}
      </div>

      <div className="px-6 sm:px-8 py-3 border-b border-border bg-card flex items-center gap-2.5">
        <span aria-hidden="true" className="w-2 h-2 bg-signal-strong inline-block shrink-0" />
        <span className="text-xs font-bold tracking-tight text-foreground">Who it's for</span>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
        {AUDIENCES.map((a) => (
          <li key={a.who} className="bg-background px-6 sm:px-8 py-5">
            <p className="text-sm font-semibold text-foreground">{a.who}</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{a.why}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
