import { useEffect, useState } from 'react';
import { localUrl, remoteUrl } from '@/lib/images';

/* Real photo with graceful fallbacks: public/images (self-hosted) → Wikimedia Commons → illustrated SVG.
   The SVG renders first so layout never jumps; the photo fades in over it once loaded. */
export default function Scene({ svg, src, alt = '', className = '', style, priority }:
  { svg: string; src?: string; alt?: string; className?: string; style?: React.CSSProperties; priority?: boolean; sizes?: string }) {
  const urls = src ? [localUrl(src), remoteUrl(src, priority ? 1920 : 1280)] : [];
  const [i, setI] = useState(0); const [ok, setOk] = useState(false);
  useEffect(() => { setI(0); setOk(false); }, [src]);
  const url = urls[i];
  return (
    <div className={`scene ${className}`} style={style}>
      <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: svg }} />
      {url && <img key={url} src={url} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async"
        style={{ opacity: ok ? 1 : 0, transition: 'opacity .6s' }}
        onLoad={e => { if ((e.currentTarget as HTMLImageElement).naturalWidth > 1) setOk(true); else setI(i + 1); }}
        onError={() => { setOk(false); setI(i + 1); }} />}
    </div>
  );
}
