import React from 'react';
import { Button, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { state, dispatch } = useCart();
  const router = useRouter();
  const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={state.items}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text>Warenkorb ist leer.</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.image} /> : null}
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{item.type === 'food' ? 'Speise' : 'Lebensmittel'}</Text>
              {item.extras?.length ? <Text style={styles.meta}>Extras: {item.extras.join(', ')}</Text> : null}
              {item.notes ? <Text style={styles.meta}>Hinweise: {item.notes}</Text> : null}
              <Text style={styles.meta}>Menge: {item.quantity}</Text>
              <Text style={styles.price}>{item.price * item.quantity} €</Text>
            </View>
            <Button title="Entfernen" onPress={() => dispatch({ type: 'remove', id: item.id })} />
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text style={styles.total}>Summe: {total.toFixed(2)} €</Text>
        <Button title="Zur Kasse" onPress={() => router.push('/checkout')} disabled={!state.items.length} />
        {state.lastOrderId ? (
          <Link href={`/orders`} style={styles.orderLink}>
            Letzte Bestellung ansehen (ID {state.lastOrderId})
          </Link>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  item: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  name: { fontSize: 16, fontWeight: '700' },
  meta: { color: '#4b5563' },
  price: { marginTop: 4, fontWeight: '600' },
  image: { width: 80, height: 80, borderRadius: 8 },
  footer: { gap: 10, paddingTop: 8, borderTopWidth: 1, borderColor: '#e5e7eb' },
  total: { fontSize: 18, fontWeight: '700' },
  orderLink: { color: '#0f766e', marginTop: 4 },
});
