"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useVideoAudio } from "./VideoAudioContext";

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        options: {
          videoId: string;
          playerVars: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
            onPlaybackQualityChange?: (event: {
              data: string;
              target: YTPlayer;
            }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  mute: () => void;
  unMute: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getPlayerState: () => number;
  setPlaybackQuality: (quality: string) => void;
  getPlaybackQuality: () => string;
  destroy: () => void;
}

const HD_QUALITIES = ["hd720", "hd1080", "highres"];

export default function BackgroundVideo() {
  const { isMuted } = useVideoAudio();
  const playerRef = useRef<YTPlayer | null>(null);
  const [isHdReady, setIsHdReady] = useState(false);

  useEffect(() => {
    const playerId = "youtube-background-player";

    const reveal = () => {
      setIsHdReady(true);
    };

    const initPlayer = () => {
      if (!window.YT || !window.YT.Player) return;
      playerRef.current = new window.YT.Player(playerId, {
        videoId: "Emq0FEg9lt8",
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          controls: 0,
          playlist: "Emq0FEg9lt8",
          playsinline: 1,
          cc_load_policy: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          disablekb: 1,
          fs: 0,
        },
        events: {
          onReady: (event) => {
            // Enforce a minimum of 720p from the very first frame.
            event.target.setPlaybackQuality("hd720");
            event.target.playVideo();
          },
          onStateChange: (event) => {
            // 1 = PLAYING: only reveal the site if the stream is already
            // at 720p or better — never show a low-quality first frame.
            if (
              event.data === 1 &&
              HD_QUALITIES.includes(event.target.getPlaybackQuality())
            ) {
              reveal();
            }
          },
          onPlaybackQualityChange: (event) => {
            if (HD_QUALITIES.includes(event.data)) {
              reveal();
            } else {
              // YouTube downgraded (weak connection): push it back to at
              // least 720p. The loader stays up until HD is confirmed.
              event.target.setPlaybackQuality("hd720");
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScript = document.getElementsByTagName("script")[0];
      firstScript.parentNode?.insertBefore(tag, firstScript);
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      window.onYouTubeIframeAPIReady = undefined;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.mute();
    } else {
      playerRef.current.unMute();
    }
  }, [isMuted]);

  return (
    <>
      {/*
        The YouTube IFrame API *replaces* the target div with an <iframe>
        that keeps the same id (but drops the original class list), so the
        cover styles below must target the id itself, not a child iframe.
        16:9 cover trick: always at least viewport-sized, scaled up so the
        shorter axis still covers (177.78vh = 100vh * 16/9, 56.25vw = 100vw * 9/16).
      */}
      <style>{`
        #youtube-background-player {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100vw;
          height: 100vh;
          min-width: 177.78vh;
          min-height: 56.25vw;
          transform: translate(-50%, -50%) scale(1.2);
          pointer-events: none;
          border: 0;
        }
        @keyframes smartcard-wave {
          0% { transform: scale(0.4); opacity: 0.9; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .smartcard-wave {
          animation: smartcard-wave 1.6s ease-out infinite;
        }
        .smartcard-wave:nth-child(2) { animation-delay: 0.35s; }
        .smartcard-wave:nth-child(3) { animation-delay: 0.7s; }
      `}</style>
      <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div id="youtube-background-player" className="absolute inset-0" />
        {/* Light overlay only — the video must stay clearly visible */}
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Loading screen — covers the site until the video streams in at least 720p */}
      <AnimatePresence>
        {!isHdReady && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          >
            <span className="text-4xl md:text-5xl font-display tracking-tight text-white [font-weight:540]">
              SmartCard
            </span>

            <div className="relative mt-10 flex h-16 w-16 items-center justify-center">
              <span className="smartcard-wave absolute inset-0 rounded-full border-2 border-[#c9b4fa]" />
              <span className="smartcard-wave absolute inset-0 rounded-full border-2 border-[#c9b4fa]" />
              <span className="smartcard-wave absolute inset-0 rounded-full border-2 border-[#c9b4fa]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c9b4fa]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
