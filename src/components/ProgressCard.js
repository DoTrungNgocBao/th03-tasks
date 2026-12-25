import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProgressCard({ total, completed }) {
  const percent = total
    ? Math.round((completed / total) * 100)
    : 0;

  return (
    <LinearGradient
      colors={['#39216B', '#211438']}
      style={styles.card}
    >
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.label}>
            TIẾN ĐỘ CÔNG VIỆC
          </Text>

          <Text style={styles.title}>
            {percent}% hoàn thành
          </Text>

          <Text style={styles.subtitle}>
            {completed}/{total} công việc đã hoàn thành
          </Text>
        </View>

        <View style={styles.circle}>
          <Text style={styles.percent}>{percent}%</Text>
        </View>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${percent}%` },
          ]}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 25,
    padding: 20,
    marginVertical: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  label: {
    color: '#C4B5FD',
    fontSize: 11,
    fontWeight: '800',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    marginVertical: 8,
  },
  subtitle: {
    color: '#C4B5FD',
    fontSize: 12,
  },
  circle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 7,
    borderColor: '#A78BFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  percent: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  track: {
    height: 8,
    backgroundColor: '#51416F',
    borderRadius: 10,
    marginTop: 20,
    overflow: 'hidden',
  },
  fill: {
    height: 8,
    backgroundColor: '#C4B5FD',
    borderRadius: 10,
  },
});