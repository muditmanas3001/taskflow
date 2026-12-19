import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';
import Input from '../components/Input';
import Button from '../components/Button';
import { colors, radius, spacing } from '../../core/theme';

export default function RegisterScreen(_: NativeStackScreenProps<RootStackParamList, 'Register'>) {
  const { register, busy, error, clearError } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  useEffect(() => clearError, []);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Create your account</Text>
        <Text style={styles.sub}>Keep every gig and deadline in one place.</Text>

        {!!error && (
          <View style={styles.error}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Input label="Full name" value={name} onChangeText={setName} autoCapitalize="words" autoComplete="name" placeholder="e.g. Ravi Kumar" maxLength={50} />
        <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" placeholder="you@example.com" />
        <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="At least 6 characters" />
        <Input label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry placeholder="Repeat your password" />

        <Button label="Sign up" onPress={() => register(name, email, password, confirm)} loading={busy} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  heading: { fontSize: 30, fontWeight: '800', color: colors.ink },
  sub: { fontSize: 16, color: colors.muted, marginTop: spacing.xs, marginBottom: spacing.lg },
  error: { backgroundColor: colors.dangerSoft, padding: spacing.md - 2, borderRadius: radius.md, marginBottom: spacing.md },
  errorText: { color: colors.danger, fontSize: 14, fontWeight: '500' },
});
