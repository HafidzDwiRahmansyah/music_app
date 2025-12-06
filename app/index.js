import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    Pressable,
    Animated,
    BlurView,
} from "react-native";
import { Link } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { BlurView as ExpoBlurView } from "expo-blur";

const songs = [
    {
        id: "1",
        title: "Evangelion",
        genre: "Soundtrack",
        cover: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRjWJ4Qs3s7H7PECMQVprUzG-KwWsqk_qLqGV_SUhV4aDRwdr4px6sj3BV0v9E2t4IJyIt1bJAFnxPLq_qXO9FdlZTldzzN69h1wNfmzqRGe58AaezO-wij",
        file: require("../assets/song.mp3"),
    },
];

export default function Home() {
    const scale = useRef(new Animated.Value(1)).current;

    const animateIn = () => {
        Animated.timing(scale, {
            toValue: 0.97,
            duration: 100,
            useNativeDriver: true,
        }).start();
    };

    const animateOut = () => {
        Animated.timing(scale, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
        }).start();
    };

    // ░░ POPUP STATE
    const [status, setStatus] = useState("connecting"); // connecting → connected → none
    const [dot, setDot] = useState(1);

    useEffect(() => {
        let dotTimer = setInterval(() => {
            setDot((d) => (d === 3 ? 1 : d + 1));
        }, 500);

        // 3 detik merah → hijau
        setTimeout(() => {
            setStatus("connected");

            // hijau 3 detik → hilang
            setTimeout(() => {
                setStatus("none");
            }, 3000);
        }, 3000);

        return () => clearInterval(dotTimer);
    }, []);

    return (
        <View style={styles.container}>
            {/* ░░ HEADER */}
            <Text style={styles.header}>Your Playlist</Text>

            {/* ░░ POPUP */}
            {status !== "none" && (
                <View
                    style={[
                        styles.popup,
                        { backgroundColor: status === "connecting" ? "#ff4b4b" : "#4caf50" },
                    ]}
                >
                    <Text style={styles.popupText}>
                        {status === "connecting" ? "Connecting" : "Connected"}{" "}
                        {"•".repeat(dot)}
                    </Text>
                </View>
            )}

            {/* ░░ LIST AREA (Blur ketika merah connecting) */}
            <View style={{ flex: 1 }}>
                {status === "connecting" && (
                    <ExpoBlurView intensity={40} tint="light" style={styles.blurOverlay} />
                )}

                <FlatList
                    data={songs}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <Animated.View style={{ transform: [{ scale }] }}>
                            <Link
                                href={{
                                    pathname: "/player",
                                    params: { id: item.id, title: item.title },
                                }}
                                asChild
                            >
                                <Pressable
                                    style={styles.card}
                                    onPressIn={animateIn}
                                    onPressOut={animateOut}
                                    disabled={status === "connecting"} // disable klik saat blur
                                >
                                    {/* COVER */}
                                    <Image source={{ uri: item.cover }} style={styles.cover} />

                                    {/* TEXT */}
                                    <View style={{ flex: 1, marginLeft: 14 }}>
                                        <Text style={styles.title}>{item.title}</Text>
                                        <Text style={styles.genre}>{item.genre}</Text>
                                    </View>

                                    {/* PLAY ICON */}
                                    <Text style={styles.playIcon}>▶</Text>
                                </Pressable>
                            </Link>
                        </Animated.View>
                    )}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        paddingTop: 60,
    },

    header: {
        color: "#111",
        fontSize: 32,
        fontWeight: "800",
        marginLeft: 20,
        marginBottom: 25,
    },

    popup: {
        padding: 12,
        borderRadius: 8,
        marginHorizontal: 20,
        marginBottom: 20,
    },

    popupText: {
        color: "white",
        fontSize: 18,
        fontWeight: "700",
        textAlign: "center",
    },

    blurOverlay: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 10,
        borderRadius: 0,
    },

    card: {
        flexDirection: "row",
        backgroundColor: "#f2f2f2",
        marginHorizontal: 20,
        marginBottom: 18,
        padding: 14,
        alignItems: "center",
        borderRadius: 12,

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 3,
    },

    cover: {
        width: 60,
        height: 60,
        borderRadius: 60, // bentuk profile/lonjong
    },

    title: {
        fontSize: 18,
        color: "#111",
        fontWeight: "700",
    },

    genre: {
        fontSize: 14,
        color: "#666",
        marginTop: 3,
    },

    playIcon: {
        color: "#111",
        fontSize: 26,
        fontWeight: "900",
    },
});