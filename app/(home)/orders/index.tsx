import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Empty } from '../../../components/ui';
import { useOrderStore } from '@/lib/store/orderStore';
import { Order } from '../../../lib/types';

const STATUS_FILTERS = [
  { label: 'All', value: null },
  { label: 'Pending', value: 'pending' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
];

const STATUS_COLORS: Record<Order['status'], { bg: string; text: string; border: string }> = {
  pending:   { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' },
  confirmed: { bg: '#DBEAFE', text: '#1D4ED8', border: '#BFDBFE' },
  shipped:   { bg: '#EDE9FE', text: '#6D28D9', border: '#DDD6FE' },
  delivered: { bg: '#D1FAE5', text: '#065F46', border: '#A7F3D0' },
  cancelled: { bg: '#FEE2E2', text: '#991B1B', border: '#FECACA' },
};

export default function OrdersPage() {
  const router = useRouter();
  const orders = useOrderStore((s) => s.orders);
  const setCurrentOrder = useOrderStore((s) => s.setCurrentOrder);
  const [filter, setFilter] = useState<Order['status'] | null>(null);

  const filtered = filter ? orders.filter((o) => o.status === filter) : orders;

  const handleOpen = (order: Order) => {
    setCurrentOrder(order);
    router.push({ pathname: '/(home)/orders/[id]', params: { id: order.id } });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      {/* Header */}
      <View style={{ backgroundColor: '#2563EB', paddingTop: 50, paddingBottom: 16, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800' }}>My Orders</Text>
        </View>
        <View style={{ backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{orders.length}</Text>
        </View>
      </View>

      {/* Filter tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}>
        {STATUS_FILTERS.map((f) => (
          <TouchableOpacity key={f.label} onPress={() => setFilter(f.value as any)}
            style={{ paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 2.5, borderBottomColor: filter === f.value ? '#2563EB' : 'transparent' }}>
            <Text style={{ fontWeight: '600', fontSize: 14, color: filter === f.value ? '#2563EB' : '#6B7280' }}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {filtered.length === 0 ? (
        <Empty title="No orders found" description={filter ? `No ${filter} orders` : "You haven't placed any orders yet"} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(o) => o.id}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item: order }) => {
            const sc = STATUS_COLORS[order.status];
            return (
              <TouchableOpacity onPress={() => handleOpen(order)}
                style={{ backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, elevation: 2, borderLeftWidth: 4, borderLeftColor: sc.border }}>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <View>
                    <Text style={{ fontWeight: '700', color: '#111827', fontSize: 15 }}>{order.id}</Text>
                    <Text style={{ color: '#9CA3AF', fontSize: 12, marginTop: 2 }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </Text>
                  </View>
                  <View style={{ backgroundColor: sc.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
                    <Text style={{ color: sc.text, fontWeight: '700', fontSize: 12 }}>{order.status.toUpperCase()}</Text>
                  </View>
                </View>

                {/* Items preview */}
                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                  {order.items.slice(0, 3).map((item, idx) => (
                    <Image key={idx} source={{ uri: item.product.image }}
                      style={{ width: 46, height: 46, borderRadius: 8, marginRight: 6, borderWidth: 1, borderColor: '#F3F4F6' }} resizeMode="cover" />
                  ))}
                  {order.items.length > 3 && (
                    <View style={{ width: 46, height: 46, borderRadius: 8, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontWeight: '700', color: '#6B7280', fontSize: 13 }}>+{order.items.length - 3}</Text>
                    </View>
                  )}
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ color: '#6B7280', fontSize: 13 }}>{order.items.length} item{order.items.length > 1 ? 's' : ''}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Text style={{ fontWeight: '800', color: '#2563EB', fontSize: 17 }}>₹{order.total.toFixed(0)}</Text>
                    <MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" />
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}
