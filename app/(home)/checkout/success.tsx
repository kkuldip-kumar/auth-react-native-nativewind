import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../../../components/ui';
import { useOrderStore } from '@/lib/store/orderStore';

export default function SuccessPage() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const router = useRouter();
  const order = useOrderStore((s) => (orderId ? s.getOrderById(orderId) : s.currentOrder));
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12 }).start();
  }, []);

  if (!order) return null;

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Success Icon */}
        <View className="items-center px-8 pb-6 pt-16">
          <Animated.View
            style={{ transform: [{ scale }] }}
            className="mb-5 h-24 w-24 items-center justify-center rounded-full bg-emerald-100"
          >
            <MaterialCommunityIcons
              name="check-circle"
              size={70}
              color="#059669"
            />
          </Animated.View>

          <Text className="mb-2 text-3xl font-extrabold text-gray-900">
            Order Placed! 🎉
          </Text>

          <Text className="text-center text-base text-gray-500">
            Your order has been confirmed and will be delivered soon.
          </Text>
        </View>

        {/* Order ID card */}
        <View
          className="mx-4 mb-4 rounded-2xl bg-white p-4"
          style={{ elevation: 2 }}
        >
          <Text className="mb-1 text-sm text-gray-500">
            Order Number
          </Text>

          <Text className="mb-3 text-xl font-extrabold text-blue-700">
            {order.id}
          </Text>

          <View className="flex-row justify-between">
            <View>
              <Text className="text-xs text-gray-500">
                Ordered
              </Text>

              <Text className="text-sm font-semibold text-gray-700">
                {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </Text>
            </View>
            {order.estimatedDelivery && (
              <View className="items-end">
                <Text className="text-xs text-gray-500">
                  Estimated Delivery
                </Text>

                <Text className="text-sm font-semibold text-emerald-600">
                  {new Date(order.estimatedDelivery).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Items */}
        <View
          className="mx-4 mb-4 rounded-2xl bg-white p-4"
          style={{ elevation: 2 }}
        >        <Text className="mb-3 text-base font-bold text-gray-900">
            Items Ordered
          </Text>
          {order.items.slice(0, 3).map((item) => (
            <View
              key={item.productId}
              className="mb-3 flex-row items-center"
            >
              <Image
                source={{ uri: item.product.image }}
                className="h-14 w-14 rounded-lg"
                resizeMode="cover"
              />

              <View className="ml-3 flex-1">
                <Text
                  numberOfLines={1}
                  className="text-sm font-semibold text-gray-900"
                >
                  {item.product.name}
                </Text>

                <Text className="text-xs text-gray-500">
                  Qty: {item.quantity}
                </Text>
              </View>

              <Text className="font-bold text-blue-600">
                ₹{item.price * item.quantity}
              </Text>
            </View>
          ))}
          {order.items.length > 3 && (
            <Text className="text-center text-sm text-gray-500">
              +{order.items.length - 3} more items
            </Text>
          )}

          <View className="mt-3 flex-row justify-between border-t border-gray-100 pt-3">
            <Text className="font-bold text-gray-900">
              Total Paid
            </Text>

            <Text className="text-xl font-extrabold text-blue-600">
              ₹{order.total.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Delivery Address */}
        <View
          className="mx-4 mb-4 rounded-2xl bg-white p-4"
          style={{ elevation: 2 }}>
          <View className="mb-3 flex-row items-center">
            <MaterialCommunityIcons
              name="map-marker"
              size={20}
              color="#2563EB"
            />

            <Text className="ml-2 text-base font-bold text-gray-900">
              Delivering to
            </Text>
          </View>
          <Text className="font-semibold text-gray-700">
            {order.shippingAddress.name}
          </Text>

          <Text className="mt-1 text-sm text-gray-500">
            {order.shippingAddress.street}
          </Text>

          <Text className="text-sm text-gray-500">
            {order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.zip}
          </Text>

          <Text className="mt-1 text-sm text-gray-500">
            📞 {order.shippingAddress.phone}
          </Text>
        </View>

        {/* What next */}
        <View className="mx-4 mb-8 rounded-2xl bg-blue-50 p-4">
          <Text className="mb-3 text-base font-bold text-blue-700">
            What's Next?
          </Text>
          {['You will receive a confirmation email shortly.', 'Track your order in real-time under My Orders.', 'Estimated delivery in 3–5 business days.'].map((t, i) => (
            <View
              key={i}
              className="mb-2 flex-row"
            >
              <View className="mt-0.5 h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                <Text className="text-[11px] font-bold text-white">
                  {i + 1}
                </Text>
              </View>

              <Text className="ml-2 flex-1 text-sm text-blue-800">
                {t}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Actions */}
      <View className="border-t border-gray-200 bg-white p-4">
        <Button size="lg" onPress={() => router.push({ pathname: '/(home)/orders/[id]', params: { id: order.id } })}>
          Track My Order  →
        </Button>
        <Button size="lg" variant="secondary" onPress={() => router.replace('/(home)')}>
          Continue Shopping
        </Button>
      </View>
    </View>
  );
}
