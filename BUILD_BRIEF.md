# Progress Workout AI — Build Brief (MVP)

## Purpose

Build an Expo/TypeScript mobile app that:

1. lets a user capture/upload a **progress photo**,
2. lets the user **pick muscles to grow** and choose **fat-loss / recomp / gain**,
3. **generates a weekly program** (sets/reps/RIR, rest, swaps) using rules + LLM text,
4. provides a **“Today” session** player, and
5. supports **weekly check-ins** to adapt volume over time.

> Note on physiology: the app should not claim spot fat-reduction; it biases training volume to target muscles and prescribes global fat-loss strategies (cardio/time-in-zone, nutrition tips).

---

## Tech & Versions

* **Runtime**: React Native via **Expo Router** + TypeScript
* **Camera**: `react-native-vision-camera@4.7.2` (frame processors later)
* **Worklets engine**: `react-native-worklets-core@^1.6.2`
* **Animations**: `react-native-reanimated@^4.1.0`
* **Expo (scaffold)**: currently set to `expo@^50` / `react-native@0.73` in the starter.

  * ⚠ **Compatibility note**: Reanimated 4 officially targets New Architecture and the latest RN versions. If Expo SDK complains, either:

    * use `expo install react-native-reanimated` to pin a compatible version, or
    * upgrade the project to a newer Expo SDK (recommended) and keep Reanimated 4.
* **State/Storage (MVP)**: in-memory + simple local JSON (can swap to SQLite/op-sqlite later).
* **Optional backend**: none for MVP. (Future: Firebase/Supabase.)

---

## Repo Layout (current scaffold)

```
progress-workout-app/
  app/
    _layout.tsx          // Tabs: Today, Progress, Plan, Settings
    index.tsx            // Today: renders current session items
    progress.tsx         // Progress photo entry/check-ins
    plan.tsx             // Program overview placeholder
    settings.tsx         // Preferences (on-device processing toggle)
    capture/
      guide.tsx          // Pose guidance placeholder
      review.tsx         // Review/confirm capture placeholder
    goals/
      select-areas.tsx   // Multi-select muscle priorities
    checkin/
      weekly.tsx         // Weekly readiness/adherence placeholder
  components/
    PoseOverlay.tsx
    EmphasisMap.tsx
    SessionCard.tsx
  lib/
    ai/
      analyzePhoto.ts    // stub: returns features/emphasis
      buildProgram.ts    // allocateVolume + stub week plan builder
    data/
      models.ts          // types: Muscle, PhotoFeatures, UserGoal, SessionItem
      exercises.ts       // small seed exercise library
  package.json
  babel.config.js
  tsconfig.json
  README.md
```

---

## Current Key Files (what’s already in place)

### `package.json` (deps)

```json
{
  "dependencies": {
    "expo": "^50.0.0",
    "expo-router": "^3.0.0",
    "expo-constants": "^15.0.0",
    "expo-camera": "^15.0.0",
    "react": "18.2.0",
    "react-native": "0.73.0",
    "react-native-vision-camera": "4.7.2",
    "react-native-worklets-core": "^1.6.2",
    "react-native-reanimated": "^4.1.0"
  },
  "devDependencies": { "typescript": "^5.3.0" }
}
```

### `babel.config.js`

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin',        // keep last
      ['react-native-worklets-core/plugin'],   // frame processors later
    ],
  };
};
```

### Types (`lib/data/models.ts`)

* `Muscle` union (chest, back, lats, delts_front/side/rear, biceps, triceps, forearms, glutes, quads, hamstrings, calves, core)
* `EmphasisVector = Partial<Record<Muscle, number>>`
* `PhotoFeatures` (ratios, posture flags, emphasis)
* `UserGoal` (goalType: fat_loss | recomp | gain; primaryMuscles[]; daysPerWeek; minutesPerSession; equipment[]; trainingAge)
* `SessionItem` (exerciseId, sets, reps, rir, tempo?, restSec, notes?)

### Exercise seed (`lib/data/exercises.ts`)

A small library with primaries/secondaries and swap options (e.g., back squat, RDL, lat pulldown, OHP, hip thrust, incline DB press, row cable).

### AI stubs

* `analyzePhoto.ts`: returns dummy `PhotoFeatures` (silhouette ratios, posture flags, emphasis vector).
* `buildProgram.ts`: `allocateVolume` + stub week plan builder.

### UI

* Tabs + pages wired with Expo Router.
* `goals/select-areas.tsx` multi-select for priorities.
* `components/SessionCard.tsx` renders items with swaps placeholder.

---

## What Codex Should Do Next (task breakdown)

### A. Foundation & Dev Experience

1. **Align Expo SDK & Reanimated**

   * Try `expo install react-native-reanimated` to resolve any SDK-version pinning.
   * If needed, **upgrade to a newer Expo SDK** so Reanimated 4 & VisionCamera 4.7.2 work cleanly under New Architecture.
2. **Permissions**

   * iOS `Info.plist`: `NSCameraUsageDescription`, `NSMicrophoneUsageDescription`.
   * Android `AndroidManifest.xml`: `CAMERA`, `RECORD_AUDIO`.

### B. Camera Capture (no frame processors yet)

1. Replace placeholder in `app/capture/guide.tsx` with VisionCamera usage:

   * request permission: `await Camera.requestCameraPermission()`
   * render `<Camera device={useCameraDevice('back')} isActive photo />`
   * button to take photo → navigate to `review.tsx` with local file URI.
2. In `app/capture/review.tsx`, display image, **blur face** (simple rectangle overlay now; real blur later), save to local cache (or filesystem), then call `analyzePhoto(localUri)` (currently stub).

### C. Photo Analysis (stub → heuristic MVP)

Implement in `lib/ai/analyzePhoto.ts`:

* **Phase 1 (no ML)**:

  * Read image dim; normalize height; sample silhouette widths (shoulder, waist, hips) via very rough crop stripes; compute ratios `shoulderWaist`, `hipWaist`, `thighCalf` (thigh/calf via lower-third stripes).
  * Map simple posture flags by estimating spine/shoulder alignment using bounding box heuristics (placeholder booleans accepted for MVP).
  * Produce **emphasis vector**: e.g., if shoulder:waist < threshold → increase `delts_side`; if hip:waist > threshold → bias `lats`/`upper back`; if APT flag → emphasize `glutes` + `core`.
* **Phase 2 (optional)**: add BlazePose landmarks via a plugin or small local model later.

### D. Goals → Volume Allocation

* Wire `goals/select-areas.tsx` to persist `UserGoal`.
* In `lib/ai/buildProgram.ts`:

  * Use `trainingAge` to set base sets/muscle/week (novice 10; intermediate 12; advanced 14).
  * Add +4 sets for each priority muscle.
  * Add up to +4×(emphasis score) from analysis.
  * Clamp 6..20 sets/week/muscle.
* Return a per-muscle volume map.

### E. Week Plan Builder (turn volume into sessions)

Implement `buildWeekPlan(volume, days)`:

* Constraints:

  * Spread fatigued patterns (e.g., heavy hinge not back-to-back).
  * For prioritized muscles, pick **2–3 movements** across different patterns.
  * Favor compounds early in week; accessories later.
  * Each `SessionItem` includes: `exerciseId`, `sets`, `reps` range (e.g., `8–12`), `rir`, `restSec`.
* Output: `SessionItem[][]` (array of sessions per day).
* Render in `app/index.tsx` (Today) using `SessionCard`.

### F. LLM Write-Up (optional, stub text now)

Create `writeHumanPlan(planStruct, llm)` (already scaffolded) and for now generate readable plan text **without** hitting an LLM (just template strings). Later, swap to on-device or cloud LLM.

**LLM prompt template (when used):**

```
System: You are a certified strength coach. No medical advice or body-fat % claims.
User:
Profile: {age, sex, trainingAge, equipment, injuries?}
Goal: {goalType, primaryMuscles, daysPerWeek, minutesPerSession}
Vision Summary: {posture flags; high-level trends only}
Weekly Volumes (sets/muscle): {table}
Constraints: respect minutes/session and equipment.
Output:
1) 4-week overview with weekly volumes and cardio schedule
2) Week 1 day-by-day sessions (exercise, sets×reps, RIR, rest)
3) Warm-up/mobility tied to posture flags
4) One equipment swap per exercise
```

### G. Check-ins & Adaptation

* `app/checkin/weekly.tsx`: collect adherence %, readiness (1–5), (optional) weight/waist entry.
* Adaptation rules:

  * If adherence ≥ 85% and readiness ≥ 4 → add +2 sets/week to one prioritized muscle next week (cap 20).
  * If readiness ≤ 2 for two consecutive weeks → deload −20% sets next week.
  * If fat-loss goal and no waist/weight trend in 2 weeks → add +10% total cardio minutes.

### H. Data Plumbing (MVP)

* Keep everything in a lightweight `useLocalStore` (or React Context) with JSON load/save to filesystem. Provide simple persistence API:

  * `savePhotoMeta({ ts, uri, features })`
  * `saveGoal(...)`
  * `saveProgram(block)`
  * `saveCheckin(...)`
* Hooks:

  * `useCurrentProgram()` returns current week & today’s session.

---

## Safety, Privacy, UX

* Default **on-device** analysis; never estimate body-fat %.
* Default **face blur** toggle before saving the photo.
* Neutral language (“build plan” instead of “fix body”).
* Accessibility: large pressable controls, voiceover labels, color-blind-safe charts.

---

## Acceptance Criteria (MVP)

1. **Capture & Review**

   * User can grant camera permission, open a live preview, take a photo, see it on review, blur face (basic overlay accepted), and confirm save.

2. **Analysis & Emphasis**

   * After confirming, `analyzePhoto` returns a `PhotoFeatures` object with non-trivial (but heuristic) data: ratios + an `emphasis` vector with at least two non-zero muscles.

3. **Goal Selection**

   * User can select at least 3 primary muscles + goal type (fat_loss/recomp/gain) and training days (3–6).

4. **Plan Generation**

   * `allocateVolume` produces a per-muscle weekly volume table within 6..20 sets.
   * `buildWeekPlan` converts that into `daysPerWeek` sessions with at least 5 `SessionItem`s/day.
   * Today tab lists the current day’s items with sets×reps, RIR, rest seconds, and a visible “Swap” button.

5. **Check-in**

   * Weekly check-in form saves readiness + adherence and triggers a simple adaptation (add/deload sets next week) that is reflected in the following week’s generated plan.

6. **Persistence**

   * Quitting and reopening the app retains the last photo date, goals, and current program in local storage.

---

## Commands & Setup (for Codex to run)

```bash
# install (prefer expo-managed)
npm install
# if on newer SDK, prefer expo install for pinned versions:
# npx expo install react-native-reanimated react-native-vision-camera

# iOS pods if bare or dev client:
cd ios && pod install && cd ..

# start
npm start
# then run on device/simulator as usual
```

**In-code changes to make now:**

* Add `import 'react-native-worklets-core';` once at app entry if frame processors are later enabled.
* Confirm Reanimated plugin is the **last** plugin in `babel.config.js`.
* If Expo SDK complains: update SDK (preferred) or temporarily pin Reanimated to a compatible 3.x via `expo install`.

---

## Small Reference Snippets

**VisionCamera basic usage (drop into `capture/guide.tsx`):**

```tsx
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function CaptureGuide() {
  const device = useCameraDevice('back');
  const [granted, setGranted] = useState(false);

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
      <Camera style={{ flex: 1 }} device={device} isActive photo />
      <TouchableOpacity
        style={{ position: 'absolute', bottom: 40, alignSelf: 'center', padding: 16, backgroundColor: '#111', borderRadius: 12 }}
        onPress={async () => { /* take photo, navigate to review with uri */ }}
      >
        <Text style={{ color: '#fff' }}>Take Photo</Text>
      </TouchableOpacity>
    </View>
  );
}
```

**Volume allocation core (already present, expand as needed):**

```ts
// lib/ai/buildProgram.ts (expand buildWeekPlan)
export function allocateVolume(goal: UserGoal, feats: PhotoFeatures) {
  const base = goal.trainingAge === 'novice' ? 10 : goal.trainingAge === 'intermediate' ? 12 : 14;
  const muscles: Muscle[] = ['chest','back','lats','delts_front','delts_side','delts_rear','biceps','triceps','glutes','quads','hamstrings','calves','core'];
  const volume: Record<Muscle, number> = Object.fromEntries(muscles.map(m => [m, base])) as any;
  goal.primaryMuscles.forEach(m => (volume[m] = Math.min((volume[m] ?? base) + 4, 20)));
  Object.entries(feats.emphasis ?? {}).forEach(([m, v]) => {
    const k = m as Muscle; volume[k] = Math.min(Math.max((volume[k] ?? base) + Math.round(4 * v), 6), 20);
  });
  muscles.forEach(m => (volume[m] = Math.min(Math.max(volume[m], 6), 20)));
  return volume;
}
```

---

## Backlog (post-MVP)

* **Frame processors** (VisionCamera): rep counting, tempo detection, simple segmentation for cleaner ratios.
* **SQLite/op-sqlite** persistence; schema for photos/programs/check-ins.
* **LLM integration** (on-device via Executorch or cloud) for natural language plan write-ups.
* **Anatomy map** UI with heat/bias visualization.
* **Community swaps & ratings** to learn better alternatives per equipment.

---

## How to PR (once local changes are made)

```bash
git checkout -b my-visioncamera-update
git add .
git commit -m "Implement camera capture, heuristic analyzePhoto, volume allocation, week plan builder, and Today view"
git push -u origin my-visioncamera-update
# then, open PR in GitHub UI or:
gh pr create --base main --head my-visioncamera-update \
  --title "MVP: Capture → Analyze → Plan → Today" \
  --body "Implements camera capture, heuristic photo analysis, goal-based volume allocation, week plan builder, and session rendering."
```

---

If you want, I can also spit out **issue cards** (one per task above) ready to paste into GitHub Projects.

