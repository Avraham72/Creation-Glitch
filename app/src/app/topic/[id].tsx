import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { GlitchText } from '@/components/glitch-text';
import { ItemCard } from '@/components/ui';
import { getTopic, itemsOf } from '@/content/items';
import { colors, mono } from '@/theme';

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = getTopic(id);
  if (!topic) return <Text style={styles.sub}>Not found.</Text>;
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: topic.code }} />
      <GlitchText text={topic.title} style={styles.title} />
      <Text style={styles.sub}>{topic.subtitle}</Text>
      {itemsOf(topic.id).map((item, i) => (
        <ItemCard key={item.id} item={item} variant={i === 0 ? 'hero' : 'row'} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 40 },
  title: { fontFamily: mono, fontSize: 24, fontWeight: '700', color: colors.green },
  sub: { color: colors.muted, fontSize: 14, marginTop: 6, marginBottom: 18, lineHeight: 20 },
});
