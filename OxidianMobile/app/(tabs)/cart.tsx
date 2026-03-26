import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { OxidianTheme } from '../../constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { API_URL } from '../constants/config';

export default function CartScreen() {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const finalizarCompra = async () => {
    if (cart.length === 0) return;

    try {
      setLoading(true);

      const userData = await AsyncStorage.getItem('user_session');
      const user = JSON.parse(userData || '{}');
      const userId = user.id_usuario || user.id;

      if (!userId) {
        Alert.alert("Inicia Sesión", "Debes estar logueado para realizar una compra.");
        setLoading(false);
        return;
      }

      const orden = {
        id_usuario: userId,
        total: total,
        productos: cart.map((item: any) => ({
          id_gorra: item.id_gorra,
          quantity: item.quantity || item.cantidad || 1,
          precio: item.precio
        }))
      };

      
      const response = await axios.post(`${API_URL}/api/ordenes/crear-orden`, orden);

      if (response.data.success) {
        Alert.alert(
          "¡Compra Exitosa!",
          `Tu pedido se registró con el folio: ${response.data.folio}`,
          [{
            text: "Ver mis pedidos", onPress: () => {
              if (clearCart) clearCart();
              router.push('/screens/MisOrdenes');
            }
          }]
        );
      }

    } catch (error: any) {
      console.error("Error al finalizar compra:", error);
      Alert.alert("Error", "No se pudo conectar con el servidor. Revisa tu conexión.");
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      <Image
        source={{ uri: item.imagen_url }}
        style={styles.img}
        resizeMode="contain"
      />
      <View style={styles.info}>
        <Text style={styles.name}>{item.nombre}</Text>
        <Text style={styles.price}>
          ${item.precio} x {item.quantity || item.cantidad || 1}
        </Text>
        <Text style={styles.subtotal}>
          Subtotal: ${(item.precio * (item.quantity || item.cantidad || 1)).toFixed(2)}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => removeFromCart(item.id_gorra)}
      >
        <Ionicons name="trash-outline" size={24} color="#FF4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MI CARRITO</Text>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color="#333" />
          <Text style={styles.emptyText}>Tu carrito está vacío</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            renderItem={renderItem}
            keyExtractor={(item: any, index: number) => item.id_gorra?.toString() || index.toString()}
            contentContainerStyle={styles.list}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>TOTAL A PAGAR:</Text>
              <Text style={styles.totalAmount}>${total} MXN</Text>
            </View>
            <TouchableOpacity
              style={[styles.payBtn, (loading || cart.length === 0) && { opacity: 0.6 }]}
              onPress={finalizarCompra}
              disabled={loading || cart.length === 0}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={styles.payText}>FINALIZAR COMPRA</Text>
              )}
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1E1E1E' },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold', textAlign: 'center', letterSpacing: 2 },
  list: { padding: 20 },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3
  },
  img: { width: 70, height: 70, backgroundColor: '#FFF', borderRadius: 8 },
  info: { flex: 1, marginLeft: 15 },
  name: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  price: { color: '#FCA311', marginTop: 4 },
  subtotal: { color: '#666', fontSize: 12, marginTop: 2 },
  deleteBtn: { padding: 8 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#555', fontSize: 18, marginTop: 10 },
  footer: {
    backgroundColor: '#1E1E1E',
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  totalLabel: { color: '#AAA', fontSize: 14 },
  totalAmount: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  payBtn: {
    backgroundColor: '#FCA311',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#FCA311',
    shadowOpacity: 0.3,
    shadowRadius: 10
  },
  payText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});