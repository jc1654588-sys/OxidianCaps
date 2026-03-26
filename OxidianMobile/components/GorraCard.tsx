import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

import { OxidianTheme } from '../constants/theme';

export function GorraCard({ item, onAdd }: any) {
  return (
    <View style={[styles.card, { backgroundColor: OxidianTheme.colors.cardBg }]}>
      <Image source={{ uri: item.imagen_url }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.brand, { color: OxidianTheme.colors.textSecondary }]}>
          {item.marca}
        </Text>
        <Text style={[styles.name, { color: OxidianTheme.colors.text }]}>
          {item.nombre}
        </Text>
        <Text style={[styles.price, { color: OxidianTheme.colors.primary }]}>
          ${item.precio} MXN
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: OxidianTheme.colors.primary }]}
          onPress={() => onAdd(item)}
        >
          <Text style={styles.buttonText}>AÑADIR AL CARRITO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 5,
    marginHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: { width: '100%', height: 200, resizeMode: 'contain', backgroundColor: '#f9f9f9' },
  info: { padding: 15 },
  brand: { fontSize: 12, textTransform: 'uppercase', fontWeight: 'bold' },
  name: { fontSize: 18, fontWeight: 'bold', marginVertical: 5 },
  price: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  button: {
    padding: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});