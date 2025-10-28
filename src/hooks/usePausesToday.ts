import { useEffect, useState } from "react";
import { addPauseToday, getPausesToday } from "../lib/storage";

export function usePausesToday() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    getPausesToday().then((n) => mounted && setCount(n));
    return () => {
      mounted = false;
    };
  }, []);

  const addPause = async () => {
    const next = await addPauseToday();
    setCount(next);
    return next;
  };

  return { count, addPause };
}
