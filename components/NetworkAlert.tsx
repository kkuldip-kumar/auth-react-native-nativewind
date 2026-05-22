// components/NetworkAlert.tsx
import React, { useEffect, useRef } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { cn } from "../lib/utils/cn";

export function NetworkAlert() {
  const { isConnected, showBanner, dismissBanner } = useNetworkStatus();
  const translateY = useRef(new Animated.Value(-80)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showBanner) {
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          tension: 80,
          friction: 10,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -80,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [showBanner]);

  const isOnline = isConnected === true;
  const bgColor = isOnline ? "bg-green-500" : "bg-red-500";
  const message = isOnline
    ? "✓  Back online"
    : "✕  No internet connection";

  if (!showBanner) return null;

  return (
    <Animated.View
      style={{ transform: [{ translateY }], opacity }}
      className={cn(`absolute top-0 left-0 right-0 z-50 ${bgColor} px-4 py-3 flex-row items-center justify-between`)}
    >
      <Text className="text-white font-semibold text-sm">{message}</Text>
      {!isOnline && (
        <TouchableOpacity onPress={dismissBanner}>
          <Text className="text-white/80 text-xs">Dismiss</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}