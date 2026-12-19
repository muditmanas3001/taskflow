import React, { useMemo } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import { filterAndSortTasks } from '../../domain/usecases/taskUseCases';
import TaskItem from '../components/TaskItem';
import FilterBar from '../components/FilterBar';
import { colors, radius, spacing } from '../../core/theme';
import { greeting } from '../../utils/date';

export default function TaskListScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Tasks'>) {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();
  const { tasks, filters, loading, error, setFilters, toggle, remove } = useTaskStore();

  const visible = useMemo(() => filterAndSortTasks(tasks, filters), [tasks, filters]);
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const filtering = filters.status !== 'all' || filters.priority !== 'all';
  const firstName = (user?.name ?? '').split(' ')[0] || 'there';

  const confirmDelete = (id: string, title: string) =>
    Alert.alert('Delete task?', `“${title}” will be removed permanently.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => remove(id) },
    ]);

  const confirmLogout = () =>
    Alert.alert('Log out?', user?.email ?? '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', onPress: () => logout() },
    ]);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.topRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{firstName.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>{greeting()},</Text>
            <Text style={styles.name} numberOfLines={1}>
              {firstName}
            </Text>
          </View>
          <Pressable onPress={confirmLogout} hitSlop={10} accessibilityLabel="Log out" style={styles.logout}>
            <Ionicons name="log-out-outline" size={22} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.progressRow}>
          <Text style={styles.progressText}>
            {total === 0 ? 'Add your first task to get started' : `${done} of ${total} tasks done`}
          </Text>
          {total > 0 && <Text style={styles.progressPct}>{pct}%</Text>}
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${pct}%` }]} />
        </View>
      </View>

      <View style={{ height: spacing.md }} />
      <FilterBar filters={filters} onChange={setFilters} />

      {!!error && (
        <View style={styles.error}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {loading ? (
        <ActivityIndicator style={{ marginTop: spacing.xl }} color={colors.primary} />
      ) : (
        <FlatList
          data={visible}
          keyExtractor={(t) => t.id}
          contentContainerStyle={{ padding: spacing.md, paddingBottom: 110, flexGrow: 1 }}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onPress={() => navigation.navigate('TaskForm', { taskId: item.id })}
              onToggle={() => toggle(item)}
              onDelete={() => confirmDelete(item.id, item.title)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Ionicons name={filtering ? 'funnel-outline' : 'clipboard-outline'} size={34} color={colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>{filtering ? 'No tasks match these filters' : 'No tasks yet'}</Text>
              <Text style={styles.emptySub}>
                {filtering ? 'Change the filters to see more.' : 'Tap “New task” to add your first gig deadline.'}
              </Text>
            </View>
          }
        />
      )}

      <Pressable
        onPress={() => navigation.navigate('TaskForm')}
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.9 }]}
        accessibilityRole="button"
      >
        <Ionicons name="add" size={24} color={colors.deep} />
        <Text style={styles.fabText}>New task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    backgroundColor: colors.deep,
    paddingHorizontal: spacing.md + 4,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md - 2,
  },
  avatarText: { fontSize: 20, fontWeight: '800', color: colors.deep },
  hello: { fontSize: 14, color: 'rgba(255,255,255,0.75)' },
  name: { fontSize: 26, fontWeight: '800', color: '#fff' },
  logout: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  progressText: { fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: '500' },
  progressPct: { fontSize: 14, color: colors.accent, fontWeight: '800' },
  track: { height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4, backgroundColor: colors.accent },
  error: { backgroundColor: colors.dangerSoft, marginHorizontal: spacing.md, padding: spacing.md - 2, borderRadius: radius.md },
  errorText: { color: colors.danger, fontSize: 14 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.ink, marginTop: spacing.md },
  emptySub: { fontSize: 15, color: colors.muted, textAlign: 'center', marginTop: spacing.xs },
  fab: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: spacing.md + 6,
    borderRadius: radius.pill,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  fabText: { color: colors.deep, fontSize: 16, fontWeight: '800', marginLeft: 6 },
});
