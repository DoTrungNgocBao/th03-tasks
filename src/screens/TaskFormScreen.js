import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function TaskFormScreen({
  task,
  onSave,
  onBack,
}) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(
    task?.description || ''
  );
  const [category, setCategory] = useState(
    task?.category || 'Học tập'
  );
  const [priority, setPriority] = useState(
    task?.priority || 'Vừa'
  );
  const [saving, setSaving] = useState(false);

  const categories = [
    'Học tập',
    'Lập trình',
    'Thiết kế',
    'Cá nhân',
  ];

  async function handleSave() {
    if (!title.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng nhập tên công việc.'
      );
      return;
    }

    setSaving(true);

    try {
      await onSave({
        id: task?.id,
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        onPress={onBack}
        style={styles.back}
      >
        <Ionicons
          name="arrow-back"
          color="#A78BFA"
          size={24}
        />
        <Text style={styles.backText}>Quay lại</Text>
      </TouchableOpacity>

      <Text style={styles.title}>
        {task ? 'Chỉnh sửa công việc' : 'Công việc mới'}
      </Text>

      <Text style={styles.subtitle}>
        Biến kế hoạch thành hành động.
      </Text>

      <Text style={styles.label}>Tên công việc *</Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Nhập tên công việc"
        placeholderTextColor="#77798F"
        style={styles.input}
      />

      <Text style={styles.label}>Nội dung mô tả</Text>

      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Nhập nội dung công việc..."
        placeholderTextColor="#77798F"
        multiline
        style={[styles.input, styles.textarea]}
      />

      <Text style={styles.label}>Danh mục</Text>

      <View style={styles.options}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.option,
              category === item && styles.selected,
            ]}
          >
            <Text style={styles.optionText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Mức độ ưu tiên</Text>

      <View style={styles.options}>
        {['Cao', 'Vừa', 'Thấp'].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setPriority(item)}
            style={[
              styles.option,
              priority === item && styles.selected,
            ]}
          >
            <Text style={styles.optionText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        onPress={handleSave}
        disabled={saving}
        style={styles.save}
      >
        <Ionicons
          name="save-outline"
          size={23}
          color="#FFFFFF"
        />

        <Text style={styles.saveText}>
          {saving ? 'Đang lưu...' : 'Lưu công việc'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B16',
  },
  content: {
    padding: 22,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 25,
  },
  backText: {
    color: '#A78BFA',
    fontSize: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    color: '#9698AE',
    marginTop: 8,
    marginBottom: 20,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#171928',
    borderWidth: 1,
    borderColor: '#303249',
    color: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
  },
  textarea: {
    minHeight: 130,
    textAlignVertical: 'top',
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  option: {
    backgroundColor: '#171928',
    borderRadius: 13,
    paddingVertical: 13,
    paddingHorizontal: 20,
  },
  selected: {
    backgroundColor: '#7C3AED',
  },
  optionText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  save: {
    backgroundColor: '#7C3AED',
    borderRadius: 18,
    padding: 18,
    marginTop: 35,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});