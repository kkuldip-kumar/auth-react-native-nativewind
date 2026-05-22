// components/ui/Input.tsx
import React, { forwardRef, useState } from "react";
import {
  Animated,
  Text,
  TextInput,
  type TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
  leftIcon?: React.ReactNode;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, isPassword, leftIcon, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const borderColor = error
      ? "border-red-400"
      : focused
      ? "border-brand"
      : "border-gray-200";

    const bgColor = error
      ? "bg-red-50"
      : focused
      ? "bg-indigo-50/50"
      : "bg-gray-50";

    return (
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-600 mb-1.5">{label}</Text>
        <View
          className={`flex-row items-center rounded-2xl border ${borderColor} ${bgColor} px-4 h-14`}
        >
          {leftIcon && <View className="mr-3">{leftIcon}</View>}
          <TextInput
            ref={ref}
            className="flex-1 text-base text-gray-800"
            secureTextEntry={isPassword && !showPassword}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            autoCorrect={false}
            {...props}
          />
          {isPassword && (
            <TouchableOpacity
              onPress={() => setShowPassword((v) => !v)}
              className="p-1"
            >
              <Text className="text-gray-400 text-xs font-medium">
                {showPassword ? "HIDE" : "SHOW"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
        {error ? (
          <Text className="text-xs text-red-500 mt-1.5 ml-1">⚠ {error}</Text>
        ) : null}
      </View>
    );
  }
);

Input.displayName = "Input";