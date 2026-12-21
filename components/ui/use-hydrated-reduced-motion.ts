"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

function subscribe() {
  return () => {};
}

export function useHydratedReducedMotion() {
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  return hydrated && reduce;
}
