import { useEffect } from "react";
import { X } from "lucide-react";

export interface LightboxImage {
  src: string;
  title: string;
}

interface CaptureLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

/** Full-screen preview for a product capture. Closes on backdrop click or Escape. */
export function CaptureLightbox({ image, onClose }: CaptureLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-6xl w-full rounded-md border border-border bg-card overflow-hidden"
      >
        <div className="h-10 px-4 border-b border-border bg-muted/50 flex items-center justify-between font-mono text-xs">
          <span className="font-medium text-foreground">{image.title}</span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <img src={image.src} alt={image.title} className="w-full h-auto block" />
      </div>
    </div>
  );
}
