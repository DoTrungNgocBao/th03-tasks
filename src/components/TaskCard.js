import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  const priorityColor =
    task.priority === 'Cao'
      ? '#FB7185'
      : task.priority === 'Vừa'
      ? '#FBBF24'
      : '#34D399';

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => onToggle(task)}
          style={styles.check}
        >
          <Ionicons
            name={
              task.completed
                ? 'checkmark-circle'
                : 'ellipse-outline'
            }
            size={30}
            color={task.completed ? '#34D399' : '#A78BFA'}
          />
        </TouchableOpacity>

        <View style={styles.content}>
          <Text
            style={[
              styles.title,
              task.completed ? styles.completed : null,
            ]}
          >
            {task.title}
          </Text>

          <Text style={styles.category}>
            {task.category}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => onEdit(task)}
          style={styles.iconButton}
        >
          <Ionicons
            name="create-outline"
            size={22}
            color="#A78BFA"
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete(task)}
          style={styles.iconButton}
        >
          <Ionicons
            name="trash-outline"
            size={22}
            color="#FB7185"
          />
        </TouchableOpacity>
      </View>

      {!!task.description && (
        <Text style={styles.description}>
          {task.description}
        </Text>
      )}

      <View style={styles.footer}>
        <View style={styles.priority}>
          <Text
            style={{
              color: priorityColor,
              fontSize: 12,
              fontWeight: '700',
            }}
          >
            Ưu tiên {task.priority.toLowerCase()}
          </Text>
        </View>

        <Text
          style={{
            color: task.completed ? '#34D399' : '#FBBF24',
            fontSize: 12,
          }}
        >
          {task.completed
            ? 'Đã hoàn thành'
            : 'Đang thực hiện'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#171928',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#292C40',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  check: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#85869B',
  },
  category: {
    color: '#9698AE',
    fontSize: 12,
    marginTop: 5,
  },
  iconButton: {
    padding: 7,
  },
  description: {
    color: '#A5A7BB',
    marginTop: 12,
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  priority: {
    backgroundColor: '#29233E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
});