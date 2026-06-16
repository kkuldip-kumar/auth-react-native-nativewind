import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, Image, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Button, Empty } from '../../components/ui';
import { ProductCard } from '../../components/product/ProductCard';
import { useCartStore } from '@/lib/store/cartStore';
import { Product } from '../../lib/types';

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Wireless Earbuds Pro', description: 'Noise cancellation earbuds', price: 2999, originalPrice: 4999, rating: 4.5, reviews: 128, image: 'https://picsum.photos/seed/earbuds/400/400', images: [], category: 'Electronics', stock: 25, badge: 'sale' },
  { id: '2', name: 'Premium Headphones', description: 'Over-ear headphones', price: 5999, originalPrice: 8999, rating: 4.8, reviews: 256, image: 'https://picsum.photos/seed/headphones/400/400', images: [], category: 'Electronics', stock: 15, badge: 'trending' },
  { id: '3', name: 'USB-C Cable Pack', description: 'Fast charging cables 3-pack', price: 399, rating: 4.2, reviews: 89, image: 'https://picsum.photos/seed/cable/400/400', images: [], category: 'Accessories', stock: 50, badge: 'new' },
  { id: '4', name: 'Phone Stand Holder', description: 'Adjustable stand for all devices', price: 599, originalPrice: 899, rating: 4.3, reviews: 142, image: 'https://picsum.photos/seed/stand/400/400', images: [], category: 'Accessories', stock: 30 },
  { id: '5', name: 'Bluetooth Speaker', description: 'Portable waterproof speaker', price: 1499, originalPrice: 2499, rating: 4.6, reviews: 310, image: 'https://picsum.photos/seed/speaker/400/400', images: [], category: 'Electronics', stock: 20, badge: 'sale' },
  { id: '6', name: 'Laptop Sleeve 15"', description: 'Water-resistant neoprene sleeve', price: 799, rating: 4.4, reviews: 95, image: 'https://picsum.photos/seed/sleeve/400/400', images: [], category: 'Accessories', stock: 40 },
];

const CATEGORIES = [
  { id: 'all', name: 'All', icon: 'view-grid' },
  { id: 'Electronics', name: 'Electronics', icon: 'laptop' },
  { id: 'Accessories', name: 'Accessories', icon: 'bag-personal' },
  { id: 'Fashion', name: 'Fashion', icon: 'hanger' },
];

export default function LandingPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    let filtered = MOCK_PRODUCTS;
    if (search) filtered = filtered.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'all') filtered = filtered.filter((p) => p.category === category);
    setProducts(filtered);
  }, [search, category]);

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-blue-600 px-4 pb-4 pt-12">
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-2xl font-extrabold text-white">
            ShopHub
          </Text>

          <View className="flex-row space-x-2">
            <TouchableOpacity
              onPress={() => router.push('/(home)/orders')}
              className="rounded-lg bg-white/20 p-2"
            >
              <MaterialCommunityIcons
                name="package-variant"
                size={20}
                color="#fff"
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/(home)/cart')}
              className="relative rounded-lg bg-white/20 p-2"
            >
              <MaterialCommunityIcons
                name="cart-outline"
                size={20}
                color="#fff"
              />

              {items.length > 0 && (
                <View className="absolute -right-1 -top-1 h-[18px] w-[18px] items-center justify-center rounded-full bg-red-500">
                  <Text className="text-[10px] font-bold text-white">
                    {items.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
        {/* Search */}
        <View className="flex-row items-center rounded-xl bg-white px-3">
          <MaterialCommunityIcons
            name="magnify"
            size={20}
            color="#9CA3AF"
          />

          <TextInput
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
            placeholderTextColor="#9CA3AF"
            className="ml-2 flex-1 py-3 text-[15px] text-gray-900"
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <View className="m-4 rounded-2xl bg-blue-700 p-5">
          <Text className="mb-1 text-[13px] text-blue-200">
            Limited Time Offer
          </Text>

          <Text className="mb-2 text-2xl font-extrabold text-white">
            Summer Sale 🎉
          </Text>

          <Text className="mb-4 text-sm text-blue-100">
            Up to 50% off on selected items
          </Text>

          <Button
            size="sm"
            variant="secondary"
            onPress={() => { }}
          >
            Shop Now
          </Button>
        </View>

        {/* Categories */}
        <View className="mb-4 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-900">
            Categories
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                className={`mr-3 items-center rounded-xl px-4 py-3 ${category === cat.id
                    ? 'bg-blue-600'
                    : 'bg-white'
                  }`}
              >
                <MaterialCommunityIcons
                  name={cat.icon as any}
                  size={22}
                  color={
                    category === cat.id
                      ? '#fff'
                      : '#2563EB'
                  }
                />

                <Text
                  className={`mt-1 text-xs font-semibold ${category === cat.id
                      ? 'text-white'
                      : 'text-gray-700'
                    }`}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Products Grid */}
        <View className="px-3">
          <Text className="mb-3 px-1 text-lg font-bold text-gray-900">
            {category === 'all'
              ? 'All Products'
              : category}{' '}
            ({products.length})
          </Text>
          {products.length === 0 ? (
            <Empty title="No products found" description="Try a different search or category" />
          ) : (
            <View className="flex-row flex-wrap">
              {products.map((p) => (
                <View
                  key={p.id}
                  className="w-1/2 px-1"
                >
                  <ProductCard
                    product={p}
                    onPress={() =>
                      router.push({
                        pathname: '/(home)/listing/[id]',
                        params: { id: p.id },
                      })
                    }
                    onAddToCart={() => addItem(p, 1)}
                  />
                </View>
              ))}
            </View>
          )}
        </View>
        <View className="h-24" />
      </ScrollView>

      {/* Cart Bar */}
      {items.length > 0 && (
        <View className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-white p-4">
          <Button
            size="lg"
            onPress={() => router.push('/(home)/cart')}
          >
            View Cart ({items.length} items) →
          </Button>
        </View>
      )}
    </View>
  );
}
