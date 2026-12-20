import { Header } from '../app';
import { ItemCard } from '../components/ui';
import { getItem, Item } from '@content/items';
import { useFavorites } from '../lib/favorites';

export function FavoritesScreen() {
  const { ids } = useFavorites();
  const list = ids.map(getItem).filter((i): i is Item => !!i);
  return (
    <main className="screen">
      <Header title="favorites" />
      <div className="page">
        {list.length === 0 ? (
          <p className="empty">
            {'> no favorites yet_'}
            <br />
            <br />
            Open an item and tap "☆ Save" to keep it here.
          </p>
        ) : (
          list.map((item) => <ItemCard key={item.id} item={item} showTopic />)
        )}
      </div>
    </main>
  );
}
