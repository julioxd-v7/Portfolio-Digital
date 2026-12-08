import { useCallback, useState } from "react";

export function useSkillCarousel(count: number) {
  const [index, setIndex] = useState(0);
  const go = useCallback((direction: number) => setIndex(i => (i + direction + count) % count), [count]);
  const select = useCallback((next: number) => setIndex((next + count) % count), [count]);
  return { index, go, select };
}
