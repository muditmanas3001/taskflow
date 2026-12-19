import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Chip from './Chip';
import { colors, spacing } from '../../core/theme';
import { PriorityFilter, StatusFilter, TaskFilters } from '../../domain/usecases/taskUseCases';

const STATUS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'incomplete', label: 'To do' },
  { value: 'completed', label: 'Done' },
];
const PRIORITY: { value: PriorityFilter; label: string; color?: string }[] = [
  { value: 'all', label: 'Any priority' },
  { value: 'high', label: 'High', color: colors.priority.high },
  { value: 'medium', label: 'Medium', color: colors.priority.medium },
  { value: 'low', label: 'Low', color: colors.priority.low },
];

interface Props {
  filters: TaskFilters;
  onChange: (f: Partial<TaskFilters>) => void;
}

export default function FilterBar({ filters, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Text style={styles.group}>Status</Text>
        {STATUS.map((s) => (
          <Chip key={s.value} label={s.label} selected={filters.status === s.value} onPress={() => onChange({ status: s.value })} />
        ))}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Text style={styles.group}>Priority</Text>
        {PRIORITY.map((p) => (
          <Chip
            key={p.value}
            label={p.label}
            color={p.color}
            selected={filters.priority === p.value}
            onPress={() => onChange({ priority: p.value })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingBottom: spacing.sm },
  row: { paddingHorizontal: spacing.md, paddingVertical: 4, alignItems: 'center' },
  group: { width: 64, fontSize: 13, color: colors.muted, fontWeight: '600' },
});
