
import React from 'react';
import { StyleSheet, TouchableOpacity, Text, Dimensions, ActivityIndicator } from 'react-native';
import { OxidianTheme } from '../constants/theme';

const { width } = Dimensions.get('window');

export function OxidianButton({ title, onPress, loading = false, color }: any) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color || OxidianTheme.colors.primary }]}
      onPress={onPress}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color={OxidianTheme.colors.white} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: width * 0.85,
    height: 55,
    borderRadius: OxidianTheme.spacing.borderRadius,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  text: {
    color: OxidianTheme.colors.white,
    fontSize: 16,
    fontWeight: 'bold'
  },
});