import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DownloadCTA } from "@/components/ui/DownloadCTA";
import { ROUTE_DOCS } from "@/docs/constants";
import { SANDBOX_URL } from "@/lib/links";
import { CommandBlock } from "@/components/ui/CommandBlock";

const FAQ = [
  {
    q: "Do I need to learn DBML first?",
    a: "No. Import a SQL script or draw tables on the canvas, and DB Modeling writes the DBML for you. Files from dbdiagram.io open as they are.",
  },
  {
    q: "Does the online demo save my work?",
    a: "No. The demo keeps everything in your browser, so use Export DBML to keep a copy.",
  },
  {
    q: "Is a live session private?",
    a: "Yes. Live sessions are end-to-end encrypted, and you can pick a direct connection with no server in between.",
  },
  {
    q: "Where do I report a problem?",
    a: "Run Report a problem from the command palette, on Desktop, in the browser or in VS Code. It opens the GitHub form with the version and system filled in, and never sends your schema. Usage questions go to GitHub Discussions.",
  },
];

/** Install commands, also reached from the "Install" menu. */
const INSTALL = [
  {
    label: "Desktop app, Linux and macOS",
    command: "curl -fsSL https://github.com/dbmodeling/dbml/releases/latest/download/db-modeling-install.sh | bash",
  },
  {
    label: "Desktop app with Homebrew, Apple Silicon",
    command: "brew install --cask dbmodeling/tap/db-modeling",
  },
  {
    label: "VS Code extension",
    command: "code --install-extension dbmodeling.dbmodeling-vscode",
  },
  {
    label: "Browser version with Docker",
    command: 'docker run -p 3000:3000 -v "$(pwd):/workspace" ghcr.io/dbmodeling/dbml',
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

      <div id="install" className="border-t border-border px-6 py-12 sm:py-16 text-center space-y-5">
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
        <ul className="max-w-2xl mx-auto pt-4 space-y-3 text-left">
          {INSTALL.map((item) => (
            <li key={item.label} className="space-y-1.5">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <CommandBlock command={item.command} copyLabel={`Copy: ${item.label}`} />
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">
          Every installer (.exe, .dmg, .deb, .rpm) is in the menu next to Install. Want to contribute?{" "}
          <a
            href="https://github.com/dbmodeling/dbml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline underline-offset-4 hover:text-signal transition-colors"
          >
            The code is on GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
