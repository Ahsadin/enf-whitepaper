import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function Events() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Events & Aktionen</Text>
      <Text style={styles.body}>
        Push-Benachrichtigungen informieren über Rabatte, Veranstaltungen und Markt-Highlights. Aktivieren Sie
        Benachrichtigungen im Startbildschirm.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  body: { fontSize: 14, color: '#374151' },
});
