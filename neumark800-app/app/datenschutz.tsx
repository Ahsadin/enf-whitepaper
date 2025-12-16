import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Datenschutz() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Datenschutzerklärung</Text>
      <Text style={styles.body}>Wir erfassen nur für die Lieferung notwendige Daten (Name, Adresse, Telefon).</Text>
      <Text style={styles.body}>WooCommerce ist die einzige Backend-Quelle. Keine Tracker oder externe Analytics im MVP.</Text>
      <Text style={styles.body}>Push-Benachrichtigungen werden erst nach Zustimmung aktiviert und können jederzeit deaktiviert werden.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  title: { fontSize: 20, fontWeight: '700' },
  body: { fontSize: 14, color: '#374151' },
});
