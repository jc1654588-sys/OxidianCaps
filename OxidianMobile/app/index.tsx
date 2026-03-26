import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { OxidianInput } from '../components/OxidianInput';
import { OxidianButton } from '../components/OxidianButton';
import { OxidianTheme } from '../constants/theme';
import { API_URL } from './constants/config';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Campos vacíos", "Ingresa tus datos.");
      return;
    }

    setLoading(true);
    try {
      
      const res = await axios.post(`${API_URL}/api/login`, {
        email,
        password
      });

      if (res.data.success) {
        await AsyncStorage.setItem('user_session', JSON.stringify(res.data.user));
        router.replace('/(tabs)/explore');
      } else {
        Alert.alert("Error", "Usuario no encontrado en la base de datos.");
      }
    } catch (e: any) {
      console.log("Error login:", e.response?.data || e.message);
      Alert.alert("Error", "Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>OXIDIAN CAPS</Text>

        <OxidianInput
          label="Correo electrónico"
          placeholder="Tu correo"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <OxidianInput
          label="Contraseña"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <OxidianButton
          title="Ingresar"
          onPress={handleLogin}
          loading={loading}
        />

        <TouchableOpacity
          style={styles.link}
          onPress={() => router.push('/register')}
        >
          <Text style={styles.linkText}>
            ¿Nuevo por aquí? <Text style={styles.linkBold}>Crea una cuenta</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: OxidianTheme.colors.background
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: OxidianTheme.colors.primary,
    marginBottom: 40,
    letterSpacing: 3
  },
  link: { marginTop: 25 },
  linkText: { color: "#AAA" },
  linkBold: { color: OxidianTheme.colors.primary, fontWeight: 'bold' }
});