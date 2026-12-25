import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import ProgressCard from '../components/ProgressCard';
import StatCard from '../components/StatCard';

export default function StatisticsScreen({ tasks }) {
  const completed = tasks.filter(
    task => task.completed
  ).length;

  const categories = [
    'Học tập',
    'Lập trình',
    'Thiết kế',
    'Cá nhân',
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Thống kê</Text>

      <Text style={styles.subtitle}>
        Theo dõi hiệu suất công việc của bạn.
      </Text>

      <ProgressCard
        total={tasks.length}
        completed={completed}
      />

      <View style={styles.row}>
        <StatCard
          icon="layers-outline"
          value={tasks.length}
          label="Tổng số"
          color="#A78BFA"
        />

        <StatCard
          icon="time-outline"
          value={tasks.length - completed}
          label="Đang làm"
          color="#FBBF24"
        />

        <StatCard
          icon="checkmark-circle-outline"
          value={completed}
          label="Hoàn thành"
          color="#34D399"
        />
      </View>

      <Text style={styles.heading}>
        Công việc theo danh mục
      </Text>

      {categories.map(category => {
        const count = tasks.filter(
          task => task.category === category
        ).length;

        const percent = tasks.length
          ? (count / tasks.length) * 100
          : 0;

        return (
          <View key={category} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.category}>
                {category}
              </Text>

              <Text style={styles.number}>
                {count} công việc
              </Text>
            </View>

            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { width: `${percent}%` },
                ]}
              />
            </View>
          </View>
        );
      })}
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
  subtitle: {
    color: '#9698AE',
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    marginVertical: 25,
  },
  card: {
    backgroundColor: '#171928',
    borderRadius: 18,
    padding: 20,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  category: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  number: {
    color: '#C4B5FD',
    fontSize: 14,
  },
  track: {
    height: 10,
    backgroundColor: '#303249',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: 10,
    backgroundColor: '#8B5CF6',
    borderRadius: 10,
  },
});