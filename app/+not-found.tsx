import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />

      <View className="flex-1 items-center justify-center px-5 bg-background">
        <Text className="text-xl font-bold text-foreground text-center">
          This screen doesn&apos;t exist.
        </Text>

        <Link href="/" className="mt-4 py-4">
          <Text className="text-sm text-primary font-medium">
            Go to home screen!
          </Text>
        </Link>
      </View>
    </>
  );
}