import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task } from '../../domain/entities/Task';
import { colors, radius, spacing } from '../../core/theme';
import { formatDue, isOverdue } from '../../utils/date';

interface Props {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
  onDelete: () => void;
}

export default function TaskItem({ task, onPress, onToggle, onDelete }: Props) {
  const overdue = isOverdue(task.dueDate, task.completed);
  const pColor = colors.priority[task.priority];

  return (
    <Pressable onPress={onPress} style={[styles.card, { borderLeftColor: pColor }]} accessibilityLabel={`Edit task ${task.title}`}>
      <Pressable
        onPress={onToggle}
        hitSlop={12}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        style={styles.check}
      >
        <Ionicons
          name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={task.completed ? colors.primary : colors.muted}
        />
      </Pressable>

      <View style={{ flex: 1 }}>
        <Text style={[styles.title, task.completed && styles.done]} numberOfLines={1}>
          {task.title}
        </Text>
        {!!task.description && (
          <Text style={styles.desc} numberOfLines={2}>
            {task.description}
          </Text>
        )}
        <View style={styles.meta}>
          <Ionicons name="calendar-outline" size={14} color={overdue ? colors.danger : colors.muted} />
          <Text style={[styles.metaText, overdue && { color: colors.danger, fontWeight: '600' }]}>
            {overdue ? 'Overdue · ' : ''}
            {formatDue(task.dueDate)}
          </Text>
          <View style={[styles.badge, { backgroundColor: pColor + '22' }]}>
            <Text style={[styles.badgeText, { color: pColor }]}>{task.priority}</Text>
          </View>
        </View>
      </View>

      <Pressable onPress={onDelete} hitSlop={12} accessibilityLabel="Delete task" style={{ padding: spacing.xs }}>
        <Ionicons name="trash-outline" size={20} color={colors.muted} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: spacing.md,
    paddingRight: spacing.md,
    paddingLeft: spacing.md,
    marginBottom: spacing.sm + 4,
    borderLeftWidth: 5, // the coloured edge shows priority at a glance
    shadowColor: '#0F2A2B',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  check: { marginRight: spacing.md - 4 },
  title: { fontSize: 16, fontWeight: '600', color: colors.ink },
  done: { textDecorationLine: 'line-through', color: colors.muted },
  desc: { fontSize: 14, color: colors.muted, marginTop: 2 },
  meta: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  metaText: { fontSize: 13, color: colors.muted, marginLeft: 4, marginRight: spacing.sm },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.pill },
  badgeText: { fontSize: 12, fontWeight: '700' },
});
