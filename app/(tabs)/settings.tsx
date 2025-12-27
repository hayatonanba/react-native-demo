import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useHabitStore } from '@/stores/habit-store';

export default function SettingsScreen() {
  const resetAll = useHabitStore((state) => state.resetAll);

  const handleReset = () => {
    Alert.alert('確認', '全データを初期化しますか？この操作は元に戻せません。', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '初期化',
        style: 'destructive',
        onPress: () => resetAll(),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>設定</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>データ管理</Text>
          <Text style={styles.description}>
            すべての習慣と履歴データを削除します。元に戻せません。
          </Text>
          <Pressable style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>全データ初期化</Text>
          </Pressable>
        </View>
      </View>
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
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f1f1f',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ececec',
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c2c2c',
  },
  description: {
    fontSize: 13,
    color: '#666666',
  },
  resetButton: {
    backgroundColor: '#c1121f',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});
