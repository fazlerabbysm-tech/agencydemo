"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function HeroVideoPlayer({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    // Try playing with sound first; if browser autoplay policy blocks it, fall back to muted autoplay
    vid.muted = false;
    vid.volume = 1;
    vid
      .play()
      .then(() => {
        setIsMuted(false);
      })
      .catch(() => {
        vid.muted = true;
        setIsMuted(true);
        vid.play().catch(() => {});
      });
  }, []);

  const toggleSound = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    if (!nextMuted) {
      vid.volume = 1;
      vid.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <div
      onClick={toggleSound}
      className="relative h-full w-full cursor-pointer group"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        loop
        playsInline
        preload="auto"
        aria-label={label}
        className="h-full w-full object-cover"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleSound();
        }}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/55 backdrop-blur-xl px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] hover:bg-[#EB0F38] hover:border-[#FF5C7F] transition-all cursor-pointer"
      >
        {isMuted ? (
          <>
            <VolumeX className="h-3.5 w-3.5 text-[#FF8CA4]" />
            <span>Tap for Sound</span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5 text-emerald-300" />
            <span>Sound On</span>
          </>
        )}
      </button>
    </div>
  );
}
