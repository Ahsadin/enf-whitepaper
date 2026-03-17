import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { fetchProduct, Product } from '../../lib/api';
import { useCart } from '../../context/CartContext';

export default function ProductDetail() {
  const { id, type } = useLocalSearchParams<{ id: string; type: 'food' | 'grocery' }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [extras, setExtras] = useState('');
  const [notes, setNotes] = useState('');
  const router = useRouter();
  const { dispatch } = useCart();

  useEffect(() => {
    if (!id) return;
    fetchProduct(Number(id)).then(setProduct).catch(console.error);
  }, [id]);

  if (!product) return <Text style={{ margin: 16 }}>Lädt...</Text>;

  const addToCart = () => {
    dispatch({
      type: 'add',
      item: {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        quantity,
        type: type ?? 'food',
        extras: extras ? extras.split(',').map((e) => e.trim()) : undefined,
        notes: notes || undefined,
        image: product.images?.[0]?.src,
      },
    });
    router.push('/cart');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price} €</Text>
      {product.attributes?.map((attr) => (
        <Text key={attr.name} style={styles.attribute}>
          {attr.name}: {attr.options.join(', ')}
        </Text>
      ))}
      <Text style={styles.label}>Extras / Optionen (kommagetrennt)</Text>
      <TextInput value={extras} onChangeText={setExtras} placeholder="z.B. Extra Käse" style={styles.input} />
      <Text style={styles.label}>Schärfegrad oder Hinweise</Text>
      <TextInput value={notes} onChangeText={setNotes} placeholder="Keine Zwiebeln" style={styles.input} />
      <Text style={styles.label}>Menge</Text>
      <View style={styles.quantityRow}>
        <Button title="-" onPress={() => setQuantity(Math.max(1, quantity - 1))} />
        <Text style={{ marginHorizontal: 12 }}>{quantity}</Text>
        <Button title="+" onPress={() => setQuantity(quantity + 1)} />
      </View>
      <Button title="In den Warenkorb" onPress={addToCart} />
      <Text style={styles.disclaimer}>Bilder können abweichen. Allergene bitte den Produktdetails entnehmen.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  price: {
    fontSize: 18,
    color: '#111827',
  },
  attribute: {
    color: '#4b5563',
  },
  label: {
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  disclaimer: {
    color: '#6b7280',
    marginTop: 12,
  },
});
