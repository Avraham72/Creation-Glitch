import { Link } from 'react-router';
import { Cover } from './cover';
import { getTopic, Item, typeLabel } from '@content/items';
import { pictureOf, videoOf } from '@content/media';
import { useFavorites } from '../lib/favorites';

export function TypeBadge({ item }: { item: Item }) {
  return <span className="badge">[{typeLabel[item.type]}]</span>;
}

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
  const to = `/item/${item.id}`;
  const meta = (
    <div className="meta">
      <TypeBadge item={item} />
      {showTopic && <span className="small">{getTopic(item.topic)?.title}</span>}
      <span className="spacer" />
      {isFavorite(item.id) && <span className="star" aria-label="saved">{'★'}</span>}
    </div>
  );
  if (variant === 'hero')
    return (
      <Link to={to} className="card flush">
        <Cover picture={pictureOf(item)} height={200} play={hasVideo(item)} code={code} />
        <div className="pad">
          {meta}
          <h3 className="title title-hero">{item.title}</h3>
          <p className="teaser">{item.teaser}</p>
        </div>
      </Link>
    );
  if (variant === 'tile')
    return (
      <Link to={to} className="tile">
        <Cover picture={pictureOf(item)} height={120} play={hasVideo(item)} code={code} />
        <h3 className="title title-tile">{item.title}</h3>
      </Link>
    );
  return (
    <Link to={to} className="card">
      <div className="row-card">
        <Cover picture={pictureOf(item)} height={84} width={112} play={hasVideo(item)} code={code} />
        <div className="row-text">
          {meta}
          <h3 className="title title-row">{item.title}</h3>
        </div>
      </div>
      <p className="teaser clamp-2">{item.teaser}</p>
    </Link>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return <h2 className="section">{'> '}{children}</h2>;
}
