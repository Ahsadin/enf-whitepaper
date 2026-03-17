import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { postOrder } from '../lib/api';
import { useCart } from '../context/CartContext';
import { useRouter } from 'expo-router';

export default function Checkout() {
  const { state, dispatch } = useCart();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const placeOrder = async () => {
    try {
      const payload = {
        customer_note: 'Mobile App Bestellung',
        billing: { first_name: name, address_1: address, phone },
        shipping: { first_name: name, address_1: address },
        line_items: state.items.map((i) => ({
          product_id: i.id,
          quantity: i.quantity,
          meta_data: [
            { key: 'extras', value: i.extras?.join(', ') ?? '' },
            { key: 'notes', value: i.notes ?? '' },
            { key: 'type', value: i.type },
          ],
        })),
        payment_method: 'cod',
        payment_method_title: 'Bar/Karte bei Lieferung',
      };
      const res = await postOrder(payload);
      dispatch({ type: 'setLastOrder', orderId: res.id });
      dispatch({ type: 'clear' });
      Alert.alert('Bestellung erfolgreich', `Bestellnummer: ${res.id}`);
      router.push('/orders');
    } catch (e) {
      Alert.alert('Fehler', 'Bestellung konnte nicht gesendet werden.');
      console.error(e);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lieferdetails</Text>
      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Adresse" value={address} onChangeText={setAddress} />
      <TextInput style={styles.input} placeholder="Telefon" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Button title="Bestellen" onPress={placeOrder} disabled={!state.items.length} />
      <Text style={styles.note}>Warenkorb enthält {state.items.length} Artikel.</Text>
      <Text style={styles.note}>Hinweis: Bilder können abweichen. Allergene in den Produktdetails.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 10,
  },
  note: {
    color: '#6b7280',
  },
});
