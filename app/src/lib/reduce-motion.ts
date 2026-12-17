import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// True when the phone asks for less motion: then no falling code and no glitch jitter.
export function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setReduce)
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => sub.remove();
  }, []);
  return reduce;
}
