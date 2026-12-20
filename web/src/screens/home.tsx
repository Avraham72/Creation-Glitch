import { Link } from 'react-router';
import { CodeRain } from '../components/code-rain';
import { GlitchText } from '../components/glitch-text';
import { Cover } from '../components/cover';
import { ItemCard, SectionTitle } from '../components/ui';
import { glitchOfTheDay, items, itemsOf, topics } from '@content/items';
import { topicPicture, videoOf } from '@content/media';
import { useFavorites } from '../lib/favorites';

export function Home() {
  const { ids } = useFavorites();
  const today = glitchOfTheDay();
  const videos = items.filter((i) => videoOf(i));

  return (
    <main className="screen">
      <div className="hero">
        <CodeRain />
        <GlitchText text="CREATION GLITCH" className="logo" />
        <p className="tagline">{'// the world is not what it seems'}</p>
      </div>

      <div className="page">
        <SectionTitle>GLITCH OF THE DAY</SectionTitle>
        <ItemCard item={today} showTopic variant="hero" />

        {videos.length > 0 && (
          <>
            <SectionTitle>WATCH</SectionTitle>
            <div className="strip">
              {videos.map((item) => (
                <ItemCard key={item.id} item={item} variant="tile" />
              ))}
            </div>
          </>
        )}

        <SectionTitle>TOPICS</SectionTitle>
        {topics.map((t) => (
          <Link key={t.id} to={`/topic/${t.id}`} className="card flush">
            <Cover picture={topicPicture(t)} height={110} code={t.code} />
            <div className="pad">
              <div className="topic-row">
                <span className="code">{t.code}</span>
                <span className="small">{itemsOf(t.id).length} items</span>
              </div>
              <h3 className="topic-title">{t.title}</h3>
              <p className="teaser">{t.subtitle}</p>
            </div>
          </Link>
        ))}

        <SectionTitle>ALL STORIES</SectionTitle>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} showTopic />
        ))}

        <Link to="/favorites" className="button">
          {'★'} My favorites ({ids.length})
        </Link>
      </div>
    </main>
  );
}
