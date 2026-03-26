import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const ProfileOption = ({ title, subtitle, onPress }: any) => (
  <TouchableOpacity style={styles.optionContainer} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.textContainer}>
      <Text style={styles.optionTitle}>{title}</Text>
      {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  optionContainer: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    width: '100%',
  },
  textContainer: {
    alignItems: 'center', 
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#AAA',
    marginTop: 2,
  },
});