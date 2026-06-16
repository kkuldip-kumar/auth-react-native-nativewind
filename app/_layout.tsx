// app/_layout.tsx
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { NetworkAlert } from "../components/NetworkAlert";
import { queryClient } from "../lib/query/queryClient";
import "../global.css"; // NativeWind global styles
import { Platform, View } from "react-native";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <View
            style={{
              flex: 1,
              alignSelf: "center",
              width: Platform.OS === "web" ? 390 : "100%",
              maxWidth: 390,
            }}
          >
            {/* Global network banner — always visible */}
            <NetworkAlert />

            <Stack
              screenOptions={{
                headerShown: false,
                animation: "slide_from_right",
                contentStyle: { backgroundColor: "#ffffff" },
              }}
            >
              <Stack.Screen name="index" />
              <Stack.Screen name="(auth)/login" />
              <Stack.Screen name="(auth)/signup" />
            </Stack>
          </View>
        </ErrorBoundary>
        <StatusBar style="auto" />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}