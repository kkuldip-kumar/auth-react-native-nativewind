// app/(auth)/login.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import React, { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { loginApi } from "../../lib/api/auth";
import { useAuthStore } from "../../lib/store/authStore";
import { loginSchema, type LoginFormValues } from "../../schemas/authSchemas";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { setAuth } = useAuthStore();
  const passwordRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched", // validate on blur
  });

  // ── React Query mutation ────────────────────────────────────────────────────
  const loginMutation = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      router.replace("/(tabs)"); // replace with your home route
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ??
        "Login failed. Please check your credentials.";
      Alert.alert("Login Error", msg);
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    console.log("login values", values)
    loginMutation.mutate(values);
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Illustration area */}
        <View className="w-full h-52 bg-slate-50 items-center justify-center relative mb-6">
          <View className="w-24 h-24 rounded-3xl bg-indigo-100 items-center justify-center shadow-sm">
            <Text className="text-5xl">🚪</Text>
          </View>
          <View className="absolute top-6 right-10 w-2.5 h-2.5 rounded-full bg-brand" />
          <Text className="absolute bottom-8 left-8 text-xl">✦</Text>
        </View>

        <View className="px-6">
          {/* Back button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-row items-center mb-6"
          >
            <Text className="text-brand font-semibold text-base">← Back</Text>
          </TouchableOpacity>

          <Text className="text-3xl font-black text-gray-900 mb-8">Login</Text>

          {/* Email */}
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Email"
                placeholder="you@example.com"
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.email?.message}
              />
            )}
          />

          {/* Password */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                ref={passwordRef}
                label="Password"
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                isPassword
                returnKeyType="done"
                onSubmitEditing={handleSubmit(onSubmit)}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.password?.message}
              />
            )}
          />

          {/* Forgot password */}
          <TouchableOpacity className="self-end -mt-2 mb-6">
            <Text className="text-sm text-brand font-medium">Forgot password?</Text>
          </TouchableOpacity>

          <Button
            title={loginMutation.isPending ? "Signing in…" : "Sign In"}
            loading={loginMutation.isPending}
            onPress={handleSubmit(onSubmit)}
            className="mb-4"
          />

          {/* Switch to Sign Up */}
          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500 text-sm">Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
              <Text className="text-brand font-semibold text-sm">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}