import { DarkTheme, DefaultTheme, ThemeProvider, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useColorScheme, ActivityIndicator, View, StyleSheet } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import LoginScreen from '@/components/auth/LoginScreen';
import SignupScreen from '@/components/auth/SignupScreen';
import ForgotPasswordScreen from '@/components/auth/ForgotPasswordScreen';
import { authHelper } from '@/lib/auth';
import { Colors } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === 'unspecified' || !colorScheme ? 'light' : colorScheme];
  
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [authScreen, setAuthScreen] = useState<'login' | 'signup' | 'forgot-password'>('login');

  useEffect(() => {
    // Get initial custom session
    authHelper.getSession().then((sess) => {
      setSession(sess);
      setLoading(false);
      SplashScreen.hideAsync().catch(() => {});
    });

    // Listen for custom auth state changes
    const unsubscribe = authHelper.subscribe((sess) => {
      setSession(sess);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.text} />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      {session ? (
        <Stack screenOptions={{ headerShown: false }} />
      ) : (
        <>
          {authScreen === 'login' && (
            <LoginScreen
              onNavigateToSignup={() => setAuthScreen('signup')}
              onNavigateToForgotPassword={() => setAuthScreen('forgot-password')}
            />
          )}
          {authScreen === 'signup' && (
            <SignupScreen onNavigateToLogin={() => setAuthScreen('login')} />
          )}
          {authScreen === 'forgot-password' && (
            <ForgotPasswordScreen onNavigateToLogin={() => setAuthScreen('login')} />
          )}
        </>
      )}
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
