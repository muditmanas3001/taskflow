import React, { useLayoutEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTaskStore } from '../store/taskStore';
import { PRIORITIES, Priority } from '../../domain/entities/Task';
import Input from '../components/Input';
import Button from '../components/Button';
import Chip from '../components/Chip';
import { colors, radius, spacing } from '../../core/theme';
import { formatDate } from '../../utils/date';

export default function TaskFormScreen({ navigation, route }: NativeStackScreenProps<RootStackParamList, 'TaskForm'>) {
  const taskId = route.params?.taskId;
  const existing = useTaskStore((s) => s.tasks.find((t) => t.id === taskId));
  const { create, update } = useTaskStore();

  const [title, setTitle] = useState(existing?.title ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [dueDate, setDueDate] = useState<Date>(existing ? new Date(existing.dueDate) : new Date());
  const [priority, setPriority] = useState<Priority>(existing?.priority ?? 'medium');
  const [showPicker, setShowPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useLayoutEffect(() => {
    navigation.setOptions({ title: taskId ? 'Edit task' : 'New task' });
  }, [navigation, taskId]);

  const save = async () => {
    setError(null);
    if (!title.trim()) return setError('Give the task a title.');
    setSaving(true);
    const input = { title, description, dueDate: dueDate.getTime(), priority };
    const ok = taskId ? await update(taskId, input) : await create(input);
    setSaving(false);
    if (ok) navigation.goBack();
    else setError(useTaskStore.getState().error ?? 'Could not save the task.');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {!!error && (
          <View style={styles.error}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Input label="Title" value={title} onChangeText={setTitle} autoCapitalize="sentences" placeholder="e.g. Deliver 12 parcels in Gaya" maxLength={100} />
        <Input
          label="Description (optional)"
          value={description}
          onChangeText={setDescription}
          autoCapitalize="sentences"
          placeholder="Add notes, address, client name…"
          multiline
          style={{ minHeight: 96, textAlignVertical: 'top' }}
        />

        <Text style={styles.label}>Due date</Text>
        {Platform.OS === 'ios' ? (
          <View style={styles.iosDate}>
            <DateTimePicker value={dueDate} mode="date" display="compact" onChange={(_, d) => d && setDueDate(d)} />
          </View>
        ) : (
          <>
            <Pressable style={styles.dateButton} onPress={() => setShowPicker(true)}>
              <Ionicons name="calendar-outline" size={20} color={colors.primary} />
              <Text style={styles.dateText}>{formatDate(dueDate.getTime())}</Text>
            </Pressable>
            {showPicker && (
              <DateTimePicker
                value={dueDate}
                mode="date"
                display="default"
                onChange={(_, d) => {
                  setShowPicker(false);
                  if (d) setDueDate(d);
                }}
              />
            )}
          </>
        )}

        <Text style={[styles.label, { marginTop: spacing.md }]}>Priority</Text>
        <View style={{ flexDirection: 'row', marginBottom: spacing.lg }}>
          {PRIORITIES.map((p) => (
            <Chip
              key={p}
              label={p.charAt(0).toUpperCase() + p.slice(1)}
              selected={priority === p}
              color={colors.priority[p]}
              onPress={() => setPriority(p)}
            />
          ))}
        </View>

        <Button label={taskId ? 'Save changes' : 'Add task'} onPress={save} loading={saving} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  label: { fontSize: 14, fontWeight: '600', color: colors.ink, marginBottom: spacing.xs + 2 },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md - 2,
  },
  dateText: { fontSize: 16, color: colors.ink, marginLeft: spacing.sm },
  iosDate: { alignItems: 'flex-start' },
  error: { backgroundColor: colors.dangerSoft, padding: spacing.md - 2, borderRadius: radius.md, marginBottom: spacing.md },
  errorText: { color: colors.danger, fontSize: 14, fontWeight: '500' },
});
