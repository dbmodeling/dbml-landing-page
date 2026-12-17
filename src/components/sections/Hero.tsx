import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DownloadCTA } from "@/components/ui/DownloadCTA";
import { AsciiMatrixCanvas } from "@/components/ui/AsciiMatrixCanvas";
import { ROUTE_DOCS } from "@/docs/constants";
import { SANDBOX_URL } from "@/lib/links";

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
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-signal font-semibold">
            db-modeling
          </p>
          <h1 className="text-4xl sm:text-6xl tracking-[-0.03em] leading-[1.06] font-light text-muted-foreground">
            Design your database{" "}
            <strong className="font-extrabold text-foreground">visually</strong>
          </h1>

          <p className="text-base sm:text-[17px] text-muted-foreground leading-relaxed">
            Turn SQL into a clear diagram, edit it by drawing or typing, and
            export it back to SQL, images or docs.{" "}
            <strong className="font-semibold text-foreground">
              Free, open source and local
            </strong>
            : no account, no telemetry, and your schema stays on your computer.
          </p>

          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground">
            <li>Windows · macOS · Linux</li>
            <li>Browser</li>
            <li>VS Code</li>
            <li>PostgreSQL · MySQL · SQLite · SQL Server · Oracle</li>
          </ul>

          <div
            id="downloads"
            className="pt-2 flex flex-wrap items-center gap-2.5"
          >
            <DownloadCTA />

            <Button asChild variant="outline" size="default">
              <a
                href={SANDBOX_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Try it in your browser
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>

            <Button asChild variant="ghost" size="default">
              <Link to={ROUTE_DOCS}>Read the docs</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            The online demo needs no install and saves nothing on the server. It
            runs on a free plan, so the first load can take about 30 seconds.
          </p>
        </div>
      </div>
    </section>
  );
}
