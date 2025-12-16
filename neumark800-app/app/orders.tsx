import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { fetchOrderStatus } from '../lib/api';
import { useCart } from '../context/CartContext';

export default function Orders() {
  const { state } = useCart();
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!state.lastOrderId) return;
    setLoading(true);
    fetchOrderStatus(state.lastOrderId)
      .then(setStatus)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [state.lastOrderId]);

  if (!state.lastOrderId) {
    return <Text style={{ margin: 16 }}>Keine Bestellungen vorhanden.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Letzte Bestellung #{state.lastOrderId}</Text>
      {loading && <ActivityIndicator />}
      {status ? (
        <View style={styles.card}>
          <Text>Status: {status.status}</Text>
          <Text>Gesamt: {status.total} €</Text>
          <Text>Zahlung: {status.payment_method_title}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  card: { padding: 12, backgroundColor: '#fff', borderRadius: 8, shadowOpacity: 0.1 },
});
