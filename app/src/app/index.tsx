import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CodeRain } from '@/components/code-rain';
import { GlitchText } from '@/components/glitch-text';
import { Card, ItemCard, SectionTitle } from '@/components/ui';
import { Cover } from '@/components/cover';
import { glitchOfTheDay, items, itemsOf, topics } from '@/content/items';
import { topicPicture, videoOf } from '@/content/media';
import { useFavorites } from '@/lib/favorites';
import { colors, mono } from '@/theme';

const HERO = 230;

export default function Home() {
  const insets = useSafeAreaInsets();
  const { ids } = useFavorites();
  const today = glitchOfTheDay();
  const videos = items.filter((i) => videoOf(i));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={[styles.hero, { height: HERO + insets.top, paddingTop: insets.top }]}>
        <CodeRain height={HERO + insets.top} />
        <GlitchText text="CREATION GLITCH" style={styles.logo} />
        <Text style={styles.tagline}>{'// the world is not what it seems'}</Text>
      </View>

      <View style={styles.page}>
        <SectionTitle>GLITCH OF THE DAY</SectionTitle>
        <ItemCard item={today} showTopic variant="hero" />

        {videos.length > 0 && (
          <>
            <SectionTitle>WATCH</SectionTitle>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.strip}>
              {videos.map((item) => (
                <ItemCard key={item.id} item={item} variant="tile" />
              ))}
            </ScrollView>
          </>
        )}

        <SectionTitle>TOPICS</SectionTitle>
        {topics.map((t) => (
          <Card
            key={t.id}
            label={t.title}
            flush
            onPress={() => router.push({ pathname: '/topic/[id]', params: { id: t.id } })}
          >
            <Cover picture={topicPicture(t)} height={110} code={t.code} />
            <View style={{ padding: 14 }}>
              <View style={styles.topicRow}>
                <Text style={styles.code}>{t.code}</Text>
                <Text style={styles.count}>{itemsOf(t.id).length} items</Text>
              </View>
              <Text style={styles.topicTitle}>{t.title}</Text>
              <Text style={styles.topicSub}>{t.subtitle}</Text>
            </View>
          </Card>
        ))}

        <SectionTitle>ALL STORIES</SectionTitle>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} showTopic />
        ))}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/favorites')}
          style={({ pressed }) => [styles.favButton, pressed && { backgroundColor: colors.greenDark }]}
        >
          <Text style={styles.favText}>{'★'} My favorites ({ids.length})</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.cardLine,
  },
  logo: {
    fontFamily: mono,
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: 3,
    color: colors.green,
    textShadowColor: colors.green,
    textShadowRadius: 12,
  },
  tagline: { fontFamily: mono, color: colors.muted, marginTop: 10, fontSize: 13 },
  page: { paddingHorizontal: 16 },
  strip: { marginHorizontal: -16, paddingLeft: 16, marginBottom: 4 },
  topicRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  code: { fontFamily: mono, color: colors.glitchRed, fontSize: 11, letterSpacing: 1 },
  count: { fontFamily: mono, color: colors.muted, fontSize: 11 },
  topicTitle: { color: colors.green, fontSize: 19, fontWeight: '700', marginBottom: 4 },
  topicSub: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  favButton: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.green,
    borderRadius: 4,
    padding: 14,
    alignItems: 'center',
  },
  favText: { fontFamily: mono, color: colors.green, fontSize: 15 },
});
