import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PhotoFeatures, UserGoal, SessionItem } from './data/models';

const STORAGE_KEY = 'progress_workout_store_v1';

interface PhotoMeta {
  ts: number;
  uri: string;
  features: PhotoFeatures;
}

interface ProgramBlock {
  start: string; // ISO date
  sessions: SessionItem[][];
}

interface StoreData {
  photo?: PhotoMeta;
  goal?: UserGoal;
  program?: ProgramBlock;
}

interface StoreContextType {
  data: StoreData;
  savePhotoMeta(meta: PhotoMeta): Promise<void>;
  saveGoal(goal: UserGoal): Promise<void>;
  saveProgram(block: ProgramBlock): Promise<void>;
}

const StoreContext = createContext<StoreContextType>({
  data: {},
  savePhotoMeta: async () => {},
  saveGoal: async () => {},
  saveProgram: async () => {},
});

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StoreData>({});

  useEffect(() => {
    (async () => {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) setData(JSON.parse(json));
    })();
  }, []);

  const persist = async (next: StoreData) => {
    setData(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const savePhotoMeta = async (meta: PhotoMeta) => persist({ ...data, photo: meta });
  const saveGoal = async (goal: UserGoal) => persist({ ...data, goal });
  const saveProgram = async (block: ProgramBlock) => persist({ ...data, program: block });

  return (
    <StoreContext.Provider value={{ data, savePhotoMeta, saveGoal, saveProgram }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}

export function useCurrentProgram(): SessionItem[] {
  const { data } = useStore();
  if (!data.program) return [];
  const start = new Date(data.program.start);
  const today = new Date();
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const index = diff % data.program.sessions.length;
  return data.program.sessions[index] || [];
}
