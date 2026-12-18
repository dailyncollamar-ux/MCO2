import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "../constants/colors";
import { MoviesProvider } from "../context/MoviesContext";
import { WatchlistProvider } from "../context/WatchlistContext";

export default function RootLayout() {
  return (
    // Providers wrap the whole app, so every screen can use useContext
    <MoviesProvider>
      <WatchlistProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
        </Stack>
      </WatchlistProvider>
    </MoviesProvider>
  );
}