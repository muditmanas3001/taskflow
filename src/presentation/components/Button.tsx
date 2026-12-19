import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../../core/theme';

interface Props {
  label: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'ghost';
}

export default function Button({ label, onPress, loading, variant = 'primary' }: Props) {
  const ghost = variant === 'ghost';
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      style={({ pressed }) => [styles.base, ghost ? styles.ghost : styles.primary, pressed && { opacity: 0.85 }]}
    >
      {loading ? (
        <ActivityIndicator color={ghost ? colors.primary : '#fff'} />
      ) : (
        <Text style={[styles.label, ghost && { color: colors.primary }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { height: 52, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: colors.primary },
  ghost: { backgroundColor: 'transparent' },
  label: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
