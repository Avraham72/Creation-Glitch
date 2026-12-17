import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Cover } from '@/components/cover';
import { getTopic, Item, typeLabel } from '@/content/items';
import { pictureOf, videoOf } from '@/content/media';
import { useFavorites } from '@/lib/favorites';
import { colors, mono } from '@/theme';

export function Card({
  children,
  onPress,
  label,
  flush,
}: {
  children: ReactNode;
  onPress?: () => void;
  label?: string;
  flush?: boolean; // no inner padding (a picture fills the card to its edges)
}) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.card, flush && { padding: 0, overflow: 'hidden' }, pressed && { borderColor: colors.green }]}
    >
      {children}
    </Pressable>
  );
}

export function TypeBadge({ item }: { item: Item }) {
  return <Text style={styles.badge}>[{typeLabel[item.type]}]</Text>;
}

const openItem = (item: Item) => router.push({ pathname: '/item/[id]', params: { id: item.id } });
const hasVideo = (item: Item) => !!videoOf(item) || item.type === 'video';

// A story in a list. "hero": a big picture with the headline under it (the top story);
// "row": a small picture on the left, the headline on the right (like a news site); "tile": for side-scrolling strips.
export function ItemCard({
  item,
  showTopic,
  variant = 'row',
}: {
  item: Item;
  showTopic?: boolean;
  variant?: 'hero' | 'row' | 'tile';
}) {
  const { isFavorite } = useFavorites();
  const code = getTopic(item.topic)?.code;
  const meta = (
    <View style={styles.row}>
      <TypeBadge item={item} />
      {showTopic && <Text style={styles.small}>{getTopic(item.topic)?.title}</Text>}
      <View style={{ flex: 1 }} />
      {isFavorite(item.id) && <Text style={styles.star}>{'\u2605'}</Text>}
    </View>
  );
  if (variant === 'hero')
    return (
      <Card label={item.title} onPress={() => openItem(item)} flush>
        <Cover picture={pictureOf(item)} height={200} play={hasVideo(item)} code={code} />
        <View style={{ padding: 14 }}>
          {meta}
          <Text style={[styles.title, { fontSize: 21, lineHeight: 27 }]}>{item.title}</Text>
          <Text style={styles.teaser}>{item.teaser}</Text>
        </View>
      </Card>
    );
  if (variant === 'tile')
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.title}
        onPress={() => openItem(item)}
        style={({ pressed }) => [styles.tile, pressed && { opacity: 0.8 }]}
      >
        <Cover picture={pictureOf(item)} height={120} play={hasVideo(item)} code={code} />
        <Text style={[styles.title, { fontSize: 14, lineHeight: 19, marginTop: 8 }]} numberOfLines={3}>
          {item.title}
        </Text>
      </Pressable>
    );
  return (
    <Card label={item.title} onPress={() => openItem(item)}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Cover picture={pictureOf(item)} height={84} width={112} play={hasVideo(item)} code={code} />
        <View style={{ flex: 1 }}>
          {meta}
          <Text style={[styles.title, { fontSize: 15, lineHeight: 20 }]} numberOfLines={3}>
            {item.title}
          </Text>
        </View>
      </View>
      <Text style={[styles.teaser, { marginTop: 8 }]} numberOfLines={2}>
        {item.teaser}
      </Text>
    </Card>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.section}>{'> '}{children}</Text>;
}

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.cardLine,
    borderWidth: 1,
    borderRadius: 4,
    padding: 14,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  badge: { fontFamily: mono, fontSize: 11, color: colors.green, letterSpacing: 1 },
  small: { fontFamily: mono, fontSize: 11, color: colors.muted },
  star: { color: colors.green, fontSize: 14 },
  title: { color: colors.text, fontSize: 17, fontWeight: '700', marginBottom: 4 },
  teaser: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  tile: { width: 180, marginRight: 12 },
  section: {
    fontFamily: mono,
    color: colors.green,
    fontSize: 13,
    letterSpacing: 2,
    marginTop: 18,
    marginBottom: 10,
  },
});
