import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/presentation/navigation/RootNavigator';
import { useAuthStore } from './src/presentation/store/authStore';
import { useTaskStore } from './src/presentation/store/taskStore';

export default function App() {
  const init = useAuthStore((s) => s.init);
  const user = useAuthStore((s) => s.user);
  const startTasks = useTaskStore((s) => s.start);
  const stopTasks = useTaskStore((s) => s.stop);

  // Listen for login/logout (Firebase remembers the session between app launches).
  useEffect(() => init(), [init]);

  // Start/stop the live task feed whenever the signed-in user changes.
  useEffect(() => {
    if (user) startTasks(user.uid);
    else stopTasks();
    return () => stopTasks();
  }, [user?.uid]);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
