# Progress Workout App

This repository contains the starter code for a fitness application built with **Expo Router** and **TypeScript**.  
The goal of the app is to allow users to upload progress photos and specify the muscle groups they want to develop or areas they'd like to lean out.  
Using on‑device computer vision and simple heuristics, the app will highlight imbalances in the user's physique and allocate more training volume toward their selected goals.  
The plan generator uses a small rules engine combined with a large language model (LLM) to produce weekly workout plans with sets, reps, rest times, and suggested swaps.

## Structure

```
progress-workout-app/
├── app/                  # Expo Router pages
│   ├── _layout.tsx       # Tab configuration
│   ├── index.tsx         # Today/Session page
│   ├── progress.tsx      # Photo upload and progress tracking
│   ├── plan.tsx          # Program overview
│   ├── settings.tsx      # App settings
│   ├── capture/          # Screens for taking and reviewing photos
│   ├── goals/            # Selecting muscle groups and goals
│   └── checkin/          # Weekly check‑ins
├── lib/                  # Business logic and data models
│   ├── ai/               # Computer vision & program generation
│   └── data/
│       ├── models.ts     # TypeScript interfaces
│       └── exercises.ts  # Exercise library
├── components/           # Reusable UI components
├── package.json          # Project metadata and dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project overview (this file)
```

## Getting Started

> ⚠️ **Note:** This repository is only a scaffold. Dependencies are listed but not installed.  
> After cloning the repository and installing Node.js, run the following commands to install dependencies and start the development server:

```bash
cd progress-workout-app
npm install
npm start
```

The project uses the [Expo Router](https://expo.github.io/router/docs/) and assumes that you have the Expo CLI installed globally (`npm install -g expo-cli`).

## Next Steps

The pages and components provided here are mostly placeholders.  
They illustrate how to wire up navigation, state hooks, and basic form elements.  
To build a fully functional MVP you should:

1. Implement the computer vision logic inside `lib/ai/analyzePhoto.ts` using [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/) or a native module like [react-native-vision-camera](https://mrousavy.com/react-native-vision-camera/).
2. Flesh out the program generator in `lib/ai/buildProgram.ts` by translating the volume allocation into weekly sessions and using an LLM (if available) to write human‑readable plans.
3. Connect the goal selection UI (`app/goals/select-areas.tsx`) with the generated plan.
4. Persist user data using a backend or local database (e.g. SQLite).

Feel free to customise and extend the structure to suit your needs.