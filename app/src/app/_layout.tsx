import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FavoritesProvider } from '@/lib/favorites';
import { colors, mono } from '@/theme';

// Back to the page before (or home, when a page was opened directly, e.g. from a link on the web).
function BackButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Back"
      hitSlop={12}
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      style={{ paddingRight: 12 }}
    >
      <Text style={{ fontFamily: mono, fontSize: 16, color: colors.green }}>{'< back'}</Text>
    </Pressable>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.bg },
            headerShadowVisible: false,
            headerTintColor: colors.green,
            headerTitleStyle: { fontFamily: mono, color: colors.green },
            contentStyle: { backgroundColor: colors.bg },
            headerLeft: () => <BackButton />,
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="topic/[id]" options={{ title: '' }} />
          <Stack.Screen name="item/[id]" options={{ title: '' }} />
          <Stack.Screen name="favorites" options={{ title: 'favorites' }} />
        </Stack>
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}
