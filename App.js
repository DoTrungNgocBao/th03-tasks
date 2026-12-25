import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StatusBar,
  Platform,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import TaskFormScreen from './src/screens/TaskFormScreen';
import StatisticsScreen from './src/screens/StatisticsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

import {
  initDatabase,
  getTasks,
  addTask,
  updateTask,
  toggleTask,
  deleteTask,
} from './src/database/database';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [screen, setScreen] = useState('home');
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  async function initialize() {
    setLoading(true);
    setError('');

    try {
      await initDatabase();
      await loadTasks();
    } catch (err) {
      console.log(err);
      setError('Không thể khởi tạo cơ sở dữ liệu SQLite.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    initialize();
  }, []);

  function handleAdd() {
    setSelectedTask(null);
    setScreen('form');
  }

  function handleEdit(task) {
    setSelectedTask(task);
    setScreen('form');
  }

  async function handleSave(task) {
    try {
      if (task.id) {
        await updateTask(task);
      } else {
        await addTask(task);
      }

      await loadTasks();
      setScreen('home');

      Alert.alert(
        'Thành công',
        task.id
          ? 'Đã cập nhật công việc.'
          : 'Đã thêm công việc mới.'
      );
    } catch (err) {
      Alert.alert('Lỗi', 'Không thể lưu công việc.');
    }
  }

  async function handleToggle(task) {
    try {
      await toggleTask(task.id, task.completed);
      await loadTasks();
    } catch (err) {
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái.');
    }
  }

  function handleDelete(task) {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có muốn xóa "${task.title}" không?`,
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(task.id);
              await loadTasks();

              Alert.alert(
                'Thành công',
                'Đã xóa công việc.'
              );
            } catch (err) {
              Alert.alert(
                'Lỗi',
                'Không thể xóa công việc.'
              );
            }
          },
        },
      ]
    );
  }

  const tabs = [
    {
      key: 'home',
      label: 'Trang chủ',
      icon: 'home-outline',
    },
    {
      key: 'statistics',
      label: 'Thống kê',
      icon: 'bar-chart-outline',
    },
    {
      key: 'profile',
      label: 'Cá nhân',
      icon: 'person-outline',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#090B16"
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#A78BFA"
          />

          <Text style={styles.message}>
            Đang tải dữ liệu BAO TASK...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons
            name="warning-outline"
            size={55}
            color="#FB7185"
          />

          <Text style={styles.message}>{error}</Text>

          <TouchableOpacity
            onPress={initialize}
            style={styles.retry}
          >
            <Text style={{ color: '#FFFFFF' }}>
              Thử lại
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {screen === 'home' && (
            <HomeScreen
              tasks={tasks}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          )}

          {screen === 'form' && (
            <TaskFormScreen
              key={selectedTask?.id || 'new'}
              task={selectedTask}
              onSave={handleSave}
              onBack={() => setScreen('home')}
            />
          )}

          {screen === 'statistics' && (
            <StatisticsScreen tasks={tasks} />
          )}

          {screen === 'profile' && (
            <ProfileScreen />
          )}

          {screen !== 'form' && (
            <View style={styles.tabBar}>
              {tabs.map(tab => {
                const active = screen === tab.key;

                return (
                  <TouchableOpacity
                    key={tab.key}
                    style={styles.tab}
                    onPress={() => setScreen(tab.key)}
                  >
                    <Ionicons
                      name={tab.icon}
                      size={24}
                      color={
                        active ? '#A78BFA' : '#77798F'
                      }
                    />

                    <Text
                      style={[
                        styles.tabText,
                        active && styles.activeTab,
                      ]}
                    >
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B16',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : Platform.OS === 'ios'
        ? 54
        : 0,
    paddingBottom: Platform.OS === 'ios' ? 24 : 0,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  message: {
    color: '#C4B5FD',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  retry: {
    backgroundColor: '#7C3AED',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#111321',
    borderTopWidth: 1,
    borderTopColor: '#292C40',
    paddingVertical: 14,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  tabText: {
    color: '#77798F',
    fontSize: 12,
    fontWeight: '600',
  },
  activeTab: {
    color: '#A78BFA',
  },
});