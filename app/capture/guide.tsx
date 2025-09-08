import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

/**
 * The capture guide instructs the user on how to pose for a progress photo.
 * This could be enhanced with a live camera feed and overlay using
 * react-native-vision-camera. Once the user is ready they can tap the
 * button to proceed to the review screen.
 */
export default function CaptureGuide() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Capture Guide</Text>
      <Text style={styles.paragraph}>
        Stand with your feet shoulder width apart, arms relaxed at your sides.
        Keep the camera at chest height and ensure your whole body fits
        in the frame. When ready, tap the button below to take a photo.
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/capture/review')}
      >
        <Text style={styles.buttonText}>Take Photo</Text>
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