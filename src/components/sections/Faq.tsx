import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DownloadCTA } from "@/components/ui/DownloadCTA";
import { ROUTE_DOCS } from "@/docs/constants";
import { SANDBOX_URL } from "@/lib/links";

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. DB Modeling is open source under the Apache 2.0 licence. There is no paid plan and no account to create.",
  },
  {
    q: "Does my schema leave my computer?",
    a: "No. The desktop app and the VS Code extension work locally and send no telemetry. In the online demo, everything stays in your browser. Live sessions are end-to-end encrypted, and you can choose a direct connection with no server in between.",
  },
  {
    q: "Which databases does it support?",
    a: "PostgreSQL, MySQL, SQLite, SQL Server and Oracle, both for importing SQL and for exporting it. You can also connect to a running database in read-only mode to bring its structure in.",
  },
  {
    q: "Do I need to learn DBML first?",
    a: "No. You can import a SQL script or draw tables on the canvas, and DB Modeling writes the DBML for you. If you already use dbdiagram.io, your files open as they are.",
  },
  {
    q: "Which platforms does it run on?",
    a: "Windows, macOS on Apple Silicon and Linux as a desktop app, VS Code as an extension, and in the browser through the web version that comes with the CLI or the Docker image.",
  },
  {
    q: "Does the online demo save my work?",
    a: "No. The demo keeps everything in your browser and nothing on the server, so use Export DBML to keep a copy. It runs on a free plan and can take about 30 seconds to wake up.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-b border-border bg-background">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-border">
          <h2 className="text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.12] font-light text-muted-foreground">
            Common <strong className="font-bold text-foreground">questions</strong>
          </h2>
        </div>
        <div className="lg:col-span-8 divide-y divide-border">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-6 sm:px-8 py-4">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-sm">
                {item.q}
                <span aria-hidden="true" className="font-mono text-muted-foreground group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-prose">{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-6 py-12 sm:py-16 text-center space-y-5">
        <h2 className="text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.12] font-light text-muted-foreground">
          Try it on <strong className="font-bold text-foreground">your own schema</strong>
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <DownloadCTA />
          <Button asChild variant="outline">
            <a href={SANDBOX_URL} target="_blank" rel="noopener noreferrer">
              Try the online demo
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
          <Button asChild variant="ghost">
            <Link to={ROUTE_DOCS}>Read the docs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
