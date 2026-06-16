import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="cart/index" />
      <Stack.Screen name="listing/[id]" />
      <Stack.Screen name="checkout/address" />
      <Stack.Screen name="checkout/payment" />
      <Stack.Screen name="checkout/success" />
      <Stack.Screen name="orders/index" />
      <Stack.Screen name="orders/[id]" />
    </Stack>
  );
}
