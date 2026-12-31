import Link from '@/lib/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import { Tags } from '@/components/ui/bits';
import { Left, Right } from '@/components/ui/Icons';
import type { Destination } from '@/lib/types';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';
import { reduced } from '@/lib/motion';

/* Desktop: section pins and the track scrolls sideways (image + details fit one screen).
   Mobile / reduced motion: native swipe scroller with snap. */
export default function HorizontalGallery({ items }: { items: Destination[] }) {
  const sec = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null), st = useRef<ScrollTrigger | null>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tr = track.current!, s = sec.current!;
    if (reduced() || innerWidth <= 900) { tr.classList.add('native'); return; }
    const dist = () => tr.scrollWidth - innerWidth + 40;
    const ctx = gsap.context(() => {
      const tw = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: s, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      st.current = tw.scrollTrigger ?? null;
    }, s);
    return () => { ctx.revert(); st.current = null; };
  }, []);
  const go = (dir: number) => {
    const t = st.current, tr = track.current!;
    if (t) scrollTo({ top: dir > 0 ? Math.min(t.end, scrollY + 500) : Math.max(t.start, scrollY - 500) });
    else tr.scrollBy({ left: dir * tr.clientWidth * 0.8, behavior: 'smooth' });
  };
  /* The outer div is owned by React; GSAP's pin-spacer wraps only the inner <section>.
     Without it React can't unmount the pinned node on navigation (removeChild error). */
  return (
    <div className="hz-outer"><section className="band soft" id="hzs" ref={sec}>
      <div className="wrap sec-head"><div><p className="meta">Destinations</p><Split>Twelve places, twelve different Nepals</Split></div>
        <div className="hz-nav"><button className="x" onClick={() => go(-1)} aria-label="Previous"><Left /></button><button className="x" onClick={() => go(1)} aria-label="Next"><Right /></button></div></div>
      <div className="hz"><div className="hz-track" ref={track}>
        {items.map(d => (
          <Link key={d.slug} className="hz-panel" href={`/destinations/${d.slug}`}>
            <Scene svg={destScene(d, 'hz')} src={img.destCard(d.slug)} alt={d.name} sizes="(max-width: 900px) 78vw, 30vw" />
            <div className="hz-info">
              <p className="idx">{d.region} · {d.altitude}</p>
              <h3 className="h3" style={{ fontSize: 'clamp(26px,2.6vw,36px)' }}>{d.name}</h3>
              <p className="muted" style={{ maxWidth: '44ch' }}>{d.short}</p>
              <p className="idx">Best time: {d.bestText.split(' (')[0]}</p>
              <div className="chips"><Tags items={d.experiences.slice(0, 3)} /></div>
              <span className="go">Explore {d.name} →</span>
            </div>
          </Link>
        ))}
      </div></div>
    </section></div>
  );
}
