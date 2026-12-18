import { ChevronDown, Download, Terminal, Code2, ExternalLink } from "lucide-react";
import { useOperatingSystem } from "@/hooks/useOperatingSystem";
import { useLatestRelease } from "@/hooks/useLatestRelease";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const VSCODE_MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=dbmodeling.dbmodeling-vscode";

// Store copy updates through the store and ships without the `dbml` CLI (MSIX carries only the app).
const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9p65qrpt34f2";

export function DownloadCTA() {
  const { currentOS, allOS } = useOperatingSystem();
  const { version } = useLatestRelease();
  const cleanVersion = version.replace(/^v/, "");
  const vsixDownloadUrl = `https://github.com/dbmodeling/dbml/releases/download/${version}/dbmodeling-vscode-${cleanVersion}.vsix`;

  return (
    <div className="inline-flex items-center rounded-full border border-border bg-card hover:border-foreground/30 transition-colors h-9">
      {/* Concise Install Action (Matches pg-regression-radar single-row pill layout) */}
      <a
        href={currentOS.downloadUrl}
        title={currentOS.label}
        className="inline-flex items-center gap-1.5 pl-4 pr-2.5 h-full text-xs font-medium text-foreground hover:bg-secondary/60 rounded-l-full transition-colors"
      >
        <Download className="w-3.5 h-3.5 text-muted-foreground" />
        <span>Install</span>
        <span className="font-mono text-[10px] text-muted-foreground">
          {currentOS.ext}
        </span>
      </a>

      <span className="h-4 w-px bg-border" aria-hidden="true" />

      {/* Dropdown for all 3 targets: Desktop Packages, Web CLI, and VS Code VSIX */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center justify-center pl-2 pr-3 h-full text-muted-foreground hover:text-foreground hover:bg-secondary/60 rounded-r-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Select platform installer or target"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-72 bg-popover border border-border p-1 font-mono text-xs rounded-md"
        >
          <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground tracking-wider px-2.5 py-1.5">
            Native Desktop App (crates/app · GPUI)
          </DropdownMenuLabel>
          {allOS.map((os) => (
            <DropdownMenuItem asChild key={os.id} className="cursor-pointer">
              <a
                href={os.downloadUrl}
                className="flex items-center justify-between px-2.5 py-2 rounded-sm hover:bg-secondary text-foreground transition-colors"
              >
                <div className="flex flex-col">
                  <span className="font-sans font-medium text-xs">{os.id === "windows" ? "Windows installer" : os.name}</span>
                  <span className="text-[10px] text-muted-foreground">{os.distro}</span>
                </div>
                <span className="text-[11px] font-mono text-signal font-medium">
                  {os.ext}
                </span>
              </a>
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem asChild className="cursor-pointer">
            <a
              href={MICROSOFT_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-2.5 py-2 rounded-sm hover:bg-secondary text-foreground transition-colors"
            >
              <div className="flex flex-col">
                <span className="font-sans font-medium text-xs">Microsoft Store</span>
                <span className="text-[10px] text-muted-foreground">
                  Windows · store updates · no dbml CLI
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-signal font-medium">
                <span>Store</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground tracking-wider px-2.5 py-1.5">
            Install via curl (macOS, Linux, Windows)
          </DropdownMenuLabel>
          <DropdownMenuItem asChild className="cursor-pointer">
            <a
              href="#architecture"
              className="flex items-center justify-between px-2.5 py-2 rounded-sm hover:bg-secondary text-foreground transition-colors"
            >
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="font-sans font-medium text-xs">macOS</span>
                  <span className="text-[10px] text-muted-foreground">Apple Silicon · curl one-liner</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-signal font-medium">curl</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground tracking-wider px-2.5 py-1.5">
            Web CLI &amp; VS Code Extension
          </DropdownMenuLabel>
          <DropdownMenuItem asChild className="cursor-pointer">
            <a
              href="#architecture"
              className="flex items-center justify-between px-2.5 py-2 rounded-sm hover:bg-secondary text-foreground transition-colors"
            >
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="font-sans font-medium text-xs">Interactive Web CLI</span>
                  <span className="text-[10px] text-muted-foreground">dbml schema.dbml · docker</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-signal font-medium">HTTP+WS</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="cursor-pointer">
            <a
              href={VSCODE_MARKETPLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-2.5 py-2 rounded-sm hover:bg-secondary text-foreground transition-colors"
            >
              <div className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="font-sans font-medium text-xs">VS Code Marketplace</span>
                  <span className="text-[10px] text-muted-foreground">dbmodeling.dbmodeling-vscode</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-signal font-medium">
                <span>Install</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="cursor-pointer">
            <a
              href={vsixDownloadUrl}
              className="flex items-center justify-between px-2.5 py-2 rounded-sm hover:bg-secondary text-foreground transition-colors"
            >
              <div className="flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="font-sans font-medium text-xs">VS Code Extension (VSIX)</span>
                  <span className="text-[10px] text-muted-foreground">GitHub Release · VS Code 1.106+</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-signal font-medium">.vsix</span>
            </a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
