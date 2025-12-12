import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { Dimensions } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export const OrientationContext = React.createContext({
  isLandscape: false,
  width: 0,
  height: 0,
});

export default function RootLayout() {
  const [layout, setLayout] = useState({
    isLandscape: Dimensions.get("window").width > Dimensions.get("window").height,
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  });

  useEffect(() => {
    const sub = Dimensions.addEventListener("change", ({ window }) => {
      setLayout({
        isLandscape: window.width > window.height,
        width: window.width,
        height: window.height,
      });
    });
    return () => sub?.remove();
  }, []);

  return (
    <OrientationContext.Provider value={layout}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#0B1120" },
          }}
        />
      </SafeAreaProvider>
    </OrientationContext.Provider>
  );
}
