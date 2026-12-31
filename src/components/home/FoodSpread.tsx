import Link from '@/lib/link';
import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import type { Dish } from '@/lib/types';
import { dishScene } from '@/lib/visuals';
import { img } from '@/lib/images';
import { reduced } from '@/lib/motion';

export default function FoodSpread({ dishes }: { dishes: Dish[] }) {
  const [cur, setCur] = useState(dishes[0]); const plate = useRef<HTMLDivElement>(null);
  const pick = (f: Dish) => { setCur(f); if (!reduced()) requestAnimationFrame(() => gsap.fromTo(plate.current!.querySelector('svg,img'), { rotate: -25, scale: 0.9, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' })); };
  return (
    <section className="band green"><div className="wrap spread">
      <div ref={plate} data-reveal><Scene key={cur.slug} svg={dishScene(cur, '#0f2c26')} src={img.food(cur.slug)} alt={cur.name} style={{ aspectRatio: '1/1', borderRadius: '50%' }} sizes="50vw" /></div>
      <div><p className="meta">Nepali food</p><Split style={{ margin: '12px 0 16px' }} className="h2">Ten dishes that explain a country</Split>
        <p style={{ marginBottom: 22, maxWidth: '52ch', color: '#dfe7e2' }}>{cur.description}</p>
        <ul className="flist">{dishes.map(f => <li key={f.slug}><button aria-pressed={f.slug === cur.slug} onClick={() => pick(f)}><b>{f.name}</b><span className="meta">{f.vegetarian ? 'Veg' : f.vegOption ? 'Veg / meat' : 'Meat'}</span></button></li>)}</ul>
        <p style={{ marginTop: 24 }}><Link className="btn btn-p" href="/food">Explore Nepali food</Link></p></div>
    </div></section>
  );
}
