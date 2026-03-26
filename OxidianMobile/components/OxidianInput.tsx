import React from 'react';
import { StyleSheet, TextInput, Text, View } from 'react-native';
import { OxidianTheme } from '../constants/theme';

export function OxidianInput({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        placeholderTextColor="#999"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '90%', marginBottom: 20 },
  label: { fontSize: 14, color: '#333', marginBottom: 8, fontWeight: '600' },
  input: {
    width: '100%',
    height: 55,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#000',
  },
});