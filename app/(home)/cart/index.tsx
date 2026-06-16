import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Button, Empty } from '../../../components/ui';
import { useCartStore } from '@/lib/store/cartStore';

export default function CartPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const getSubtotal = useCartStore((s) => s.getSubtotal);

  const subtotal = getSubtotal();
  const tax = subtotal * 0.18;
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-gray-50">
        <View style={{ backgroundColor: '#2563EB', paddingTop: 50, paddingBottom: 16, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>Shopping Cart</Text>
        </View>
        <Empty title="Your cart is empty" description="Add some products to get started!" />
        <View style={{ padding: 16 }}>
          <Button size="lg" onPress={() => router.back()}>Continue Shopping</Button>
        </View>
      </View>
    );
  }

  return (
<View className="flex-1 bg-gray-50">
  {items.length === 0 ? (
    <>
      <View className="flex-row items-center bg-blue-600 px-4 pb-4 pt-12">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-3"
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#fff"
          />
        </TouchableOpacity>

        <Text className="text-2xl font-extrabold text-white">
          Shopping Cart
        </Text>
      </View>

      <Empty
        title="Your cart is empty"
        description="Add some products to get started!"
      />

      <View className="p-4">
        <Button
          size="lg"
          onPress={() => router.back()}
        >
          Continue Shopping
        </Button>
      </View>
    </>
  ) : (
    <>
      {/* Header */}
      <View className="flex-row items-center justify-between bg-blue-600 px-4 pb-4 pt-12">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            className="mr-3"
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>

          <Text className="text-2xl font-extrabold text-white">
            Shopping Cart
          </Text>
        </View>

        <View className="rounded-full bg-white/25 px-3 py-1">
          <Text className="text-xs font-bold text-white">
            {items.length} items
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Cart Items */}
        <View className="p-4">
          {items.map((item) => (
            <View
              key={item.productId}
              className="mb-3 flex-row rounded-xl bg-white p-3"
              style={{ elevation: 1 }}
            >
              <Image
                source={{ uri: item.product.image }}
                className="h-[90px] w-[90px] rounded-lg"
                resizeMode="cover"
              />

              <View className="ml-3 flex-1">
                <Text
                  numberOfLines={2}
                  className="mb-1 text-sm font-semibold text-gray-900"
                >
                  {item.product.name}
                </Text>

                <View className="mb-2 flex-row items-end">
                  <Text className="text-lg font-bold text-blue-600">
                    ₹{item.product.price}
                  </Text>

                  {item.product.originalPrice && (
                    <Text className="ml-2 text-xs text-gray-400 line-through">
                      ₹{item.product.originalPrice}
                    </Text>
                  )}
                </View>

                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center rounded-lg bg-gray-100">
                    <TouchableOpacity
                      className="p-2"
                      onPress={() =>
                        updateQuantity(
                          item.productId,
                          Math.max(1, item.quantity - 1)
                        )
                      }
                    >
                      <MaterialCommunityIcons
                        name="minus"
                        size={16}
                        color="#6B7280"
                      />
                    </TouchableOpacity>

                    <Text className="px-3 text-base font-bold">
                      {item.quantity}
                    </Text>

                    <TouchableOpacity
                      className="p-2"
                      onPress={() =>
                        updateQuantity(
                          item.productId,
                          item.quantity + 1
                        )
                      }
                    >
                      <MaterialCommunityIcons
                        name="plus"
                        size={16}
                        color="#2563EB"
                      />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert(
                        'Remove?',
                        'Remove this item?',
                        [
                          { text: 'Cancel' },
                          {
                            text: 'Remove',
                            style: 'destructive',
                            onPress: () =>
                              removeItem(item.productId),
                          },
                        ]
                      )
                    }
                  >
                    <MaterialCommunityIcons
                      name="trash-can-outline"
                      size={22}
                      color="#EF4444"
                    />
                  </TouchableOpacity>
                </View>

                <Text className="mt-2 text-xs text-gray-500">
                  Subtotal: ₹
                  {item.product.price *
                    item.quantity}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Summary */}
        <View
          className="mx-4 mb-4 rounded-xl bg-white p-4"
          style={{ elevation: 1 }}
        >
          <Text className="mb-3 text-lg font-bold text-gray-900">
            Order Summary
          </Text>

          {[
            {
              label: 'Subtotal',
              val: `₹${subtotal.toFixed(2)}`,
            },
            {
              label: 'Tax (18% GST)',
              val: `₹${tax.toFixed(2)}`,
            },
            {
              label: `Shipping${
                shipping === 0
                  ? ' (Free!)'
                  : ''
              }`,
              val: `₹${shipping.toFixed(2)}`,
            },
          ].map((row) => (
            <View
              key={row.label}
              className="mb-2 flex-row justify-between"
            >
              <Text className="text-sm text-gray-500">
                {row.label}
              </Text>

              <Text className="text-sm font-semibold text-gray-700">
                {row.val}
              </Text>
            </View>
          ))}

          <View className="mt-2 flex-row justify-between border-t border-gray-100 pt-3">
            <Text className="text-lg font-bold text-gray-900">
              Total
            </Text>

            <Text className="text-2xl font-extrabold text-blue-600">
              ₹{total.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Shipping Banner */}
        {subtotal < 500 && (
          <View className="mx-4 mb-4 flex-row items-center rounded-xl bg-yellow-100 p-3">
            <MaterialCommunityIcons
              name="information"
              size={20}
              color="#92400E"
            />

            <Text className="ml-2 flex-1 text-sm text-yellow-800">
              Add ₹
              {(500 - subtotal).toFixed(0)}
              {' '}more for FREE shipping!
            </Text>
          </View>
        )}

        <View className="h-24" />
      </ScrollView>

      {/* Footer */}
      <View className="border-t border-gray-200 bg-white p-4">
        <View className="mb-3">
          <Button
            size="lg"
            onPress={() =>
              router.push(
                '/(home)/checkout/address'
              )
            }
          >
            Proceed to Checkout →
          </Button>
        </View>

        <Button
          size="lg"
          variant="secondary"
          onPress={() => router.back()}
        >
          Continue Shopping
        </Button>
      </View>
    </>
  )}
</View>
  );
}
