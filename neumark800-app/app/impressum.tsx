import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Impressum() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Impressum</Text>
      <Text>Neumark 800 Restaurant – Essen. Einkaufen. Erleben.</Text>
      <Text>Werdauer Str. 11, 08496 Neumark, Deutschland</Text>
      <Text>Telefon: +49 (0) 0000 000000</Text>
      <Text>E-Mail: info@neumark800.de</Text>
      <Text>USt-IdNr.: DE000000000</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  title: { fontSize: 20, fontWeight: '700' },
});
