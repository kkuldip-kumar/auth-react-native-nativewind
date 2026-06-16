import {
  View,
  Text,
} from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-background px-4 pt-10">
      <Text className="text-2xl font-bold text-foreground">
        Profile
      </Text>
    </View>
  );
}