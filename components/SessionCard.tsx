import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import type { SessionItem } from '../lib/data/models';
import { EXERCISES } from '../lib/data/exercises';

interface Props {
  item: SessionItem;
}

/**
 * Renders a card representing a single exercise within a session.  
 * It looks up the exercise name from the library and displays sets,
 * reps, RIR and rest. A Swap button is included to illustrate how
 * users could change the exercise to an alternative, although it
 * currently only logs to the console.
 */
export default function SessionCard({ item }: Props) {
  const exercise = EXERCISES.find((e) => e.id === item.exerciseId);
  const name = exercise ? exercise.id.replace(/_/g, ' ') : item.exerciseId;
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <TouchableOpacity
          onPress={() => {
            // In a complete app this would open a swap picker.
            console.log('Swap exercise');
          }}
        >
          <Text style={styles.swap}>Swap</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.detail}>{item.sets} sets × {item.reps} reps @ RIR {item.rir}</Text>
      <Text style={styles.detail}>Rest {item.restSec} seconds</Text>
      {item.notes && <Text style={styles.notes}>{item.notes}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  swap: {
    fontSize: 14,
    color: '#0a84ff',
  },
  detail: {
    fontSize: 14,
    color: '#333',
  },
  notes: {
    marginTop: 4,
    fontSize: 12,
    fontStyle: 'italic',
    color: '#666',
  },
});