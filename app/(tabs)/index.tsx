import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useHabitStore } from '@/stores/habit-store';
import { getTodayString } from '@/utils/date';

export default function TodayScreen() {
  const router = useRouter();
  const habits = useHabitStore((state) => state.habits);
  const logs = useHabitStore((state) => state.logs);
  const incrementHabit = useHabitStore((state) => state.incrementHabit);
  const hasHydrated = useHabitStore((state) => state.hasHydrated);

  const today = getTodayString();

  if (!hasHydrated) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1f6f4a" />
          <Text style={styles.loadingText}>データを読み込み中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>今日の習慣</Text>
        <Pressable style={styles.headerButton} onPress={() => router.push('/habits')}>
          <Text style={styles.headerButtonText}>追加</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {habits.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>まだ習慣がありません</Text>
            <Text style={styles.emptyText}>右上の「追加」から習慣を登録しましょう。</Text>
          </View>
        ) : (
          habits.map((habit) => {
            const count = logs[today]?.counts[habit.id] ?? 0;
            const achieved = count >= habit.targetPerDay;
            return (
              <View key={habit.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{habit.name}</Text>
                  <Pressable
                    style={styles.incrementButton}
                    onPress={() => incrementHabit(habit.id, today)}>
                    <Text style={styles.incrementButtonText}>＋</Text>
                  </Pressable>
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.progressText}>
                    {count}/{habit.targetPerDay}
                  </Text>
                  {achieved ? (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>達成</Text>
                    </View>
                  ) : (
                    <Text style={styles.badgePlaceholder}>未達成</Text>
                  )}
                </View>
              </View>
            );
          })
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: '#4b4b4b',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f1f1f',
  },
  headerButton: {
    backgroundColor: '#1f6f4a',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },
  headerButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
    gap: 12,
  },
  emptyState: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#ececec',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#2c2c2c',
  },
  emptyText: {
    fontSize: 14,
    color: '#666666',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ececec',
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1f1f1f',
  },
  incrementButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1f6f4a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  incrementButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: 15,
    color: '#2e2e2e',
  },
  badge: {
    backgroundColor: '#1f6f4a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  badgePlaceholder: {
    fontSize: 12,
    color: '#9b9b9b',
  },
});
