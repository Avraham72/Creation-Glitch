import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Cover } from '@/components/cover';
import { TypeBadge } from '@/components/ui';
import { pictureOf, thumbOf, videoOf, youtubeUrl } from '@/content/media';
import { getItem, getTopic } from '@/content/items';
import { useFavorites } from '@/lib/favorites';
import { colors, mono } from '@/theme';

// Links (articles, papers, YouTube) open outside the app.
const open = (url: string) => Linking.openURL(url).catch(() => {});

export default function ItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getItem(id);
  const { isFavorite, toggle } = useFavorites();
  if (!item) return <Text style={styles.p}>Not found.</Text>;
  const saved = isFavorite(item.id);
  const yt = videoOf(item);
  // The big picture on top. When the only picture is the video's own thumbnail, the video box below shows it.
  const own = pictureOf(item);
  const picture = own && !(yt && own.page === youtubeUrl(yt)) ? own : undefined;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: getTopic(item.topic)?.code ?? '' }} />
      {picture && (
        <View style={styles.top}>
          <Cover picture={picture} height={230} />
          <Pressable
            accessibilityRole={picture.page ? 'link' : undefined}
            disabled={!picture.page}
            onPress={() => picture.page && open(picture.page)}
          >
            <Text style={styles.credit}>{picture.credit}</Text>
          </Pressable>
        </View>
      )}
      <View style={styles.row}>
        <TypeBadge item={item} />
        <Text style={styles.topic}>{getTopic(item.topic)?.title}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>

      {item.quote && (
        <View style={styles.quoteBox}>
          <Text style={styles.quote}>{'“'}{item.quote}{'”'}</Text>
          {item.by && <Text style={styles.by}>{'— '}{item.by}</Text>}
        </View>
      )}

      {item.original && (
        <Text style={styles.original} accessibilityLanguage="he">
          {item.original}
        </Text>
      )}

      {item.body.map((p, i) => (
        <Text key={i} style={styles.p}>
          {p}
        </Text>
      ))}

      {item.health && (
        <View style={styles.health} accessibilityRole="alert">
          <Text style={styles.healthTitle}>Not medical advice</Text>
          <Text style={styles.healthText}>
            These are stories and studies about the power of the mind, not a treatment. Never stop or change a
            medical treatment because of them. If you are ill, see a doctor.
          </Text>
        </View>
      )}

      {yt && (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Watch on YouTube: ${yt.title}`}
          onPress={() => open(youtubeUrl(yt))}
          style={({ pressed }) => [styles.ytBox, pressed && { opacity: 0.8 }]}
        >
          <Cover picture={{ url: thumbOf(yt), credit: '' }} height={190} play />
          <Text style={styles.ytTitle}>
            {'▶ WATCH: '}
            {yt.title}
          </Text>
          <Text style={styles.ytChannel}>{`${yt.channel} · opens YouTube`}</Text>
        </Pressable>
      )}

      {!yt && item.video && (
        <Pressable
          accessibilityRole="link"
          onPress={() => open(item.video!.url)}
          style={({ pressed }) => [styles.videoBtn, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.videoText}>{'▶ '}{item.video.label}</Text>
        </Pressable>
      )}

      <Text style={styles.section}>{'> SOURCES'}</Text>
      {item.sources.map((s) => (
        <Pressable key={s.url} accessibilityRole="link" onPress={() => open(s.url)} hitSlop={6}>
          <Text style={styles.source}>{'↗ '}{s.label}</Text>
        </Pressable>
      ))}

      <Pressable
        accessibilityRole="button"
        onPress={() => toggle(item.id)}
        style={({ pressed }) => [styles.save, saved && styles.saved, pressed && { opacity: 0.7 }]}
      >
        <Text style={[styles.saveText, saved && { color: colors.bg }]}>
          {saved ? '★ Saved' : '☆ Save'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 48 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  topic: { fontFamily: mono, fontSize: 11, color: colors.muted },
  title: { color: colors.green, fontSize: 24, fontWeight: '700', marginTop: 8, marginBottom: 16, lineHeight: 30 },
  quoteBox: { borderLeftWidth: 3, borderLeftColor: colors.green, paddingLeft: 14, marginBottom: 18 },
  quote: { color: colors.text, fontSize: 20, lineHeight: 29, fontStyle: 'italic' },
  by: { color: colors.muted, fontSize: 13, marginTop: 8 },
  top: { marginHorizontal: -16, marginTop: -16, marginBottom: 14 },
  credit: { fontSize: 10, color: colors.muted, paddingHorizontal: 16, paddingTop: 4 },
  ytBox: { marginBottom: 14 },
  ytTitle: { fontFamily: mono, color: colors.green, fontSize: 14, marginTop: 8, lineHeight: 20 },
  ytChannel: { color: colors.muted, fontSize: 12, marginTop: 2 },
  original: {
    color: colors.green,
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 18,
  },
  p: { color: colors.text, fontSize: 16, lineHeight: 25, marginBottom: 14 },
  health: {
    backgroundColor: colors.warnBg,
    borderColor: colors.warnLine,
    borderWidth: 1,
    borderRadius: 4,
    padding: 12,
    marginBottom: 14,
  },
  healthTitle: { color: colors.warn, fontWeight: '700', marginBottom: 4 },
  healthText: { color: colors.text, fontSize: 14, lineHeight: 20 },
  videoBtn: {
    backgroundColor: colors.greenDark,
    borderColor: colors.green,
    borderWidth: 1,
    borderRadius: 4,
    padding: 14,
    marginBottom: 6,
  },
  videoText: { fontFamily: mono, color: colors.green, fontSize: 14 },
  section: { fontFamily: mono, color: colors.green, fontSize: 13, letterSpacing: 2, marginTop: 18, marginBottom: 8 },
  source: { color: colors.glitchCyan, fontSize: 14, lineHeight: 22, marginBottom: 6 },
  save: {
    marginTop: 22,
    borderWidth: 1,
    borderColor: colors.green,
    borderRadius: 4,
    padding: 14,
    alignItems: 'center',
  },
  saved: { backgroundColor: colors.green },
  saveText: { fontFamily: mono, color: colors.green, fontSize: 15, fontWeight: '700' },
});
