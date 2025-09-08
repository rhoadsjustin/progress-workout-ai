import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * The progress screen prompts the user to capture a new progress photo and
 * view historical measurements.  A button navigates to the capture guide.
 */
export default function ProgressPage() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Progress</Text>
      <Text style={styles.paragraph}>
        Take a full‑body photo to track your physique over time. Photos are
        processed on device and never leave your phone unless you choose to
        sync them.
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/capture/guide')}
      >
        <Text style={styles.buttonText}>Capture New Photo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#0a84ff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});