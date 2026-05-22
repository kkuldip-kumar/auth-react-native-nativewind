// components/ui/Button.tsx
import React from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  type TouchableOpacityProps,
  View,
} from "react-native";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: Variant;
  loading?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  title,
  variant = "primary",
  loading = false,
  icon,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const containerStyle = {
    primary: `bg-brand rounded-2xl h-14 items-center justify-center flex-row gap-2 shadow-sm ${
      isDisabled ? "opacity-60" : "active:opacity-80"
    }`,
    outline: `border-2 border-brand rounded-2xl h-14 items-center justify-center flex-row gap-2 bg-transparent ${
      isDisabled ? "opacity-60" : "active:opacity-80"
    }`,
    ghost: `h-14 items-center justify-center flex-row gap-2 ${
      isDisabled ? "opacity-60" : ""
    }`,
  }[variant];

  const textStyle = {
    primary: "text-white font-bold text-base tracking-wide",
    outline: "text-brand font-bold text-base tracking-wide",
    ghost: "text-brand font-semibold text-base",
  }[variant];

  return (
    <TouchableOpacity
      className={`${containerStyle} ${className ?? ""}`}
      disabled={isDisabled}
      activeOpacity={0.75}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? "#fff" : "#4B3FE4"}
          size="small"
        />
      ) : (
        <>
          {icon && <View>{icon}</View>}
          <Text className={textStyle}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}