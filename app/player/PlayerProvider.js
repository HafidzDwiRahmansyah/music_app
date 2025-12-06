import { createContext, useContext, useState, useRef } from "react";
import { Audio } from "expo-av";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const soundRef = useRef(null);

  const [track, setTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupExpanded, setPopupExpanded] = useState(false);

  // ==========================================================
  // LOAD & PLAY TRACK BARU
  // ==========================================================
  async function loadAndPlay(newTrack) {
    try {
      // MATIKAN AUDIO LAMA
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }

      // BUAT SOUND BARU
      const sound = new Audio.Sound();
      soundRef.current = sound;

      // LOAD DAN PLAY SEKALIGUS
      await sound.loadAsync(newTrack.file, { shouldPlay: true });

      // UPDATE STATE
      setTrack(newTrack);
      setIsPlaying(true);
      setPopupVisible(true);

    } catch (err) {
      console.log("loadAndPlay error:", err);
    }
  }

  // ==========================================================
  async function play() {
    if (!soundRef.current) return;
    try {
      await soundRef.current.playAsync();
      setIsPlaying(true);
    } catch (err) {
      console.log("play error:", err);
    }
  }

  async function pause() {
    if (!soundRef.current) return;
    try {
      await soundRef.current.pauseAsync();
      setIsPlaying(false);
    } catch (err) {
      console.log("pause error:", err);
    }
  }

  // ==========================================================
  async function stopAll() {
    if (soundRef.current) {
      try {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      } catch (err) {}
    }

    setIsPlaying(false);
    setPopupVisible(false);
    setPopupExpanded(false);
    setTrack(null);
  }

  return (
    <PlayerContext.Provider
      value={{
        track,
        isPlaying,
        popupVisible,
        popupExpanded,
        setPopupExpanded,
        loadAndPlay,
        play,
        pause,
        stopAll,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => useContext(PlayerContext);