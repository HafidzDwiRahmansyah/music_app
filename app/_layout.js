import { Stack } from "expo-router";
import { PlayerProvider } from "./player/PlayerProvider";

export default function Layout() {
    return (
        <PlayerProvider>
            <Stack screenOptions={{ headerShown: false }} />
        </PlayerProvider>
    );
}