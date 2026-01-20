// app/_layout.tsx
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: true,
          contentStyle: {
            flex: 1,
            backgroundColor: "#0F0F0F",
          },
        }}
      />

      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
