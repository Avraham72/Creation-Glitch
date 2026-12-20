import { useReduceMotion } from '../lib/reduce-motion';

// A title with a red and a cyan "ghost" copy. Every few seconds the ghosts jump a little, for a moment (gentle:
// small moves, no flashing). Still when the device asks for less motion.
export function GlitchText({ text, className, as = 'h1' }: { text: string; className?: string; as?: 'h1' | 'h2' }) {
  const reduce = useReduceMotion();
  const Tag = as;
  return (
    <Tag className={`glitch ${reduce ? '' : 'glitch-on'} ${className ?? ''}`}>
      <span className="glitch-ghost glitch-red" aria-hidden="true">
        {text}
      </span>
      <span className="glitch-ghost glitch-cyan" aria-hidden="true">
        {text}
      </span>
      <span className="glitch-main">{text}</span>
    </Tag>
  );
}
