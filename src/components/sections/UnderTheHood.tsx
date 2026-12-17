/** Divider before the technical sections, for developers and contributors. */
export function UnderTheHood() {
  return (
    <section id="under-the-hood" className="border-b border-border bg-muted/30 px-6 py-10 sm:py-12 text-center">
      <p className="font-mono text-xs tracking-[0.18em] uppercase text-signal font-semibold">Under the hood</p>
      <h2 className="mt-3 text-2xl sm:text-3xl tracking-[-0.03em] leading-[1.15] font-light text-muted-foreground max-w-2xl mx-auto">
        For developers and{" "}
        <strong className="font-bold text-foreground">contributors</strong>
      </h2>
      <p className="mt-3 text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
        How DB Modeling keeps your files clean, the commands behind each feature,
        and the open-source Rust core that powers the desktop app, the browser
        version and VS Code.
      </p>
    </section>
  );
}
