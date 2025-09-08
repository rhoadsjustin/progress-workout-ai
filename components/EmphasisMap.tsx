import { View, Text, StyleSheet } from 'react-native';
import type { EmphasisVector, Muscle } from '../lib/data/models';

interface Props {
  emphasis: EmphasisVector;
}

/**
 * Renders a simple list of muscles that should receive extra attention
 * based on the photo analysis. In the future you could replace this
 * component with a visual front/back anatomy map highlighting muscle
 * groups according to their emphasis scores.
 */
export default function EmphasisMap({ emphasis }: Props) {
  const entries: [Muscle, number][] = Object.entries(emphasis) as any;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emphasis Suggestions</Text>
      {entries.length === 0 && (
        <Text style={styles.paragraph}>No muscle imbalances detected.</Text>
      )}
      {entries.map(([muscle, score]) => (
        <View key={muscle} style={styles.row}>
          <Text style={styles.label}>{muscle.replace(/_/g, ' ')}</Text>
          <Text style={styles.value}>{(score * 100).toFixed(0)}%</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#666',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  label: {
    fontSize: 14,
    textTransform: 'capitalize',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
});