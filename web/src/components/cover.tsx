import { useState } from 'react';
import type { Picture } from '@content/media';

// The picture's address: a picture of the app (on the web, its require() is the address) or one on the internet.
export const pictureSrc = (p: Picture) => (p.local as unknown as string | undefined) ?? p.url;

// A headline picture with a faint green "screen" tint, and an optional play button.
// When there is no picture (or it fails to load), a dark green panel with a code stands in its place.
export function Cover({
  picture,
  height,
  width,
  play,
  code,
}: {
  picture?: Picture;
  height: number;
  width?: number;
  play?: boolean;
  code?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = picture && pictureSrc(picture);
  return (
    <div className="cover" style={{ height, width: width ?? '100%', flex: width ? `0 0 ${width}px` : undefined }}>
      {src && !failed ? (
        <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <div className="cover-empty">{code ?? '0x00'}</div>
      )}
      <div className="cover-tint" />
      {play && (
        <div className="play-wrap">
          <div className={`play ${height < 100 ? 'play-small' : ''}`}>{'▶'}</div>
        </div>
      )}
    </div>
  );
}
