import { useEffect, useState } from 'react';

const query = '(prefers-reduced-motion: reduce)';

// True when the phone / computer asks for less motion: then no falling code and no glitch jitter.
export function useReduceMotion() {
  const [reduce, setReduce] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setReduce(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return reduce;
}
