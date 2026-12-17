import { useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { useReduceMotion } from '@/lib/reduce-motion';
import { colors, mono } from '@/theme';

const native = Platform.OS !== 'web';
// Digits, a few symbols and the Hebrew letters.
const CHARS = '01אבגדהוזחטיכלמנסעפצקרשת<>/=*+';
const COLS = 16;
const ROWS = 14;
const LINE = 16;

function randomColumn() {
  let s = '';
  for (let i = 0; i < ROWS; i++) s += CHARS[Math.floor(Math.random() * CHARS.length)] + '\n';
  return s;
}

function Column({ left, height, delay, speed, text }: { left: string; height: number; delay: number; speed: number; text: string }) {
  const y = useState(() => new Animated.Value(0))[0];
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(y, {
        toValue: 1,
        duration: speed,
        delay,
        easing: Easing.linear,
        useNativeDriver: native,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [y, delay, speed]);
  const travel = ROWS * LINE;
  return (
    <Animated.Text
      style={[
        styles.col,
        {
          left: left as `${number}%`,
          transform: [
            { translateY: y.interpolate({ inputRange: [0, 1], outputRange: [-travel, height] }) },
          ],
        },
      ]}
    >
      {text}
    </Animated.Text>
  );
}

// Made once, when the app starts.
const COLUMNS = Array.from({ length: COLS }, (_, i) => ({
  left: `${(i / COLS) * 100 + Math.random() * 2}%`,
  delay: Math.random() * 4000,
  speed: 4000 + Math.random() * 5000,
  text: randomColumn(),
}));

// Falling green code behind the top of a screen. Nothing moves when the phone asks for less motion.
export function CodeRain({ height }: { height: number }) {
  const reduce = useReduceMotion();
  if (reduce) return null;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { height, overflow: 'hidden' }]}>
      {COLUMNS.map((c, i) => (
        <Column key={i} left={c.left} height={height} delay={c.delay} speed={c.speed} text={c.text} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  col: {
    position: 'absolute',
    top: 0,
    fontFamily: mono,
    fontSize: 13,
    lineHeight: LINE,
    color: colors.green,
    opacity: 0.22,
    textAlign: 'center',
  },
});
