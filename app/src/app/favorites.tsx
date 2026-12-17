import { ScrollView, StyleSheet, Text } from 'react-native';
import { ItemCard } from '@/components/ui';
import { getItem, Item } from '@/content/items';
import { useFavorites } from '@/lib/favorites';
import { colors, mono } from '@/theme';

export default function FavoritesScreen() {
  const { ids } = useFavorites();
  const list = ids.map(getItem).filter((i): i is Item => !!i);
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.page}>
      {list.length === 0 ? (
        <Text style={styles.empty}>
          {'> no favorites yet_\n\nOpen an item and tap "☆ Save" to keep it here.'}
        </Text>
      ) : (
        list.map((item) => <ItemCard key={item.id} item={item} showTopic />)
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 40 },
  empty: { fontFamily: mono, color: colors.muted, fontSize: 14, lineHeight: 22 },
});
