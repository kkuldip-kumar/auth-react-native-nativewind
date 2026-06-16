import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card } from '../../../components/ui';
import { useCartStore } from '@/lib/store/cartStore';
import { useOrderStore } from '@/lib/store/orderStore';
import { useUserStore } from '@/lib/store/userStore';
import { Order, OrderItem } from '@/lib/types';

const cardSchema = z.object({
  cardNumber: z.string().length(16, 'Must be 16 digits'),
  cardHolder: z.string().min(3, 'Enter card holder name'),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, 'Format MM/YY'),
  cvv: z.string().min(3).max(4),
});
type CardForm = z.infer<typeof cardSchema>;

const METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: 'credit-card-outline' },
  { id: 'upi', label: 'UPI', icon: 'cellphone-check' },
  { id: 'netbanking', label: 'Net Banking', icon: 'bank-outline' },
  { id: 'cod', label: 'Cash on Delivery', icon: 'cash' },
];

export default function PaymentPage() {
  const router = useRouter();
  const [method, setMethod] = useState('card');
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);

  const items = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const addOrder = useOrderStore((s) => s.addOrder);
  const user = useUserStore((s) => s.user);
  const address = useUserStore((s) => s.user?.addresses.find((a) => a.isDefault) ?? s.user?.addresses[0]);

  const subtotal = getSubtotal();
  const tax = subtotal * 0.18;
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + shipping;

  const { control, handleSubmit, formState: { errors } } = useForm<CardForm>({
    resolver: zodResolver(cardSchema),
  });

  const placeOrder = async (paymentMethod: Order['paymentMethod']) => {
    if (!address) { Alert.alert('No address', 'Please add a delivery address'); return; }
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1800));

    const newOrder: Order = {
      id: `ORD${Date.now()}`,
      userId: user?.id ?? 'guest',
      items: items.map((i): OrderItem => ({ productId: i.productId, quantity: i.quantity, price: i.product.price, product: i.product })),
      subtotal, tax, shipping, total,
      status: 'confirmed',
      shippingAddress: address,
      paymentMethod,
      createdAt: new Date(),
      updatedAt: new Date(),
      estimatedDelivery: new Date(Date.now() + 5 * 86400000),
      trackingNumber: `TRK${Date.now()}`,
    };

    addOrder(newOrder);
    clearCart();
    setProcessing(false);
    router.replace({ pathname: '/(home)/checkout/success', params: { orderId: newOrder.id } });
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-blue-600 px-4 pb-4 pt-12">
  <View className="mb-3 flex-row items-center">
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
      Payment
    </Text>
  </View>
        {/* Step indicator */}
        <View className="flex-row items-center">
  {['Address', 'Payment', 'Done'].map((s, i) => (
    <React.Fragment key={s}>
      <View className="flex-row items-center">
        <View
          className={`h-[22px] w-[22px] items-center justify-center rounded-full ${
            i <= 1
              ? 'bg-white'
              : 'bg-white/30'
          }`}
        >
          {i < 1 ? (
            <MaterialCommunityIcons
              name="check"
              size={13}
              color="#2563EB"
            />
          ) : (
            <Text
              className={`text-[11px] font-bold ${
                i === 1
                  ? 'text-blue-600'
                  : 'text-white'
              }`}
            >
              {i + 1}
            </Text>
          )}
        </View>

        <Text
          className={`ml-1 text-xs ${
            i <= 1
              ? 'font-bold text-white'
              : 'text-white/60'
          }`}
        >
          {s}
        </Text>
      </View>

      {i < 2 && (
        <View className="mx-2 h-px flex-1 bg-white/30" />
      )}
    </React.Fragment>
  ))}
</View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Order summary */}
        <View
  className="m-4 rounded-xl bg-white p-4"
  style={{ elevation: 1 }}
>
  <View className="mb-2 flex-row justify-between">
    <Text className="text-base font-bold text-gray-900">
      Order Total
    </Text>

    <Text className="text-2xl font-extrabold text-blue-600">
      ₹{total.toFixed(2)}
    </Text>
  </View>

  <Text className="text-sm text-gray-500">
    {items.length} item(s) · Tax ₹{tax.toFixed(0)} · Shipping {shipping === 0 ? 'Free' : `₹${shipping}`}
  </Text>
</View>

        {/* Payment Methods */}
        <View className="mb-2 px-4">
  <Text className="mb-3 text-base font-bold text-gray-900">
    Select Payment Method
  </Text>
          {METHODS.map((m) => (
            <TouchableOpacity
  key={m.id}
  onPress={() => setMethod(m.id)}
  className={`mb-2 flex-row items-center rounded-xl border-2 bg-white p-4 ${
    method === m.id
      ? 'border-blue-600'
      : 'border-gray-200'
  }`}
>
  <View
    className={`h-[42px] w-[42px] items-center justify-center rounded-xl ${
      method === m.id
        ? 'bg-blue-100'
        : 'bg-gray-100'
    }`}
  >
    <MaterialCommunityIcons
      name={m.icon as any}
      size={22}
      color={
        method === m.id
          ? '#2563EB'
          : '#9CA3AF'
      }
    />
  </View>

  <Text
    className={`ml-3 flex-1 text-base font-semibold ${
      method === m.id
        ? 'text-blue-600'
        : 'text-gray-700'
    }`}
  >
    {m.label}
  </Text>

  {method === m.id && (
    <MaterialCommunityIcons
      name="check-circle"
      size={22}
      color="#2563EB"
    />
  )}
</TouchableOpacity>
          ))}
        </View>

        {/* Card Form */}
        {method === 'card' && (
        <View className="px-4">
        <Text className="mb-3 text-base font-bold text-gray-900">
          Card Details
        </Text>
            <Controller control={control} name="cardNumber" render={({ field: { onChange, value } }) => (
              <Input label="Card Number" placeholder="1234 5678 9012 3456" value={value} onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, 16))} keyboardType="numeric" error={errors.cardNumber?.message} />
            )} />
            <Controller control={control} name="cardHolder" render={({ field: { onChange, value } }) => (
              <Input label="Name on Card" placeholder="KULDEEP KUMAR" value={value} onChangeText={onChange} error={errors.cardHolder?.message} />
            )} />
            <View className="flex-row">
            <View className="mr-3 flex-1">
                <Controller control={control} name="expiry" render={({ field: { onChange, value } }) => (
                  <Input label="Expiry (MM/YY)" placeholder="12/27" value={value} onChangeText={(t) => {
                    const d = t.replace(/\D/g, '').slice(0, 4);
                    onChange(d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d);
                  }} keyboardType="numeric" error={errors.expiry?.message} />
                )} />
              </View>
              <View className="flex-1">
                <Controller control={control} name="cvv" render={({ field: { onChange, value } }) => (
                  <Input label="CVV" placeholder="•••" value={value} onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, 4))} keyboardType="numeric" secureTextEntry error={errors.cvv?.message} />
                )} />
              </View>
            </View>
          </View>
        )}

        {/* UPI Form */}
        {method === 'upi' && (
          <View className="px-4">
          <Input
            label="UPI ID"
            placeholder="yourname@okaxis"
            value={upiId}
            onChangeText={setUpiId}
          />
        
          <View className="rounded-xl bg-blue-50 p-3">
            <Text className="text-sm text-blue-700">
              You will be redirected to your UPI app to complete payment.
            </Text>
          </View>
        </View>
        )}

        {method === 'cod' && (
         <View className="mx-4 flex-row rounded-xl bg-green-50 p-4">
         <MaterialCommunityIcons
           name="information-outline"
           size={20}
           color="#16A34A"
         />
       
         <Text className="ml-2 flex-1 text-sm text-green-700">
           Pay in cash when your order is delivered. Extra ₹30 COD charge may apply.
         </Text>
       </View>
        )}

<View className="h-24" />
      </ScrollView>

      {/* Pay Button */}
      <View className="border-t border-gray-200 bg-white p-4">
                {processing ? (
         <View className="flex-row items-center justify-center rounded-xl bg-blue-600 py-4">
         <ActivityIndicator color="#fff" />
       
         <Text className="ml-3 text-base font-bold text-white">
           Processing Payment...
         </Text>
       </View>
        ) : method === 'card' ? (
          <Button size="lg" onPress={handleSubmit(() => placeOrder('card'))}>
            Pay ₹{total.toFixed(2)}  →
          </Button>
        ) : method === 'cod' ? (
          <Button size="lg" onPress={() => placeOrder('card')}>
            Place Order (COD)  →
          </Button>
        ) : (
          <Button size="lg" onPress={() => {
            if (!upiId && method === 'upi') { Alert.alert('Enter UPI ID'); return; }
            placeOrder('upi');
          }}>
            Pay ₹{total.toFixed(2)}  →
          </Button>
        )}
      </View>
    </View>
  );
}
