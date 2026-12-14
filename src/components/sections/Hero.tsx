import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DownloadCTA } from "@/components/ui/DownloadCTA";
import { AsciiMatrixCanvas } from "@/components/ui/AsciiMatrixCanvas";
import { ROUTE_DOCS } from "@/docs/constants";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative border-b border-border bg-background overflow-hidden"
    >
      {/* Animated Full-Bleed ASCII Character Matrix */}
      <AsciiMatrixCanvas />

      {/* Main Architectural Hero Content */}
      <div className="relative z-10 px-6 sm:px-10 pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="max-w-xl py-2 space-y-5">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-foreground leading-[1.06]">
            db-modeling
          </h1>

          <p className="text-base sm:text-[17px] text-muted-foreground leading-relaxed">
            Visual relational database modeling powered by strict{" "}
            <strong className="font-semibold text-foreground">DBML</strong> &mdash;
            delivering a 1:1 workbench across a{" "}
            <strong className="font-semibold text-foreground">
              Native Desktop App (GPUI)
            </strong>
            ,{" "}
            <strong className="font-semibold text-foreground">
              Interactive Web CLI
            </strong>
            , and{" "}
            <strong className="font-semibold text-foreground">
              VS Code Extension
            </strong>{" "}
            from one shared Rust core. Generate SQL up/down migrations from live
            database drift, collaborate in E2EE Live Rooms (Relay or serverless
            P2P), connect local ACP AI agents, and export to SQL, SVG, PNG, and
            Mermaid.
          </p>

          <div
            id="downloads"
            className="pt-2 flex flex-wrap items-center gap-2.5"
          >
            <DownloadCTA />

            <Button asChild variant="outline" size="default">
              <a
                href="https://dbml-sandbox.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Try the sandbox
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>

            <Button asChild variant="ghost" size="default">
              <Link to={ROUTE_DOCS}>Read the docs</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            The sandbox runs on a free tier and sleeps when idle. The first load
            can take up to ~30s to wake up.
          </p>
        </div>
      </div>
    </section>
  );
}
