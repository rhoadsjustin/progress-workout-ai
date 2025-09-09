import { Tabs } from 'expo-router';
import 'react-native-worklets-core';
import { StoreProvider } from '../lib/store';

/**
 * Root layout defines the tab navigation for the app.  
 * We use `expo-router`'s `<Tabs>` component to automatically handle the
 * bottom tab bar and screen switching.  Each child screen corresponds
 * to a file in the `app/` directory.  See the README for more details.
 */
export default function RootLayout() {
  return (
    <StoreProvider>
      <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
        }}
      />
      <Tabs.Screen
        name="plan"
        options={{
          title: 'Program',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
        }}
      />
    </Tabs>
    </StoreProvider>
  );
}