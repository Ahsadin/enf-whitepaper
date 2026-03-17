import { Link } from 'expo-router';
import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { registerPushToken } from '../lib/api';

export default function Home() {
  useEffect(() => {
    const request = async () => {
      const { status } = await Notifications.getPermissionsAsync();
      let finalStatus = status;
      if (status !== 'granted') {
        const permission = await Notifications.requestPermissionsAsync();
        finalStatus = permission.status;
      }
      if (finalStatus !== 'granted') {
        Alert.alert('Erlaubnis benötigt', 'Bitte Push-Benachrichtigungen erlauben.');
        return;
      }
      const token = (await Notifications.getExpoPushTokenAsync()).data;
      await registerPushToken(token);
    };
    request().catch(console.error);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>Neumark 800 – Essen. Einkaufen. Erleben.</Text>
      <Text style={styles.subtitle}>Liefer-fokussierte Küche und Markt aus Werdauer Str. 11, 08496 Neumark.</Text>
      <View style={styles.links}>
        <NavLink href="/menu" label="Speisen" />
        <NavLink href="/grocery" label="Lebensmittel" />
        <NavLink href="/cart" label="Warenkorb" />
        <NavLink href="/orders" label="Bestellungen" />
        <NavLink href="/events" label="Events & Aktionen" />
        <NavLink href="/account" label="Account" />
        <NavLink href="/impressum" label="Impressum" />
        <NavLink href="/datenschutz" label="Datenschutz" />
      </View>
    </ScrollView>
  );
}

const NavLink: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <Link href={href} style={styles.link}>
    {label}
  </Link>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
  },
  brand: {
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    color: '#4b5563',
  },
  links: {
    marginTop: 12,
    gap: 8,
  },
  link: {
    fontSize: 16,
    color: '#0f766e',
  },
});
