import { ZoomableImage } from "./ZoomableImage";

// GIFs curtos gravados na demo pública (dbml-sandbox), com um PNG do último quadro como pôster.
const demoModules = import.meta.glob<string>("/src/docs/captures/demos/*.{gif,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

function demoUrl(nome: string, ext: "gif" | "png"): string | undefined {
  return demoModules[`/src/docs/captures/demos/${nome}.${ext}`];
}

/**
 * GIF de um recurso em uso. Quem pede menos movimento no sistema vê só o último quadro, parado.
 * Uso no MDX: `<Demo nome="editar" alt="..." legenda="..." />`.
 */
export function Demo({ nome, alt, legenda }: { nome: string; alt: string; legenda?: string }) {
  const gif = demoUrl(nome, "gif");
  const poster = demoUrl(nome, "png");
  if (!gif && !poster) return null;
  const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <figure className="docs-demo my-6">
      <ZoomableImage src={reduceMotion ? (poster ?? gif) : (gif ?? poster)} alt={alt} width={960} height={542} />
      {legenda ? <figcaption className="mt-2 text-[13px] text-muted-foreground leading-snug">{legenda}</figcaption> : null}
    </figure>
  );
}
