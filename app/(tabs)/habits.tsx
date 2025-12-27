import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Habit, useHabitStore } from '@/stores/habit-store';

type FormState = {
  name: string;
  target: string;
  error: string | null;
};

const initialForm: FormState = {
  name: '',
  target: '1',
  error: null,
};

export default function HabitsScreen() {
  const habits = useHabitStore((state) => state.habits);
  const addHabit = useHabitStore((state) => state.addHabit);
  const updateHabit = useHabitStore((state) => state.updateHabit);
  const deleteHabit = useHabitStore((state) => state.deleteHabit);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(initialForm);

  const handleEdit = (habit: Habit) => {
    setEditingId(habit.id);
    setForm({
      name: habit.name,
      target: String(habit.targetPerDay),
      error: null,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const validate = () => {
    if (!form.name.trim()) {
      setForm((prev) => ({ ...prev, error: '習慣名を入力してください。' }));
      return false;
    }
    const targetNumber = Number(form.target);
    if (!Number.isInteger(targetNumber) || targetNumber < 1 || targetNumber > 10) {
      setForm((prev) => ({ ...prev, error: '目標回数は1〜10で入力してください。' }));
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) {
      return;
    }
    const targetNumber = Number(form.target);
    if (editingId) {
      updateHabit(editingId, { name: form.name, targetPerDay: targetNumber });
    } else {
      addHabit(form.name, targetNumber);
    }
    resetForm();
  };

  const confirmDelete = (habitId: string) => {
    Alert.alert('削除確認', 'この習慣を削除しますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: () => deleteHabit(habitId),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>習慣の管理</Text>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>{editingId ? '習慣を編集' : '新しい習慣を追加'}</Text>
          <Text style={styles.label}>習慣名</Text>
          <TextInput
            style={styles.input}
            placeholder="例: 水を飲む"
            value={form.name}
            onChangeText={(text) => setForm((prev) => ({ ...prev, name: text, error: null }))}
          />

          <Text style={styles.label}>目標回数 (1〜10)</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            value={form.target}
            onChangeText={(text) => setForm((prev) => ({ ...prev, target: text, error: null }))}
          />

          {form.error ? <Text style={styles.errorText}>{form.error}</Text> : null}

          <View style={styles.formActions}>
            <Pressable style={styles.primaryButton} onPress={handleSubmit}>
              <Text style={styles.primaryButtonText}>{editingId ? '更新' : '追加'}</Text>
            </Pressable>
            {editingId ? (
              <Pressable style={styles.secondaryButton} onPress={resetForm}>
                <Text style={styles.secondaryButtonText}>キャンセル</Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>登録済みの習慣</Text>
          <Text style={styles.countText}>{habits.length}件</Text>
        </View>

        {habits.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>まだ習慣が登録されていません。</Text>
          </View>
        ) : (
          habits.map((habit) => (
            <View key={habit.id} style={styles.listItem}>
              <View style={styles.listInfo}>
                <Text style={styles.listTitle}>{habit.name}</Text>
                <Text style={styles.listSubText}>目標: {habit.targetPerDay} 回/日</Text>
              </View>
              <View style={styles.listActions}>
                <Pressable style={styles.listButton} onPress={() => handleEdit(habit)}>
                  <Text style={styles.listButtonText}>編集</Text>
                </Pressable>
                <Pressable
                  style={[styles.listButton, styles.deleteButton]}
                  onPress={() => confirmDelete(habit.id)}>
                  <Text style={[styles.listButtonText, styles.deleteButtonText]}>削除</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f6f2',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f1f1f',
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#ececec',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c2c2c',
  },
  label: {
    fontSize: 13,
    color: '#555555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  errorText: {
    color: '#c1121f',
    fontSize: 13,
  },
  formActions: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#1f6f4a',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#f1f1f1',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  secondaryButtonText: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '600',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countText: {
    fontSize: 12,
    color: '#666666',
  },
  emptyState: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ececec',
  },
  emptyText: {
    fontSize: 14,
    color: '#666666',
  },
  listItem: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ececec',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  listInfo: {
    flex: 1,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f1f1f',
  },
  listSubText: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
  },
  listActions: {
    flexDirection: 'row',
    gap: 8,
  },
  listButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#f1f1f1',
  },
  listButtonText: {
    fontSize: 12,
    color: '#333333',
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#ffe8e8',
  },
  deleteButtonText: {
    color: '#c1121f',
  },
});
