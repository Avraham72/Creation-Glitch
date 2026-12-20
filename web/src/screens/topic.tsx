import { useParams } from 'react-router';
import { Header } from '../app';
import { GlitchText } from '../components/glitch-text';
import { ItemCard } from '../components/ui';
import { getTopic, itemsOf } from '@content/items';

export function TopicScreen() {
  const { id = '' } = useParams();
  const topic = getTopic(id);
  return (
    <main className="screen">
      <Header title={topic?.code} />
      <div className="page">
        {!topic ? (
          <p className="p">Not found.</p>
        ) : (
          <>
            <GlitchText text={topic.title} className="topic-head" />
            <p className="teaser topic-sub">{topic.subtitle}</p>
            {itemsOf(topic.id).map((item, i) => (
              <ItemCard key={item.id} item={item} variant={i === 0 ? 'hero' : 'row'} />
            ))}
          </>
        )}
      </div>
    </main>
  );
}
