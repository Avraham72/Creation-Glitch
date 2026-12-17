import { useEffect, useState } from 'react';
import { Animated, Platform, StyleProp, Text, TextStyle, View } from 'react-native';
import { useReduceMotion } from '@/lib/reduce-motion';
import { colors } from '@/theme';

const native = Platform.OS !== 'web';

// A title with a red and a cyan "ghost" copy. Every few seconds the ghosts jump a little, for a moment (gentle:
// small moves, no flashing). Still when the phone asks for less motion.
export function GlitchText({ text, style }: { text: string; style?: StyleProp<TextStyle> }) {
  const reduce = useReduceMotion();
  const shift = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    if (reduce) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const run = () => {
      if (stopped) return;
      Animated.sequence([
        Animated.timing(shift, { toValue: 1, duration: 60, useNativeDriver: native }),
        Animated.timing(shift, { toValue: -1, duration: 60, useNativeDriver: native }),
        Animated.timing(shift, { toValue: 0.5, duration: 60, useNativeDriver: native }),
        Animated.timing(shift, { toValue: 0, duration: 80, useNativeDriver: native }),
      ]).start(() => {
        timer = setTimeout(run, 2500 + Math.random() * 3000);
      });
    };
    timer = setTimeout(run, 1200);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [reduce, shift]);

  const move = (n: number) => ({
    transform: [{ translateX: shift.interpolate({ inputRange: [-1, 1], outputRange: [-n, n] }) }],
  });

  return (
    <View accessible accessibilityRole="header" accessibilityLabel={text}>
      <Animated.Text
        style={[style, { position: 'absolute', color: colors.glitchRed, opacity: 0.7 }, move(4)]}
        importantForAccessibility="no"
      >
        {text}
      </Animated.Text>
      <Animated.Text
        style={[style, { position: 'absolute', color: colors.glitchCyan, opacity: 0.7 }, move(-4)]}
        importantForAccessibility="no"
      >
        {text}
      </Animated.Text>
      <Text style={style}>{text}</Text>
    </View>
  );
}
