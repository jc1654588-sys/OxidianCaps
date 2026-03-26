import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { OxidianTheme } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

export default function TabLayout() {
  const { cart } = useCart();


  const totalArticulos = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);

  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: OxidianTheme.colors.primary,
      tabBarInactiveTintColor: '#888',
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#1A1A1A',
        borderTopColor: '#333',
        height: 65,
        paddingBottom: 10,
        paddingTop: 5,
      }
    }}>

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="home" color={color} />,
        }}
      />


      <Tabs.Screen
        name="cart"
        options={{
          title: 'Carrito',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="shopping-cart" color={color} />,

          tabBarBadge: totalArticulos > 0 ? totalArticulos : undefined,
          tabBarBadgeStyle: { backgroundColor: OxidianTheme.colors.primary, color: '#000' }
        }}
      />


      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="user" color={color} />,
        }}
      />
    </Tabs>
  );
}