import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const information = [
    {
      icon: 'person-outline',
      label: 'Sinh viên',
      value: 'Đỗ Trung Ngọc Bảo',
    },
    {
      icon: 'school-outline',
      label: 'Môn học',
      value: 'React Native',
    },
    {
      icon: 'document-text-outline',
      label: 'Nhiệm vụ',
      value: 'TH03',
    },
    {
      icon: 'server-outline',
      label: 'Cơ sở dữ liệu',
      value: 'SQLite',
    },
    {
      icon: 'code-slash-outline',
      label: 'Công nghệ',
      value: 'React Native & Expo',
    },
    {
      icon: 'information-circle-outline',
      label: 'Phiên bản',
      value: '1.0.0',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Cá nhân</Text>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NB</Text>
        </View>

        <Text style={styles.name}>
          Đỗ Trung Ngọc Bảo
        </Text>

        <Text style={styles.brand}>
          BAO TASK – PREMIUM
        </Text>
      </View>

      {information.map(item => (
        <View key={item.label} style={styles.card}>
          <Ionicons
            name={item.icon}
            size={25}
            color="#A78BFA"
          />

          <View style={styles.info}>
            <Text style={styles.label}>
              {item.label}
            </Text>

            <Text style={styles.value}>
              {item.value}
            </Text>
          </View>
        </View>
      ))}

      <Text style={styles.footer}>
        BAO TASK © 2026 • TH03
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B16',
  },
  content: {
    padding: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
  },
  profile: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 35,
    backgroundColor: '#39216B',
    borderWidth: 3,
    borderColor: '#A78BFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#C4B5FD',
    fontSize: 40,
    fontWeight: '900',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 18,
  },
  brand: {
    color: '#A78BFA',
    fontSize: 14,
    marginTop: 10,
    fontWeight: '700',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171928',
    borderRadius: 18,
    padding: 17,
    marginBottom: 12,
  },
  info: {
    flex: 1,
    marginLeft: 15,
  },
  label: {
    color: '#9698AE',
    fontSize: 12,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  footer: {
    color: '#77798F',
    textAlign: 'center',
    marginVertical: 20,
  },
});