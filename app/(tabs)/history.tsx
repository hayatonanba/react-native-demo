import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useHabitStore } from '@/stores/habit-store';
import { formatDate, getPastDates } from '@/utils/date';

export default function HistoryScreen() {
  const habits = useHabitStore((state) => state.habits);
  const logs = useHabitStore((state) => state.logs);

  const streak = useMemo(() => {
    if (habits.length === 0) {
      return 0;
    }
    const today = new Date();
    let count = 0;
    for (let i = 0; i < 365; i += 1) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateKey = formatDate(checkDate);
      const log = logs[dateKey];
      const isComplete = habits.every(
        (habit) => (log?.counts[habit.id] ?? 0) >= habit.targetPerDay
      );
      if (!isComplete) {
        break;
      }
      count += 1;
    }
    return count;
  }, [habits, logs]);

  const recentDates = getPastDates(7);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>履歴</Text>

        <View style={styles.streakCard}>
          <Text style={styles.sectionTitle}>連続達成日数</Text>
          <Text style={styles.streakValue}>{streak} 日</Text>
          <Text style={styles.streakNote}>全習慣を達成した日が連続した回数です。</Text>
        </View>

        <View style={styles.historyCard}>
          <Text style={styles.sectionTitle}>過去7日間</Text>
          <View style={styles.list}>
            {recentDates.map((date) => {
              const log = logs[date];
              const completed = habits.filter(
                (habit) => (log?.counts[habit.id] ?? 0) >= habit.targetPerDay
              ).length;
              return (
                <View key={date} style={styles.listItem}>
                  <Text style={styles.listDate}>{date}</Text>
                  <Text style={styles.listValue}>
                    {completed}/{habits.length} 習慣達成
                  </Text>
                </View>
              );
            })}
          </View>
          {habits.length === 0 ? (
            <Text style={styles.emptyText}>習慣が未登録のため、達成状況は表示されません。</Text>
          ) : null}
        </View>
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
  streakCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ececec',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c2c2c',
  },
  streakValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f6f4a',
  },
  streakNote: {
    fontSize: 12,
    color: '#666666',
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ececec',
    gap: 12,
  },
  list: {
    gap: 10,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listDate: {
    fontSize: 14,
    color: '#2c2c2c',
  },
  listValue: {
    fontSize: 14,
    color: '#4b4b4b',
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 12,
    color: '#888888',
  },
});
