import { useState, useEffect } from "react";
import {
  getReflectionsToday,
  addReflectionToday,
  ReflectionResult,
} from "../lib/storage";

export function useReflectionsToday() {
  const [stats, setStats] = useState({ continue: 0, notNow: 0 });

  useEffect(() => {
    getReflectionsToday().then(setStats);
  }, []);

  const add = async (result: ReflectionResult) => {
    const next = await addReflectionToday(result);
    setStats(next);
  };

  return { stats, add };
}
