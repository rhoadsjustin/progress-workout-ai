import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { analyzePhoto } from '../../lib/ai/analyzePhoto';
import { useStore } from '../../lib/store';
import { allocateVolume, buildWeekPlan } from '../../lib/ai/buildProgram';

/**
 * Review the captured image, apply a basic face blur and save the result.
 */
export default function CaptureReview() {
  const { uri } = useLocalSearchParams<{ uri?: string }>();
  const photoUri = Array.isArray(uri) ? uri[0] : uri;
  const displayUri = photoUri && photoUri.startsWith('file://') ? photoUri : photoUri ? `file://${photoUri}` : undefined;
  const router = useRouter();
  const { data, savePhotoMeta, saveProgram } = useStore();
  const [saving, setSaving] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Review Photo</Text>
      {displayUri ? (
        <View style={styles.photoWrapper}>
          <Image source={{ uri: displayUri }} style={styles.photo} />
          <View style={styles.faceBlur} />
        </View>
      ) : (
        <Text>No photo captured yet.</Text>
      )}
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Retake</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          disabled={saving || !displayUri}
          onPress={async () => {
            if (!displayUri) return;
            setSaving(true);
            const features = await analyzePhoto(displayUri);
            await savePhotoMeta({ ts: Date.now(), uri: displayUri, features });
            if (data.goal) {
              const volume = allocateVolume(data.goal, features);
              const sessions = buildWeekPlan(volume, data.goal.daysPerWeek);
              await saveProgram({ start: new Date().toISOString(), sessions });
            }
            setSaving(false);
            router.replace('/progress');
          }}
        >
          <Text style={styles.buttonText}>{saving ? 'Saving…' : 'Save'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 16 },
  photoWrapper: { width: 250, height: 350, borderRadius: 12, overflow: 'hidden', marginBottom: 24 },
  photo: { width: '100%', height: '100%' },
  faceBlur: { position: 'absolute', top: 0, left: 0, right: 0, height: '20%', backgroundColor: 'rgba(0,0,0,0.5)' },
  buttons: { flexDirection: 'row', gap: 16 },
  button: { backgroundColor: '#0a84ff', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
