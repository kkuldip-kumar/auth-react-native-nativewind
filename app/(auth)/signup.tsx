// app/(auth)/signup.tsx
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
import { signupApi } from "../../lib/api/auth";
import { useAuthStore } from "../../lib/store/authStore";
import { signupSchema, type SignupFormValues } from "../../schemas/authSchemas";

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { setAuth } = useAuthStore();
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const signupMutation = useMutation({
    mutationFn: ({ name, email, password }: Omit<SignupFormValues, "confirmPassword">) =>
      signupApi({ name, email, password }),
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      router.replace("/(tabs)");
    },
    onError: (error: any) => {
      const msg = error?.response?.data?.message ?? "Sign up failed. Please try again.";
      Alert.alert("Sign Up Error", msg);
    },
  });

  const onSubmit = ({ name, email, password }: SignupFormValues) => {
    signupMutation.mutate({ name, email, password });
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: insets.bottom + 32,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Illustration */}
        <View className="w-full h-44 bg-indigo-50 items-center justify-center mb-6 relative">
          <View className="w-20 h-20 rounded-3xl bg-brand/10 items-center justify-center">
            <Text className="text-5xl">👤</Text>
          </View>
          <View className="absolute top-4 left-10 w-2 h-2 rounded-full bg-brand" />
          <View className="absolute bottom-6 right-12 w-2 h-2 border-2 border-brand rounded-full" />
        </View>

        <View className="px-6">
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-row items-center mb-6"
          >
            <Text className="text-brand font-semibold text-base">← Back</Text>
          </TouchableOpacity>

          <Text className="text-3xl font-black text-gray-900 mb-8">Create Account</Text>

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Full Name"
                placeholder="John Doe"
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.name?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                ref={emailRef}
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

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                ref={passwordRef}
                label="Password"
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                isPassword
                returnKeyType="next"
                onSubmitEditing={() => confirmRef.current?.focus()}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                ref={confirmRef}
                label="Confirm Password"
                placeholder="Repeat your password"
                isPassword
                returnKeyType="done"
                onSubmitEditing={handleSubmit(onSubmit)}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.confirmPassword?.message}
              />
            )}
          />

          <Button
            title={signupMutation.isPending ? "Creating account…" : "Sign Up"}
            loading={signupMutation.isPending}
            onPress={handleSubmit(onSubmit)}
            className="mt-2 mb-4"
          />

          <View className="flex-row justify-center mt-2">
            <Text className="text-gray-500 text-sm">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
              <Text className="text-brand font-semibold text-sm">Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}