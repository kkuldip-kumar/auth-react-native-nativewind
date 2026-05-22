// components/ErrorBoundary.tsx
import React, { Component, type ErrorInfo, type ReactNode } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log to your error reporting service (Sentry, Bugsnag, etc.)
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <View className="flex-1 items-center justify-center bg-white px-6">
          <View className="w-16 h-16 rounded-full bg-red-100 items-center justify-center mb-4">
            <Text className="text-3xl">⚠️</Text>
          </View>
          <Text className="text-xl font-bold text-gray-800 mb-2 text-center">
            Something went wrong
          </Text>
          <Text className="text-sm text-gray-500 text-center mb-6">
            An unexpected error occurred. Please try again.
          </Text>
          {__DEV__ && this.state.error && (
            <ScrollView className="max-h-40 w-full bg-red-50 rounded-xl p-3 mb-4">
              <Text className="text-xs font-mono text-red-700">
                {this.state.error.toString()}
              </Text>
            </ScrollView>
          )}
          <TouchableOpacity
            onPress={this.handleReset}
            className="bg-brand px-8 py-3 rounded-2xl"
          >
            <Text className="text-white font-semibold text-base">Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}