import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { OxidianTheme } from '../../constants/theme';

import { API_URL } from '../constants/config'; 

export default function ExploreScreen() {
  const router = useRouter();
  const [gorras, setGorras] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchGorras = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/admin/gorras`);
      setGorras(res.data);
    } catch (e) {
      console.error("Error cargando gorras:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchGorras();
  };

  useEffect(() => {
    fetchGorras();
  }, []);

  const renderGorraItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => {
        router.push({
          pathname: "/details/[id]",
          params: {
            id: item.id_gorra.toString(),
            nombre: item.nombre,
            precio: item.precio.toString(),
            imagen_url: item.imagen_url,
            descripcion: item.descripcion || "Sin descripción disponible", 
            stock: item.stock !== undefined && item.stock !== null ? item.stock.toString() : "0"
          }
        });
      }}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.imagen_url }}
          style={styles.capImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.capName}>{item.nombre}</Text>
        <Text style={styles.price}>${item.precio} MXN</Text>

        <View style={styles.button}>
          <Text style={styles.buttonText}>VER DETALLES</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CATÁLOGO</Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={OxidianTheme.colors.primary}
          style={{ marginTop: 50 }}
        />
      ) : (
        <FlatList
          data={gorras}
          keyExtractor={(item) => item.id_gorra.toString()}
          renderItem={renderGorraItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[OxidianTheme.colors.primary]}
              tintColor={OxidianTheme.colors.primary}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212'
  },
  header: {
    padding: 20,
    alignItems: 'center'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 3
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    marginBottom: 25,
    overflow: 'hidden',
    elevation: 5
  },
  imageContainer: {
    width: '100%',
    height: 180,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  capImage: {
    width: '90%',
    height: '90%'
  },
  infoContainer: {
    padding: 15
  },
  capName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FCA311',
    marginBottom: 15
  },
  button: {
    backgroundColor: '#FCA311',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold'
  },
});