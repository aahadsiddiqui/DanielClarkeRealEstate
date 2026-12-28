"use client";

import { useEffect, useState } from "react";

// The logo intro plays once per full page load. Page content waits for it
// so hero animations start as the curtain lifts, not hidden behind it.
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  done = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

export const isIntroDone = () => done;

export function useIntroDone() {
  const [isDone, setIsDone] = useState(done);
  useEffect(() => {
    if (done) {
      setIsDone(true);
      return;
    }
    const fn = () => setIsDone(true);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return isDone;
}
