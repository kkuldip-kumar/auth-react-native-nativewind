import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../../../components/ui';
import { useCartStore } from '@/lib/store/cartStore';
import { Product } from '../../../lib/types';

const PRODUCTS: Record<string, Product> = {
  '1': { id: '1', name: 'Wireless Earbuds Pro', description: 'Experience crystal-clear audio with our flagship earbuds. Features active noise cancellation, 8-hour battery, IPX5 waterproof rating, and touch controls.', price: 2999, originalPrice: 4999, rating: 4.5, reviews: 128, image: 'https://picsum.photos/seed/earbuds/600/600', images: ['https://picsum.photos/seed/earbuds/600/600', 'https://picsum.photos/seed/earbuds2/600/600'], category: 'Electronics', stock: 25, badge: 'sale' },
  '2': { id: '2', name: 'Premium Headphones', description: 'Studio-quality over-ear headphones with 40mm drivers, 30-hour battery, foldable design, and memory foam ear cushions for all-day comfort.', price: 5999, originalPrice: 8999, rating: 4.8, reviews: 256, image: 'https://picsum.photos/seed/headphones/600/600', images: ['https://picsum.photos/seed/headphones/600/600', 'https://picsum.photos/seed/headphones2/600/600'], category: 'Electronics', stock: 15, badge: 'trending' },
  '3': { id: '3', name: 'USB-C Cable Pack', description: 'Pack of 3 premium braided USB-C cables. Supports 100W fast charging, data transfer up to 480Mbps, and 10,000+ bend tests.', price: 399, rating: 4.2, reviews: 89, image: 'https://picsum.photos/seed/cable/600/600', images: ['https://picsum.photos/seed/cable/600/600'], category: 'Accessories', stock: 50, badge: 'new' },
  '4': { id: '4', name: 'Phone Stand Holder', description: 'Multi-angle adjustable phone stand compatible with all smartphones 4–13 inches. Anti-slip base, 360° rotation.', price: 599, originalPrice: 899, rating: 4.3, reviews: 142, image: 'https://picsum.photos/seed/stand/600/600', images: ['https://picsum.photos/seed/stand/600/600'], category: 'Accessories', stock: 30 },
  '5': { id: '5', name: 'Bluetooth Speaker', description: 'Portable 20W speaker with 360° surround sound, IPX7 waterproof, 12-hour battery, and built-in microphone.', price: 1499, originalPrice: 2499, rating: 4.6, reviews: 310, image: 'https://picsum.photos/seed/speaker/600/600', images: ['https://picsum.photos/seed/speaker/600/600'], category: 'Electronics', stock: 20, badge: 'sale' },
  '6': { id: '6', name: 'Laptop Sleeve 15"', description: 'Premium water-resistant neoprene sleeve with dual-zip, accessory pocket, and soft inner lining for laptops up to 15.6 inches.', price: 799, rating: 4.4, reviews: 95, image: 'https://picsum.photos/seed/sleeve/600/600', images: ['https://picsum.photos/seed/sleeve/600/600'], category: 'Accessories', stock: 40 },
};

const REVIEWS = [
  { id: 1, author: 'Rajesh K.', rating: 5, date: '2 days ago', comment: 'Excellent product! Quality is amazing, delivery was super fast.' },
  { id: 2, author: 'Priya S.', rating: 4, date: '1 week ago', comment: 'Really good. Minor packaging issue but the product itself is great.' },
  { id: 3, author: 'Amit P.', rating: 5, date: '2 weeks ago', comment: 'Exactly as described. Totally worth the price. Highly recommend!' },
];

export default function ProductDetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const product = PRODUCTS[id ?? '1'];

  if (!product) return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Product not found</Text>
    </View>
  );

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <View className="flex-1 bg-gray-50">
      {/* Navbar */}
      <View className="flex-row items-center border-b border-gray-100 bg-white px-4 pb-3 pt-12">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mr-3"
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>

        <Text
          numberOfLines={1}
          className="flex-1 text-lg font-bold text-gray-900"
        >
          {product.name}
        </Text>

        <TouchableOpacity>
          <MaterialCommunityIcons
            name="heart-outline"
            size={24}
            color="#EF4444"
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main Image */}
        <View className="relative h-[300px] bg-gray-100">
          <Image
            source={{ uri: product.images[imgIdx] }}
            className="h-full w-full"
            resizeMode="cover"
          />

          {discount > 0 && (
            <View className="absolute left-3 top-3 rounded-lg bg-red-500 px-3 py-1">
              <Text className="font-bold text-white">
                {discount}% OFF
              </Text>
            </View>
          )}
        </View>

        {/* Thumbnail row */}
        {product.images.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-4 py-3"
          >
            {product.images.map((img, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setImgIdx(i)}
                className={`mr-2 h-[60px] w-[60px] overflow-hidden rounded-lg border-2 ${imgIdx === i
                    ? 'border-blue-600'
                    : 'border-gray-200'
                  }`}
              >
                <Image
                  source={{ uri: img }}
                  className="h-full w-full"
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Info */}
        <View className="mt-2 bg-white p-4">
          <Text className="mb-2 text-2xl font-bold text-gray-900">
            {product.name}
          </Text>

          {/* Rating row */}
          <View className="mb-3 flex-row items-center">
            <View className="flex-row items-center rounded-md bg-emerald-100 px-2 py-1">
              <MaterialCommunityIcons
                name="star"
                size={14}
                color="#059669"
              />

              <Text className="ml-1 text-[13px] font-bold text-emerald-800">
                {product.rating}
              </Text>
            </View>

            <Text className="ml-2 text-sm text-gray-500">
              {product.reviews} reviews
            </Text>
          </View>

          {/* Price */}
          <View className="mb-3 flex-row items-end">
            <Text className="text-3xl font-extrabold text-gray-900">
              ₹{product.price}
            </Text>

            {product.originalPrice && (
              <Text className="ml-3 text-base text-gray-400 line-through">
                ₹{product.originalPrice}
              </Text>
            )}

            {discount > 0 && (
              <View className="ml-3 rounded-md bg-red-100 px-2 py-1">
                <Text className="text-xs font-bold text-red-600">
                  Save ₹{product.originalPrice! - product.price}
                </Text>
              </View>
            )}
          </View>

          {/* Stock */}
          <Text
            className={`mb-3 text-sm font-semibold ${product.stock > 0
                ? 'text-emerald-600'
                : 'text-red-600'
              }`}
          >
            {product.stock > 0
              ? `✓ ${product.stock} in stock`
              : '✗ Out of stock'}
          </Text>

          {/* Description */}
          <Text className="text-sm leading-6 text-gray-600">
            {product.description}
          </Text>
        </View>

        {/* Reviews */}
        <View className="mt-2 bg-white p-4">
          <Text className="mb-3 text-lg font-bold text-gray-900">
            Customer Reviews
          </Text>
          {REVIEWS.map((r) => (
            <View
              key={r.id}
              className="mb-3 border-t border-gray-100 pt-3"
            >
              <View className="mb-1 flex-row items-center justify-between">
                <Text className="font-semibold text-gray-900">
                  {r.author}
                </Text>

                <View className="flex-row items-center">
                  <MaterialCommunityIcons
                    name="star"
                    size={13}
                    color="#F59E0B"
                  />

                  <Text className="ml-1 font-semibold text-gray-700">
                    {r.rating}
                  </Text>
                </View>
              </View>

              <Text className="mb-1 text-xs text-gray-400">
                {r.date}
              </Text>

              <Text className="text-sm text-gray-600">
                {r.comment}
              </Text>
            </View>
          ))}
        </View>
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Actions */}
      <View className="border-t border-gray-200 bg-white p-4">
        {/* Qty selector */}
        <View className="mb-3 self-center rounded-xl bg-gray-100 px-2 flex-row items-center">
          <TouchableOpacity
            className="p-3"
            onPress={() => setQty(Math.max(1, qty - 1))}
          >
            <MaterialCommunityIcons
              name="minus"
              size={20}
              color="#6B7280"
            />
          </TouchableOpacity>

          <Text className="min-w-[36px] text-center text-xl font-bold">
            {qty}
          </Text>

          <TouchableOpacity
            className="p-3"
            onPress={() => setQty(qty + 1)}
          >
            <MaterialCommunityIcons
              name="plus"
              size={20}
              color="#2563EB"
            />
          </TouchableOpacity>
        </View>

        <View className="flex-row">
          <View className="mr-2 flex-1">
            <Button variant="outline">
              Add to Cart
            </Button>
          </View>

          <View className="flex-1">
            <Button>
              Buy Now
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
}
