import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Product } from '../../lib/types';

interface Props {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
}

export const ProductCard: React.FC<Props> = ({
  product,
  onPress,
  onAddToCart,
}) => {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) *
          100
      )
    : 0;

  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-1 mx-1 mb-3 overflow-hidden rounded-xl bg-white shadow-sm"
    >
      {/* Image */}
      <View className="relative h-40 bg-gray-100">
        <Image
          source={{ uri: product.image }}
          className="h-full w-full"
          resizeMode="cover"
        />

        {discount > 0 && (
          <View className="absolute left-2 top-2 rounded-md bg-red-500 px-1.5 py-0.5">
            <Text className="text-[11px] font-bold text-white">
              {discount}% OFF
            </Text>
          </View>
        )}

        {product.badge && (
          <View className="absolute right-2 top-2 rounded-md bg-blue-600 px-1.5 py-0.5">
            <Text className="text-[11px] font-bold text-white">
              {product.badge.toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View className="p-2.5">
        <Text
          numberOfLines={2}
          className="mb-1 text-[13px] font-semibold text-gray-900"
        >
          {product.name}
        </Text>

        {/* Rating */}
        <View className="mb-1.5 flex-row items-center">
          <MaterialCommunityIcons
            name="star"
            size={13}
            color="#F59E0B"
          />

          <Text className="ml-1 text-[11px] text-gray-500">
            {product.rating} ({product.reviews})
          </Text>
        </View>

        {/* Price */}
        <View className="mb-2 flex-row items-end">
          <Text className="text-base font-bold text-gray-900">
            ₹{product.price}
          </Text>

          {product.originalPrice && (
            <Text className="ml-1.5 text-[11px] text-gray-400 line-through">
              ₹{product.originalPrice}
            </Text>
          )}
        </View>

        {/* Stock */}
        <Text
          className={`mb-2 text-[11px] font-semibold ${
            product.stock > 0 ? 'text-emerald-600' : 'text-red-600'
          }`}
        >
          {product.stock > 0
            ? `${product.stock} in stock`
            : 'Out of Stock'}
        </Text>

        {/* Add To Cart */}
        <TouchableOpacity
          onPress={onAddToCart}
          disabled={product.stock === 0}
          className={`flex-row items-center justify-center rounded-lg py-2 ${
            product.stock === 0
              ? 'bg-gray-300'
              : 'bg-blue-600'
          }`}
        >
          <MaterialCommunityIcons
            name="cart-plus"
            size={15}
            color="#fff"
          />

          <Text className="ml-1 font-semibold text-white">
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};