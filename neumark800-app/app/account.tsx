import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Account() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Account</Text>
      <Text style={styles.body}>Schneller Gast-Checkout. Anmeldung wird in der MVP-Phase nicht benötigt.</Text>
      <Text style={styles.body}>Datensparsamkeit: nur Lieferadresse und Telefonnummer werden gespeichert.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  body: { fontSize: 14, color: '#374151' },
});
