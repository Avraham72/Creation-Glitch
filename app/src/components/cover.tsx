import { Image, StyleSheet, Text, View } from 'react-native';
import type { Picture } from '@/content/media';
import { colors, mono } from '@/theme';

// A headline picture with a faint green "screen" tint, and an optional play button.
// When there is no picture (or it fails to load), a dark green panel with a code stands in its place.
export function Cover({
  picture,
  height,
  width,
  play,
  code,
}: {
  picture?: Picture;
  height: number;
  width?: number;
  play?: boolean;
  code?: string;
}) {
  return (
    <View style={[styles.box, { height, width: width ?? '100%' }]}>
      {picture ? (
        <Image
          source={picture.local ?? { uri: picture.url }}
          style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.code}>{code ?? '0x00'}</Text>
        </View>
      )}
      <View style={styles.tint} pointerEvents="none" />
      {play && (
        <View style={styles.playWrap} pointerEvents="none">
          <View style={[styles.play, height < 100 && styles.playSmall]}>
            <Text style={[styles.playIcon, height < 100 && { fontSize: 14 }]}>{'▶'}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { overflow: 'hidden', backgroundColor: colors.greenDark, borderRadius: 4 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  code: { fontFamily: mono, color: colors.greenDim, fontSize: 18, letterSpacing: 2 },
  tint: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.green, opacity: 0.06 },
  playWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  play: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: colors.green,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playSmall: { width: 32, height: 32, borderRadius: 16 },
  playIcon: { color: colors.green, fontSize: 22, marginLeft: 3 },
});
