import AsyncStorage from "@react-native-async-storage/async-storage";
import { localDateKey } from "./date";

const KEY_PREFIX = "pauses:";

export async function getPausesToday(): Promise<number> {
  const key = KEY_PREFIX + localDateKey();
  const raw = await AsyncStorage.getItem(key);
  return raw ? parseInt(raw, 10) || 0 : 0;
}

export async function addPauseToday(): Promise<number> {
  const key = KEY_PREFIX + localDateKey();
  const current = await getPausesToday();
  const next = current + 1;
  await AsyncStorage.setItem(key, String(next));
  return next;
}

const REFLECT_PREFIX = "reflections:";

export type ReflectionResult = "continue" | "notNow";

export async function addReflectionToday(result: ReflectionResult) {
  const key = REFLECT_PREFIX + localDateKey();
  const raw = await AsyncStorage.getItem(key);
  const data = raw ? JSON.parse(raw) : { continue: 0, notNow: 0 };

  data[result] += 1;

  await AsyncStorage.setItem(key, JSON.stringify(data));
  return data;
}

export async function getReflectionsToday() {
  const key = REFLECT_PREFIX + localDateKey();
  const raw = await AsyncStorage.getItem(key);
  return raw ? JSON.parse(raw) : { continue: 0, notNow: 0 };
}

