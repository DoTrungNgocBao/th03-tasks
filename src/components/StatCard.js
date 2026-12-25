import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function StatCard({
  icon,
  value,
  label,
  color,
}) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={25} color={color} />

      <Text style={[styles.value, { color }]}>
        {value}
      </Text>

      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#171928',
    borderRadius: 20,
    padding: 13,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#282B40',
  },
  value: {
    fontSize: 30,
    fontWeight: '900',
    marginVertical: 8,
  },
  label: {
    color: '#B4B6CA',
    fontSize: 12,
    fontWeight: '600',
  },
});