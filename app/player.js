import { useEffect, useMemo, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { usePlayer } from "./player/PlayerProvider";

// UI: cover (atas) -> BPM -> genre -> (popup component selalu ada)
export default function Player() {
  const params = useLocalSearchParams();
  const { loadAndPlay, track, isPlaying, pause, play, popupVisible, popupExpanded, setPopupExpanded, stopAll } =
    usePlayer();

  // ketua: pastikan track aktif sesuai params saat masuk player
  useEffect(() => {
    if (!params?.title) return;

    const nextTrack = {
      id: params.id || "1",
      title: params.title,
      cover: params.cover || "https://i.scdn.co/image/ab67616d0000b273e863deec95bf2c98b66da29a",
      genre: params.genre || "Soundtrack",
      bpm: Number(params.bpm || 128),
      file: require("../assets/song.mp3"), // kirim via require dari list (di Home)
    };

    loadAndPlay(nextTrack);
  }, [params?.id]);

  const bpm = useMemo(() => track?.bpm ?? 128, [track]);
  const genre = useMemo(() => track?.genre ?? "Soundtrack", [track]);

  return (
    <View style={styles.root}>
      {/* ===== MAIN CONTENT ===== */}
      <View style={styles.main}>
        <Image
          source={{ uri: track?.cover }}
          style={styles.cover}
        />

        <Text style={styles.name}>{track?.title ?? "—"}</Text>

        <Text style={styles.bpmLabel}>BPM</Text>
        <Text style={styles.bpmValue}>{bpm}</Text>

        <Text style={styles.genre}>{genre}</Text>

        <View style={styles.controls}>
          {isPlaying ? (
            <TouchableOpacity style={[styles.btn, styles.btnDanger]} onPress={pause}>
              <Text style={styles.btnText}>Pause</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={play}>
              <Text style={styles.btnText}>Play</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ===== NOW PLAYING POPUP (persistent) ===== */}
      {popupVisible && (
        <View style={[styles.popup, popupExpanded ? styles.popupExpanded : null]}>
          <View style={styles.popupRow}>
            <Image source={{ uri: track?.cover }} style={styles.popupThumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.popupTitle} numberOfLines={1}>{track?.title ?? "—"}</Text>
              <Text style={styles.popupSub}>{genre} · {bpm} BPM</Text>
            </View>

            <TouchableOpacity
              style={styles.popupBtn}
              onPress={() => setPopupExpanded((v) => !v)}
            >
              <Text style={styles.popupBtnText}>{popupExpanded ? "↓" : "↑"}</Text>
            </TouchableOpacity>
          </View>

          {popupExpanded && (
            <View style={styles.popupPanel}>
              <Text style={styles.popupPanelText}>Now Playing (expanded)</Text>
              <View style={styles.inline}>
                <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={isPlaying ? pause : play}>
                  <Text style={styles.btnText}>{isPlaying ? "Pause" : "Play"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.btnDanger]} onPress={stopAll}>
                  <Text style={styles.btnText}>Stop & Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#101014" },

  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 64,
    paddingHorizontal: 22,
  },

  cover: {
    width: 170,
    height: 170,
    borderRadius: 22,
    backgroundColor: "#1a1a1f",
    marginBottom: 18,
  },

  name: { color: "#fff", fontSize: 22, fontWeight: "800", letterSpacing: 0.2, textAlign: "center" },

  bpmLabel: { marginTop: 14, color: "#a1a1aa", fontSize: 13, letterSpacing: 1.2 },
  bpmValue: { color: "#fff", fontSize: 34, fontWeight: "900", marginTop: 2 },

  genre: { marginTop: 10, color: "#cfcfe6", fontSize: 16 },

  controls: { flexDirection: "row", gap: 12, marginTop: 22 },

  btn: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 999, minWidth: 110, alignItems: "center" },
  btnPrimary: { backgroundColor: "#1db954" },
  btnDanger: { backgroundColor: "#ef4444" },
  btnText: { color: "#fff", fontWeight: "800" },

  // popup
  popup: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 14,
    borderRadius: 18,
    backgroundColor: "rgba(24,24,30,0.96)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    padding: 12,
  },
  popupExpanded: {
    padding: 14,
  },

  popupRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  popupThumb: { width: 44, height: 44, borderRadius: 14, backgroundColor: "#1a1a1f" },
  popupTitle: { color: "#fff", fontWeight: "800", fontSize: 15 },
  popupSub: { color: "#bdbdd1", fontSize: 12, marginTop: 1 },

  popupBtn: { marginLeft: 10, padding: 8, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.12)" },
  popupBtnText: { color: "#fff", fontWeight: "900" },

  popupPanel: { marginTop: 12, borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.12)", paddingTop: 12 },
  popupPanelText: { color: "#fff", fontWeight: "700", marginBottom: 10 },

  inline: { flexDirection: "row", gap: 10, justifyContent: "flex-end" },
});