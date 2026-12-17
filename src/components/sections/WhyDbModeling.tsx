const QUALITIES = [
  {
    label: "Free and open source",
    body: "No plan, no seat limit. The code is public under the Apache 2.0 licence.",
  },
  {
    label: "Your schema stays with you",
    body: "It runs on your computer, with no account and no telemetry.",
  },
  {
    label: "Plain files you own",
    body: "A .dbml text file that opens in dbdiagram.io and lives in Git next to your code.",
  },
];

export function WhyDbModeling() {
  return (
    <section id="why" className="border-b border-border bg-background">
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
        {QUALITIES.map((q) => (
          <li key={q.label} className="bg-background p-6 sm:p-8 space-y-2">
            <h3 className="text-base font-bold text-foreground tracking-tight">{q.label}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{q.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
