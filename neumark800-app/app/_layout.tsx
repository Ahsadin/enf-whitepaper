import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Neumark 800' }} />
          <Stack.Screen name="menu" options={{ title: 'Menü' }} />
          <Stack.Screen name="grocery" options={{ title: 'Lebensmittel' }} />
          <Stack.Screen name="product/[id]" options={{ title: 'Produkt' }} />
          <Stack.Screen name="cart" options={{ title: 'Warenkorb' }} />
          <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
          <Stack.Screen name="orders" options={{ title: 'Bestellungen' }} />
          <Stack.Screen name="events" options={{ title: 'Events & Aktionen' }} />
          <Stack.Screen name="account" options={{ title: 'Account' }} />
          <Stack.Screen name="impressum" options={{ title: 'Impressum' }} />
          <Stack.Screen name="datenschutz" options={{ title: 'Datenschutz' }} />
        </Stack>
      </CartProvider>
    </SafeAreaProvider>
  );
}
