import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Product tour slot. To publish a new tour, replace these two files and keep the
 * names (or point `src` at a new file): MP4 (H.264), 1920x1080, ideally under 10 MB.
 * The poster is shown while the video loads and on slow connections.
 */
const TOUR_VIDEO = {
  src: "/screenshots/video.mp4",
  poster: "/screenshots/canvas-escuro.png",
};

export function AppShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  // On mobile the video is a pure looping preview: no native or custom controls.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="showcase" className="border-b border-border bg-background">
      <div className="h-10 px-4 border-b border-border bg-muted/50 flex items-center justify-between gap-2 font-mono text-xs select-none">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-signal-strong" />
          <span className="font-medium text-foreground">See it in action</span>
        </div>

        <button
          type="button"
          onClick={togglePlayback}
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-border bg-card hover:bg-secondary text-xs text-foreground transition-colors"
          aria-label={isPlaying ? "Pause demo video" : "Play demo video"}
        >
          {isPlaying ? (
            <>
              <Pause className="w-3 h-3" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      <div className="bg-[#0c0c0e] p-3 sm:p-6">
        <div className="rounded border border-border overflow-hidden bg-[#121215]">
          <video
            ref={videoRef}
            src={TOUR_VIDEO.src}
            poster={TOUR_VIDEO.poster}
            aria-label="Product tour of the DB Modeling desktop app"
            autoPlay
            loop
            muted
            playsInline
            controls={!isMobile}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
}
