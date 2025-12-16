import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Link } from 'expo-router';
import { Product } from '../lib/api';

interface Props {
  product: Product;
  type: 'food' | 'grocery';
}

export const ProductCard: React.FC<Props> = ({ product, type }) => {
  const image = product.images?.[0]?.src;
  return (
    <Link href={{ pathname: '/product/[id]', params: { id: product.id.toString(), type } }} asChild>
      <TouchableOpacity style={styles.card}>
        {image ? <Image source={{ uri: image }} style={styles.image} /> : <View style={styles.placeholder} />}
        <View style={styles.info}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.price} €</Text>
          <Text style={styles.disclaimer}>Bilder können abweichen.</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
  },
  placeholder: {
    height: 160,
    backgroundColor: '#f3f3f3',
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    fontSize: 14,
    marginTop: 4,
    color: '#1f2937',
  },
  disclaimer: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 12,
  },
});
