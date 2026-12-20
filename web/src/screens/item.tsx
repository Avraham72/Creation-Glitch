import { useEffect } from 'react';
import { useParams } from 'react-router';
import { Header } from '../app';
import { Cover } from '../components/cover';
import { TypeBadge } from '../components/ui';
import { pictureOf, thumbOf, videoOf, youtubeUrl } from '@content/media';
import { getItem, getTopic } from '@content/items';
import { useFavorites } from '../lib/favorites';

// Links (articles, papers, YouTube) open in a new tab, outside the app.
const out = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function ItemScreen() {
  const { id = '' } = useParams();
  const item = getItem(id);
  const { isFavorite, toggle } = useFavorites();
  useEffect(() => {
    document.title = item ? `${item.title} · Creation Glitch` : 'Creation Glitch';
    return () => {
      document.title = 'Creation Glitch';
    };
  }, [item]);
  if (!item)
    return (
      <main className="screen">
        <Header />
        <p className="page p">Not found.</p>
      </main>
    );
  const topic = getTopic(item.topic);
  const saved = isFavorite(item.id);
  const yt = videoOf(item);
  // The big picture on top. When the only picture is the video's own thumbnail, the video box below shows it.
  const own = pictureOf(item);
  const picture = own && !(yt && own.page === youtubeUrl(yt)) ? own : undefined;

  return (
    <main className="screen">
      <Header title={topic?.code} />
      <article className="page item">
        {picture && (
          <div className="item-top">
            <Cover picture={picture} height={260} />
            {picture.page ? (
              <a className="credit" href={picture.page} {...out}>
                {picture.credit}
              </a>
            ) : (
              <span className="credit">{picture.credit}</span>
            )}
          </div>
        )}
        <div className="meta">
          <TypeBadge item={item} />
          <span className="small">{topic?.title}</span>
        </div>
        <h1 className="item-title">{item.title}</h1>

        {item.quote && (
          <blockquote className="quote-box">
            <p className="quote">{'“'}{item.quote}{'”'}</p>
            {item.by && <p className="by">{'— '}{item.by}</p>}
          </blockquote>
        )}

        {item.original && (
          <p className="original" dir="rtl" lang="he">
            {item.original}
          </p>
        )}

        {item.body.map((p, i) => (
          <p key={i} className="p">
            {p}
          </p>
        ))}

        {item.health && (
          <div className="health" role="note">
            <strong>Not medical advice</strong>
            <p>
              These are stories and studies about the power of the mind, not a treatment. Never stop or change a
              medical treatment because of them. If you are ill, see a doctor.
            </p>
          </div>
        )}

        {yt && (
          <a className="yt-box" href={youtubeUrl(yt)} {...out} aria-label={`Watch on YouTube: ${yt.title}`}>
            <Cover picture={{ url: thumbOf(yt), credit: '' }} height={200} play />
            <span className="yt-title">
              {'▶ WATCH: '}
              {yt.title}
            </span>
            <span className="yt-channel">{`${yt.channel} · opens YouTube`}</span>
          </a>
        )}

        {!yt && item.video && (
          <a className="video-btn" href={item.video.url} {...out}>
            {'▶ '}
            {item.video.label}
          </a>
        )}

        <h2 className="section">{'> SOURCES'}</h2>
        {item.sources.map((s) => (
          <a key={s.url} className="source" href={s.url} {...out}>
            {'↗ '}
            {s.label}
          </a>
        ))}

        <button className={`button save ${saved ? 'saved' : ''}`} onClick={() => toggle(item.id)} aria-pressed={saved}>
          {saved ? '★ Saved' : '☆ Save'}
        </button>
      </article>
    </main>
  );
}
