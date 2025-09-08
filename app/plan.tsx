import { View, Text, StyleSheet, ScrollView } from 'react-native';

/**
 * The plan page displays a summary of the current training block.
 * In a future iteration this will be populated with data from the
 * program generator. For now it simply describes the purpose of
 * the screen.
 */
export default function PlanPage() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Program</Text>
      <Text style={styles.paragraph}>
        A personalised program will appear here. It will outline sets,
        reps and rest times for each week of your training block, as
        well as cardio recommendations and mobility work. Return here
        any time to review your current block and upcoming sessions.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
  },
});