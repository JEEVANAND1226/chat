
// src/hooks/useAutoScroll.tsx
import { useEffect, useRef } from "react";

export function useAutoScroll(dep: any) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [dep]);
  return ref;
}