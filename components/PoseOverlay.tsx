import { View, StyleSheet } from 'react-native';

/**
 * PoseOverlay renders a simple overlay used during photo capture
 * to align the user’s body within the frame.  In a real implementation
 * you might draw lines or shapes corresponding to the desired pose
 * using an SVG library or canvas. For now it is an empty view.
 */
export default function PoseOverlay() {
  return <View pointerEvents="none" style={styles.overlay} />;
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderStyle: 'dashed',
  },
});