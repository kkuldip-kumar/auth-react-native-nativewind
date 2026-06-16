import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Empty } from '../../../components/ui';
import { Address } from '@/lib/types';
import { useUserStore } from '@/lib/store/userStore';

const schema = z.object({
  name: z.string().min(2, 'Enter full name'),
  phone: z.string().min(10, 'Enter valid phone').max(10),
  street: z.string().min(5, 'Enter street address'),
  city: z.string().min(2, 'Enter city'),
  state: z.string().min(2, 'Enter state'),
  zip: z.string().length(6, 'PIN must be 6 digits'),
});
type FormData = z.infer<typeof schema>;

export default function AddressPage() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const user = useUserStore((s) => s.user);
  const addresses = user?.addresses || [];
  const addAddress = useUserStore((s) => s.addAddress);
  const setDefault = useUserStore((s) => s.setDefaultAddress);
  const removeAddress = useUserStore((s) => s.removeAddress);
  console.log('user',useUserStore.getState().user);
  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    const addr: Address = { id: `addr_${Date.now()}`, ...data, country: 'India', isDefault: addresses.length === 0 };
    addAddress(addr);
    if (addresses.length === 0) setDefault(addr.id);
    reset();
    setShowModal(false);
    Alert.alert('✓ Address saved!');
  };

  const selected = addresses.find((a) => a.isDefault) ?? addresses[0];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-blue-600 pt-12 pb-4 px-4">
        <View className="flex-row items-center mb-2">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>

          <Text className="text-white text-2xl font-bold">
            Delivery Address
          </Text>
        </View>
        {/* Step indicator */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {['Address', 'Payment', 'Done'].map((s, i) => (
            <React.Fragment key={s}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: i === 0 ? '#fff' : 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: i === 0 ? '#2563EB' : '#fff' }}>{i + 1}</Text>
                </View>
                <Text style={{ color: i === 0 ? '#fff' : 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: i === 0 ? '700' : '400' }}>{s}</Text>
              </View>
              {i < 2 && <View style={{ flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.3)' }} />}
            </React.Fragment>
          ))}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ padding: 16 }}>
          {addresses.length === 0 ? (
            <Empty title="No addresses yet" description="Add your delivery address below" />
          ) : (
            <>
              <Text style={{ fontWeight: '700', fontSize: 16, color: '#111827', marginBottom: 12 }}>Saved Addresses</Text>
              {addresses.map((addr) => (
                <TouchableOpacity
                  key={addr.id}
                  onPress={() => setDefault(addr.id)}
                  className={`bg-white rounded-xl p-4 mb-3 border-2 ${addr.isDefault ? 'border-blue-600' : 'border-gray-200'
                    }`}
                >
                  <View className="flex-row justify-between mb-2">
                    <View className="flex-1">
                      <Text className="font-bold text-gray-900 text-base">
                        {addr.name}
                      </Text>
                      <Text className="text-gray-500 text-sm">
                        {addr.phone}
                      </Text>
                    </View>

                    {addr.isDefault && (
                      <View className="bg-blue-100 px-2 py-1 rounded-full self-start">
                        <Text className="text-blue-700 text-xs font-bold">
                          DEFAULT
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text className="text-gray-700 text-sm">
                    {addr.street}
                  </Text>

                  <Text className="text-gray-700 text-sm">
                    {addr.city}, {addr.state} - {addr.zip}
                  </Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          {/* Add address button */}
          <TouchableOpacity
            onPress={() => setShowModal(true)}
            className="bg-white rounded-xl p-4 border-2 border-dashed border-blue-300 flex-row items-center mt-1"
          >
            <MaterialCommunityIcons
              name="plus-circle-outline"
              size={26}
              color="#2563EB"
            />

            <Text className="text-blue-600 font-bold text-base ml-3">
              Add New Address
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {addresses.length > 0 && (
        <View className="bg-white border-t border-gray-200 p-4">
          <Button
            size="lg"
            onPress={() => router.push('/(home)/checkout/payment')}
          >
            Continue to Payment →
          </Button>
        </View>
      )}

      {/* Add Address Modal */}
      <Modal visible={showModal} animationType="slide">
        <View className="flex-1 bg-gray-50">
          <View className="bg-blue-600 pt-12 pb-4 px-4 flex-row items-center justify-between">
            <Text className="text-white text-xl font-bold">
              New Address
            </Text>

            <TouchableOpacity onPress={() => setShowModal(false)}>
              <MaterialCommunityIcons
                name="close"
                size={26}
                color="#fff"
              />
            </TouchableOpacity>
          </View>

          <ScrollView className="p-4">
            <Controller control={control} name="name" render={({ field: { onChange, value } }) => (
              <Input label="Full Name" placeholder="Kuldeep Kumar" value={value} onChangeText={onChange} error={errors.name?.message} />
            )} />
            <Controller control={control} name="phone" render={({ field: { onChange, value } }) => (
              <Input label="Phone" placeholder="9876543210" value={value} onChangeText={onChange} keyboardType="phone-pad" error={errors.phone?.message} />
            )} />
            <Controller control={control} name="street" render={({ field: { onChange, value } }) => (
              <Input label="Street / House No." placeholder="Flat 4B, Sector 14" value={value} onChangeText={onChange} error={errors.street?.message} />
            )} />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Controller control={control} name="city" render={({ field: { onChange, value } }) => (
                  <Input label="City" placeholder="Kanpur" value={value} onChangeText={onChange} error={errors.city?.message} />
                )} />
              </View>
              <View style={{ flex: 1 }}>
                <Controller control={control} name="state" render={({ field: { onChange, value } }) => (
                  <Input label="State" placeholder="Uttar Pradesh" value={value} onChangeText={onChange} error={errors.state?.message} />
                )} />
              </View>
            </View>
            <Controller control={control} name="zip" render={({ field: { onChange, value } }) => (
              <Input label="PIN Code" placeholder="208016" value={value} onChangeText={onChange} keyboardType="numeric" error={errors.zip?.message} />
            )} />
            <View style={{ gap: 10, marginTop: 8, marginBottom: 40 }}>
              <Button size="lg" loading={isSubmitting} onPress={handleSubmit(onSubmit)}>Save Address</Button>
              <Button size="lg" variant="secondary" onPress={() => setShowModal(false)}>Cancel</Button>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
