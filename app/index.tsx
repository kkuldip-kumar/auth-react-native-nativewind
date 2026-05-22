// app/index.tsx  — "Hello" welcome screen
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../components/ui/Button";

const { width } = Dimensions.get("window");

const SOCIAL_BUTTONS: { label: string; bg: string; fg: string; icon: string }[] = [
  { label: "F", bg: "#1877F2", fg: "#fff", icon: "f" },
  { label: "G", bg: "#EA4335", fg: "#fff", icon: "g" },
  { label: "in", bg: "#0A66C2", fg: "#fff", icon: "in" },
];

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 24 }}
      className="flex-1 bg-white"
      showsVerticalScrollIndicator={false}
    >
      {/* Decorative background blobs */}
      <View className="absolute inset-0 overflow-hidden">
        <View className="absolute -top-20 -right-16 w-56 h-56 rounded-full bg-indigo-100 opacity-60" />
        <View className="absolute top-1/2 -left-20 w-48 h-48 rounded-full bg-purple-100 opacity-40" />
      </View>

      <View className="px-8 items-center">
        {/* Illustration placeholder — replace with your SVG or Lottie */}
        <View
          className="w-full h-64 rounded-3xl bg-indigo-50 items-center justify-center mt-8 mb-8"
          style={{ maxWidth: width - 64 }}
        >
          <Text className="text-7xl">📱</Text>
          <View className="absolute top-4 right-6 w-3 h-3 rounded-full bg-brand" />
          <View className="absolute bottom-8 left-8 w-2 h-2 rounded-full border-2 border-brand" />
        </View>

        {/* Heading */}
        <Text className="text-4xl font-black text-gray-900 tracking-tight mb-3">
          Hello
        </Text>
        <Text className="text-base text-gray-400 text-center mb-10 leading-relaxed">
          Welcome to Little Drop, where{"\n"}you manage your daily tasks
        </Text>

        {/* CTA buttons */}
        <Button
          title="Login"
          onPress={() => router.push("/(auth)/login")}
          className="w-full mb-3"
        />
        <Button
          title="Sign Up"
          variant="outline"
          onPress={() => router.push("/(auth)/signup")}
          className="w-full mb-10"
        />

        {/* Social divider */}
        <View className="flex-row items-center w-full mb-6">
          <View className="flex-1 h-px bg-gray-200" />
          <Text className="text-xs text-gray-400 mx-4">Sign up using</Text>
          <View className="flex-1 h-px bg-gray-200" />
        </View>

        {/* Social icons */}
        <View className="flex-row gap-4">
          {SOCIAL_BUTTONS.map((s) => (
            <View
              key={s.label}
              className="w-12 h-12 rounded-full items-center justify-center shadow-sm"
              style={{ backgroundColor: s.bg }}
            >
              <Text
                className="text-base font-bold"
                style={{ color: s.fg }}
              >
                {s.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}