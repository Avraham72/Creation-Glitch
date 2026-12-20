import { CSSProperties } from 'react';
import { useReduceMotion } from '../lib/reduce-motion';

// Digits, a few symbols and the Hebrew letters.
const CHARS = '01אבגדהוזחטיכלמנסעפצקרשת<>/=*+';
const COLS = 16;
const ROWS = 14;

const randomColumn = () =>
  Array.from({ length: ROWS }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('\n');

// Made once, when the page opens.
const COLUMNS = Array.from({ length: COLS }, (_, i) => ({
  left: `${(i / COLS) * 100 + Math.random() * 2}%`,
  delay: `${-Math.random() * 9}s`,
  speed: `${4 + Math.random() * 5}s`,
  text: randomColumn(),
}));

// Falling green code behind the top of the home page. Nothing moves when the device asks for less motion.
export function CodeRain() {
  const reduce = useReduceMotion();
  if (reduce) return null;
  return (
    <div className="rain" aria-hidden="true">
      {COLUMNS.map((c, i) => (
        <span
          key={i}
          className="rain-col"
          style={{ left: c.left, animationDelay: c.delay, animationDuration: c.speed } as CSSProperties}
        >
          {c.text}
        </span>
      ))}
    </div>
  );
}
