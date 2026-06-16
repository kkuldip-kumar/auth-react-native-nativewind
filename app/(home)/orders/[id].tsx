import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../../../components/ui';
import { useOrderStore } from '@/lib/store/orderStore';
import { Order } from '../../../lib/types';

const STEPS: Array<{ status: Order['status']; label: string; icon: string }> = [
  { status: 'confirmed', label: 'Order Confirmed', icon: 'check-circle' },
  { status: 'shipped',   label: 'Shipped',          icon: 'truck-delivery' },
  { status: 'delivered', label: 'Delivered',         icon: 'home-check' },
];

const ORDER_RANK: Record<Order['status'], number> = {
  pending: 0, confirmed: 1, shipped: 2, delivered: 3, cancelled: -1,
};

export default function OrderTrackingPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const order = useOrderStore((s) => (id ? s.getOrderById(id) : s.currentOrder));

  if (!order) return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontWeight: '600', color: '#374151' }}>Order not found</Text>
    </View>
  );

  const rank = ORDER_RANK[order.status];

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      {/* Header */}
      <View style={{ backgroundColor: '#2563EB', paddingTop: 50, paddingBottom: 16, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>Track Order</Text>
        </View>
        <Text style={{ color: '#BFDBFE', fontSize: 14 }}>{order.id}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <View style={{ backgroundColor: '#fff', margin: 16, borderRadius: 14, padding: 16, shadowColor: '#000', shadowOpacity: 0.05, elevation: 2 }}>
          {order.status === 'cancelled' ? (
            <View style={{ alignItems: 'center', padding: 12 }}>
              <MaterialCommunityIcons name="close-circle" size={50} color="#EF4444" />
              <Text style={{ fontWeight: '700', fontSize: 18, color: '#DC2626', marginTop: 8 }}>Order Cancelled</Text>
            </View>
          ) : (
            STEPS.map((step, idx) => {
              const done = ORDER_RANK[step.status] <= rank;
              const current = step.status === order.status;
              return (
                <View key={step.status}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: done ? '#D1FAE5' : '#F3F4F6', alignItems: 'center', justifyContent: 'center' }}>
                      <MaterialCommunityIcons name={step.icon as any} size={22} color={done ? '#059669' : '#D1D5DB'} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={{ fontWeight: '700', color: done ? '#111827' : '#9CA3AF', fontSize: 15 }}>{step.label}</Text>
                      {current && (
                        <View style={{ backgroundColor: '#DBEAFE', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20, alignSelf: 'flex-start', marginTop: 4 }}>
                          <Text style={{ color: '#1D4ED8', fontWeight: '700', fontSize: 11 }}>CURRENT STATUS</Text>
                        </View>
                      )}
                    </View>
                    {done && <MaterialCommunityIcons name="check" size={20} color="#059669" />}
                  </View>
                  {idx < STEPS.length - 1 && (
                    <View style={{ width: 2, height: 28, backgroundColor: ORDER_RANK[step.status] < rank ? '#A7F3D0' : '#E5E7EB', marginLeft: 21, marginVertical: 4 }} />
                  )}
                </View>
              );
            })
          )}
        </View>

        {/* Delivery info */}
        {order.estimatedDelivery && order.status !== 'delivered' && (
          <View style={{ backgroundColor: '#EFF6FF', marginHorizontal: 16, borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
            <MaterialCommunityIcons name="calendar-clock" size={24} color="#2563EB" />
            <View style={{ marginLeft: 10 }}>
              <Text style={{ color: '#6B7280', fontSize: 12 }}>Estimated Delivery</Text>
              <Text style={{ fontWeight: '700', color: '#1D4ED8', fontSize: 15 }}>
                {new Date(order.estimatedDelivery).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
              </Text>
            </View>
          </View>
        )}

        {/* Tracking number */}
        {order.trackingNumber && (
          <View style={{ backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 14, marginBottom: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.04, elevation: 1 }}>
            <View>
              <Text style={{ color: '#6B7280', fontSize: 12 }}>Tracking Number</Text>
              <Text style={{ fontWeight: '700', color: '#111827', fontSize: 15 }}>{order.trackingNumber}</Text>
            </View>
            <MaterialCommunityIcons name="content-copy" size={20} color="#2563EB" />
          </View>
        )}

        {/* Address */}
        <View style={{ backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 14, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.04, elevation: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <MaterialCommunityIcons name="map-marker-outline" size={20} color="#2563EB" />
            <Text style={{ fontWeight: '700', fontSize: 15, color: '#111827', marginLeft: 6 }}>Delivery Address</Text>
          </View>
          <Text style={{ fontWeight: '600', color: '#374151' }}>{order.shippingAddress.name}</Text>
          <Text style={{ color: '#6B7280', fontSize: 13, marginTop: 2 }}>{order.shippingAddress.street}</Text>
          <Text style={{ color: '#6B7280', fontSize: 13 }}>{order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.zip}</Text>
        </View>

        {/* Items */}
        <View style={{ backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 12, padding: 14, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.04, elevation: 1 }}>
          <Text style={{ fontWeight: '700', fontSize: 15, color: '#111827', marginBottom: 10 }}>Order Items</Text>
          {order.items.map((item) => (
            <View key={item.productId} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Image source={{ uri: item.product.image }} style={{ width: 56, height: 56, borderRadius: 8 }} resizeMode="cover" />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={{ fontWeight: '600', color: '#111827', fontSize: 13 }} numberOfLines={2}>{item.product.name}</Text>
                <Text style={{ color: '#6B7280', fontSize: 12 }}>Qty: {item.quantity}</Text>
              </View>
              <Text style={{ fontWeight: '700', color: '#2563EB' }}>₹{item.price * item.quantity}</Text>
            </View>
          ))}

          <View style={{ borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 10, marginTop: 4 }}>
            {[
              { l: 'Subtotal', v: `₹${order.subtotal.toFixed(2)}` },
              { l: 'Tax (18%)', v: `₹${order.tax.toFixed(2)}` },
              { l: 'Shipping', v: order.shipping === 0 ? 'Free' : `₹${order.shipping}` },
            ].map((r) => (
              <View key={r.l} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ color: '#6B7280', fontSize: 13 }}>{r.l}</Text>
                <Text style={{ fontWeight: '600', color: '#374151', fontSize: 13 }}>{r.v}</Text>
              </View>
            ))}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
              <Text style={{ fontWeight: '700', color: '#111827', fontSize: 15 }}>Total</Text>
              <Text style={{ fontWeight: '800', color: '#2563EB', fontSize: 18 }}>₹{order.total.toFixed(2)}</Text>
            </View>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={{ backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E5E7EB', padding: 16 }}>
        <Button size="lg" variant="secondary" onPress={() => router.replace('/(home)')}>
          Continue Shopping
        </Button>
      </View>
    </View>
  );
}
