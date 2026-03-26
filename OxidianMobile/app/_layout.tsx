import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  return (

    <CartProvider>
      <Stack screenOptions={{ headerShown: false }}>

        <Stack.Screen name="index" />


        <Stack.Screen name="register" />


        <Stack.Screen name="(tabs)" />


        <Stack.Screen
          name="details/[id]"
          options={{
            animation: 'slide_from_right',
          }}
        />
      </Stack>
    </CartProvider>
  );
}