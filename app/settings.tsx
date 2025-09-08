import { View, Text, StyleSheet, Switch } from 'react-native';
import { useState } from 'react';

/**
 * Settings page allows the user to configure application preferences.
 * Here we include a placeholder for opting into on‑device processing.
 */
export default function SettingsPage() {
  const [onDevice, setOnDevice] = useState(true);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Process photos on device</Text>
        <Switch value={onDevice} onValueChange={setOnDevice} />
      </View>
      <Text style={styles.paragraph}>
        When enabled, your photos will be analysed locally using the
        device’s compute capabilities. You can change this option at any time.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  label: {
    fontSize: 16,
    flex: 1,
  },
  paragraph: {
    fontSize: 14,
    color: '#666',
  },
});