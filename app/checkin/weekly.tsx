import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

/**
 * The weekly check‑in screen collects subjective readiness and adherence.
 * It would also ask the user to upload a new progress photo.  For now
 * we just display a placeholder with a button to return to Today.
 */
export default function WeeklyCheckIn() {
  const [readiness, setReadiness] = useState<number>(3);
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weekly Check‑In</Text>
      <Text style={styles.paragraph}>
        How ready do you feel to train this week? (1–5)
      </Text>
      <View style={styles.scale}>
        {[1, 2, 3, 4, 5].map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.circle, readiness === n && styles.circleActive]}
            onPress={() => setReadiness(n)}
          >
            <Text style={[styles.circleText, readiness === n && styles.circleTextActive]}> {n} </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          // In a real app we would save the check‑in data here.
          router.replace('/');
        }}
      >
        <Text style={styles.buttonText}>Submit</Text>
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
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  scale: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#aaa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    backgroundColor: '#0a84ff',
    borderColor: '#0a84ff',
  },
  circleText: {
    color: '#333',
  },
  circleTextActive: {
    color: '#fff',
  },
  button: {
    backgroundColor: '#0a84ff',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});