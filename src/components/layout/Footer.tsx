import { Link } from "react-router-dom";
import { ROUTE_DOCS } from "@/docs/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-xs text-muted-foreground font-mono">
      <div className="max-w-6xl mx-auto border-x border-border px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-foreground font-sans text-xs">
            <span className="font-mono uppercase tracking-[0.18em] font-semibold">
              db-modeling
            </span>
            <span className="text-muted-foreground">&middot;</span>
            <span className="text-muted-foreground">
              github.com/dbmodeling/dbml
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            Desktop app &middot; Browser &middot; VS Code extension. Free, open source and local.
          </div>
          <div className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} db-modeling &middot; Apache-2.0 licensed
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link
            to={ROUTE_DOCS}
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            Docs
          </Link>
          <a
            href="https://github.com/dbmodeling/dbml"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            Repository
          </a>
          <a
            href="https://marketplace.visualstudio.com/items?itemName=dbmodeling.dbmodeling-vscode"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            VS Code Marketplace
          </a>
          <a
            href="https://github.com/dbmodeling/dbml/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            Releases (.deb / .rpm / .dmg / .exe)
          </a>
          <a
            href="https://dbml.dbdiagram.io/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            DBML Spec
          </a>
          <a
            href="https://github.com/dbmodeling/dbml/issues/new?template=relatar-problema.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            Report a problem
          </a>
          <a
            href="https://github.com/dbmodeling/dbml/discussions/categories/q-a"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            Questions (Discussions)
          </a>
          <a
            href="https://github.com/dbmodeling/dbml/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal underline-offset-4 hover:underline transition-colors"
          >
            Apache-2.0 License
          </a>
        </div>
      </div>
    </footer>
  );
}
