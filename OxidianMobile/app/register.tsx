import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

import { OxidianInput } from '../components/OxidianInput';
import { OxidianButton } from '../components/OxidianButton';
import { OxidianTheme } from '../constants/theme';
import { API_URL } from './constants/config'; 

export default function RegisterScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!nombre || !apellido || !email || !password) {
      Alert.alert("Atención", "Por favor completa los campos obligatorios.");
      return;
    }

    setLoading(true);
    try {
      
      const res = await axios.post(`${API_URL}/api/registro`, {
        nombre,
        apellido,
        telefono,
        email,
        password
      });

      if (res.data.success) {
        Alert.alert("¡Éxito!", "Cuenta creada correctamente.", [
          { text: "Ir al Login", onPress: () => router.replace('/') }
        ]);
      }
    } catch (e: any) {
      console.log("Error en registro móvil:", e.response?.data || e.message);
      Alert.alert("Error", "No se pudo crear la cuenta. Revisa los datos o el correo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>CREAR CUENTA</Text>

        <OxidianInput
          label="NOMBRE"
          placeholder="Tu nombre"
          value={nombre}
          onChangeText={setNombre}
        />

        <OxidianInput
          label="APELLIDO PATERNO"
          placeholder="Tu apellido"
          value={apellido}
          onChangeText={setApellido}
        />

        <OxidianInput
          label="TELÉFONO"
          placeholder="55 1234 5678"
          value={telefono}
          onChangeText={setTelefono}
          keyboardType="phone-pad"
        />

        <OxidianInput
          label="CORREO ELECTRÓNICO"
          placeholder="correo@ejemplo.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <OxidianInput
          label="CONTRASEÑA"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <OxidianButton
          title="REGISTRARME"
          onPress={handleRegister}
          loading={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: OxidianTheme.colors.background
  },
  scroll: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: OxidianTheme.colors.primary,
    letterSpacing: 2
  },
});