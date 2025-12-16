import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text } from 'react-native';
import { fetchProducts, Product } from '../lib/api';
import { ProductCard } from '../components/ProductCard';

export default function Grocery() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts('grocery')
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 12 }}>Lebensmittel</Text>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} type="grocery" />
      ))}
    </ScrollView>
  );
}
