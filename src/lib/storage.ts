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
