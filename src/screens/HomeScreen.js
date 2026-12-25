import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import ProgressCard from '../components/ProgressCard';
import StatCard from '../components/StatCard';
import TaskCard from '../components/TaskCard';

export default function HomeScreen({
  tasks,
  onAdd,
  onEdit,
  onToggle,
  onDelete,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const filteredTasks = tasks.filter(task => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(keyword) ||
      task.category.toLowerCase().includes(keyword);

    const matchesFilter =
      filter === 'all' ||
      (filter === 'done' && task.completed) ||
      (filter === 'active' && !task.completed);

    return matchesSearch && matchesFilter;
  });

  const filters = [
    { key: 'all', label: 'Tất cả' },
    { key: 'active', label: 'Đang làm' },
    { key: 'done', label: 'Hoàn thành' },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredTasks}
        keyExtractor={item => String(item.id)}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>NB</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.greeting}>
                  KHÔNG GIAN CÁ NHÂN
                </Text>

                <Text style={styles.name}>
                  Đỗ Trung Ngọc Bảo
                </Text>
              </View>

              <Ionicons
                name="sparkles"
                size={28}
                color="#A78BFA"
              />
            </View>

            <Text style={styles.brand}>
              BAO TASK ✦
            </Text>

            <Text style={styles.slogan}>
              Tập trung mục tiêu. Làm chủ thời gian.
            </Text>

            <ProgressCard
              total={tasks.length}
              completed={completed}
            />

            <View style={styles.stats}>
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

            <View style={styles.searchBox}>
              <Ionicons
                name="search"
                size={22}
                color="#A78BFA"
              />

              <TextInput
                style={styles.input}
                value={search}
                onChangeText={setSearch}
                placeholder="Tìm kiếm công việc..."
                placeholderTextColor="#77798F"
              />
            </View>

            <View style={styles.filters}>
              {filters.map(item => (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => setFilter(item.key)}
                  style={[
                    styles.filter,
                    filter === item.key &&
                      styles.activeFilter,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === item.key &&
                        styles.activeText,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Công việc của tôi
              </Text>

              <Text style={styles.count}>
                {filteredTasks.length} kết quả
              </Text>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="file-tray-outline"
              size={55}
              color="#A78BFA"
            />

            <Text style={styles.emptyText}>
              Không tìm thấy công việc
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAdd}
      >
        <Ionicons
          name="add-circle-outline"
          size={24}
          color="#FFFFFF"
        />

        <Text style={styles.addText}>
          Thêm công việc mới
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B16',
  },
  list: {
    padding: 18,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: '#30234D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#C4B5FD',
    fontSize: 23,
    fontWeight: '900',
  },
  greeting: {
    color: '#8F91A8',
    fontSize: 10,
    fontWeight: '700',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 4,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 2,
  },
  slogan: {
    color: '#9698AE',
    fontSize: 14,
    marginTop: 8,
  },
  stats: {
    flexDirection: 'row',
    marginHorizontal: -4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171928',
    borderRadius: 16,
    paddingHorizontal: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#292C40',
  },
  input: {
    flex: 1,
    height: 54,
    color: '#FFFFFF',
    marginLeft: 10,
    fontSize: 15,
  },
  filters: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 8,
  },
  filter: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#171928',
    paddingVertical: 12,
    borderRadius: 14,
  },
  activeFilter: {
    backgroundColor: '#7C3AED',
  },
  filterText: {
    color: '#A5A7BB',
    fontSize: 12,
    fontWeight: '700',
  },
  activeText: {
    color: '#FFFFFF',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 22,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  count: {
    color: '#A78BFA',
    fontSize: 12,
  },
  empty: {
    alignItems: 'center',
    padding: 35,
  },
  emptyText: {
    color: '#9698AE',
    marginTop: 12,
  },
  addButton: {
    backgroundColor: '#7C3AED',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    padding: 17,
    marginHorizontal: 18,
    marginBottom: 12,
    gap: 10,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});