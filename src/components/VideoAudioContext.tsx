"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface VideoAudioContextType {
  isMuted: boolean;
  toggleMute: () => void;
  setMuted: (muted: boolean) => void;
}

const VideoAudioContext = createContext<VideoAudioContextType | undefined>(
  undefined
);

export function VideoAudioProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => setIsMuted((prev) => !prev);
  const setMuted = (muted: boolean) => setIsMuted(muted);

  return (
    <VideoAudioContext.Provider value={{ isMuted, toggleMute, setMuted }}>
      {children}
    </VideoAudioContext.Provider>
  );
}

export function useVideoAudio() {
  const context = useContext(VideoAudioContext);
  if (context === undefined) {
    throw new Error(
      "useVideoAudio must be used within a VideoAudioProvider"
    );
  }
  return context;
}
