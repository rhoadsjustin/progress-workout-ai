import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import type { Muscle, UserGoal } from '../../lib/data/models';
import { useStore } from '../../lib/store';
import { allocateVolume, buildWeekPlan } from '../../lib/ai/buildProgram';

/**
 * A list of available muscle groups that the user can prioritise.  
 * Each entry has a key matching the `Muscle` union type and a human
 * friendly label. Feel free to extend this array as the exercise
 * library grows.
 */
const MUSCLES: { key: Muscle; label: string }[] = [
  { key: 'chest', label: 'Chest' },
  { key: 'back', label: 'Upper Back' },
  { key: 'lats', label: 'Lats' },
  { key: 'delts_front', label: 'Front Delts' },
  { key: 'delts_side', label: 'Side Delts' },
  { key: 'delts_rear', label: 'Rear Delts' },
  { key: 'biceps', label: 'Biceps' },
  { key: 'triceps', label: 'Triceps' },
  { key: 'glutes', label: 'Glutes' },
  { key: 'quads', label: 'Quads' },
  { key: 'hamstrings', label: 'Hamstrings' },
  { key: 'calves', label: 'Calves' },
  { key: 'core', label: 'Core' },
];

/**
 * This screen lets users select the muscle groups they want to emphasise
 * in their training. Selected muscles are highlighted. Once the user
 * taps the generate button they are navigated back to the plan page.
 */
export default function SelectAreasPage() {
  const [selected, setSelected] = useState<Muscle[]>([]);
  const [goalType, setGoalType] = useState<'fat_loss' | 'recomp' | 'gain'>('recomp');
  const [days, setDays] = useState(3);
  const router = useRouter();
  const { data, saveGoal, saveProgram } = useStore();

  const toggle = (m: Muscle) => {
    setSelected((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m],
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Select Target Areas</Text>
      <Text style={styles.paragraph}>
        Which muscle groups would you like to prioritise? Tap to select one or more areas. You can change this later.
      </Text>
      <Text style={styles.section}>Goal Type</Text>
      <View style={styles.row}>
        {(['fat_loss', 'recomp', 'gain'] as const).map((t) => {
          const active = goalType === t;
          return (
            <TouchableOpacity key={t} style={[styles.chip, active && styles.chipActive]} onPress={() => setGoalType(t)}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{t.replace('_', ' ')}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={styles.section}>Days per Week</Text>
      <View style={styles.row}>
        {[3, 4, 5, 6].map((n) => {
          const active = days === n;
          return (
            <TouchableOpacity key={n} style={[styles.chip, active && styles.chipActive]} onPress={() => setDays(n)}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{n}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.grid}>
        {MUSCLES.map(({ key, label }) => {
          const active = selected.includes(key);
          return (
            <TouchableOpacity
              key={key}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => toggle(key)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity
        style={styles.submitButton}
        onPress={async () => {
          const goal: UserGoal = {
            goalType,
            primaryMuscles: selected,
            daysPerWeek: days,
            minutesPerSession: 60,
            equipment: [],
            trainingAge: 'novice',
          };
          await saveGoal(goal);
          if (data.photo) {
            const volume = allocateVolume(goal, data.photo.features);
            const sessions = buildWeekPlan(volume, goal.daysPerWeek);
            await saveProgram({ start: new Date().toISOString(), sessions });
          }
          router.replace('/plan');
        }}
        disabled={selected.length === 0}
      >
        <Text style={styles.submitText}>Generate Plan</Text>
      </TouchableOpacity>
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
    marginBottom: 16,
  },
  section: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 8,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  chipActive: {
    backgroundColor: '#0a84ff',
    borderColor: '#0a84ff',
  },
  chipText: {
    fontSize: 14,
    color: '#333',
  },
  chipTextActive: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#0a84ff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});