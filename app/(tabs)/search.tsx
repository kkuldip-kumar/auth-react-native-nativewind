import {
  View,
  Text
} from "react-native";


const CATEGORIES = ["All", "Movies", "Events", "Sports", "Comedy"];

export default function SearchScreen() {
  return (
    <View className="flex-1 bg-background px-4 pt-10">
      <Text className="text-2xl font-bold text-foreground">
        Search
      </Text>
    </View>
  );
}