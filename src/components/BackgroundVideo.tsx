"use client";

import { useEffect, useRef } from "react";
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
            onStateChange?: (event: { data: number }) => void;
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
}

export default function BackgroundVideo() {
  const { isMuted } = useVideoAudio();
  const playerRef = useRef<YTPlayer | null>(null);

  useEffect(() => {
    const playerId = "youtube-background-player";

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
        },
        events: {
          onReady: (event) => {
            event.target.playVideo();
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
      <style>{`
        #youtube-background-player iframe {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100vw;
          height: 100vh;
          min-width: 177.78vh;
          min-height: 56.25vw;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
      `}</style>
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div id="youtube-background-player" className="absolute inset-0" />
        <div className="absolute inset-0 bg-black/30 dark:bg-black/20" />
      </div>
    </>
  );
}
