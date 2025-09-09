import { View, Text, TouchableOpacity } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'expo-router';

/**
 * Displays a live camera preview and allows the user to take a photo.
 * The captured photo path is passed to the review screen.
 */
export default function CaptureGuide() {
  const device = useCameraDevice('back');
  const [granted, setGranted] = useState(false);
  const camera = useRef<Camera>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setGranted(status === 'granted');
    })();
  }, []);

  if (!device) return <Text>Loading camera…</Text>;
  if (!granted) return <Text>Camera permission needed.</Text>;

  return (
    <View style={{ flex: 1 }}>
      <Camera ref={camera} style={{ flex: 1 }} device={device} isActive photo />
      <TouchableOpacity
        style={{ position: 'absolute', bottom: 40, alignSelf: 'center', padding: 16, backgroundColor: '#111', borderRadius: 12 }}
        onPress={async () => {
          const photo = await camera.current?.takePhoto({});
          if (photo?.path) {
            router.push({ pathname: '/capture/review', params: { uri: photo.path } });
          }
        }}
      >
        <Text style={{ color: '#fff' }}>Take Photo</Text>
      </TouchableOpacity>
    </View>
  );
}
