import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';


import { ProfileOption } from '../../components/ProfileOption';
import { OxidianTheme } from '../../constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem('user_session');
        if (data) {
          setUser(JSON.parse(data));
        }
      } catch (e) {
        console.error("Error cargando sesión", e);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('user_session');
    router.replace('/');
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={OxidianTheme.colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>


        <Text style={styles.userName}>Hola {user?.nombre || 'Invitado'}</Text>

        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
            style={styles.avatar}
          />
        </View>

        <View style={styles.menuContainer}>
          <ProfileOption
            title="Mi Información"
            subtitle={user?.email || "Configura tu cuenta"}
            onPress={() => { }}
          />
          <ProfileOption
            title="Mis pedidos"
            subtitle="Historial de compras"

            onPress={() => router.push('/screens/MisOrdenes')}
          />
          <ProfileOption
            title="Favoritos"
            subtitle="Tus gorras deseadas"
            onPress={() => { }}
          />


          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>CERRAR SESIÓN</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scroll: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  userName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 20,
    letterSpacing: 1,
  },
  avatarContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFF',
    marginVertical: 30,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: OxidianTheme.colors.primary,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  menuContainer: {
    width: '90%',
  },
  logoutBtn: {
    marginTop: 40,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FF4444',
    alignItems: 'center',
  },
  logoutText: {
    color: '#FF4444',
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});