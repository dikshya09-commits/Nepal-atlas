import Link from '@/lib/link';
import { usePathname } from '@/lib/nav';
import { useEffect, useState } from 'react';
import { useUI } from '@/components/providers/UIProvider';
import { useTrip } from '@/components/providers/TripProvider';
import Scene from '@/components/ui/Scene';
import { Search, Bag, User, Menu, Caret, Close, Logo } from '@/components/ui/Icons';
import { catalog, destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

const MAIN = [['/', 'Home', 'home'], ['/places', 'Places', 'places'], ['/food', 'Food', 'food'], ['/hotels', 'Hotels', 'hotels'], ['/experiences', 'Experiences', 'experiences'], ['/guides', 'Travel Guides', 'guides']];
const MOB = [['/', 'Home'], ['/explore', 'Explore'], ['/destinations', 'Destinations'], ['/places', 'Places'], ['/food', 'Food'], ['/restaurants', 'Restaurants'], ['/hotels', 'Hotels'], ['/experiences', 'Experiences'], ['/guides', 'Travel Guides'], ['/planner', 'Trip Planner'], ['/about-nepal', 'About Nepal'], ['/about', 'About us']];
const section = (p: string) => p === '/' ? 'home' : p.startsWith('/explore') ? 'explore' : p.startsWith('/destinations') ? 'destinations' : p.startsWith('/places') ? 'places' : p.startsWith('/food') || p.startsWith('/restaurants') ? 'food' : p.startsWith('/hotels') ? 'hotels' : p.startsWith('/experiences') ? 'experiences' : p.startsWith('/guides') ? 'guides' : '';

export default function Nav() {
  const path = usePathname(); const cur = section(path);
  const { openSearch, openTrip, modal, closeModal } = useUI(); const { trip } = useTrip();
  const [solid, setSolid] = useState(false); const [mega, setMega] = useState<'' | 'explore' | 'dest'>(''); const [mob, setMob] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => { setMega(''); setMob(false); }, [path]);
  useEffect(() => { if (!mega) return; const f = (e: MouseEvent) => { const t = e.target as HTMLElement; if (!t.closest('.mega,[data-mega]')) setMega(''); }; document.addEventListener('click', f); return () => document.removeEventListener('click', f); }, [mega]);
  const isSolid = solid || !!mega; const n = trip.items.length;
  const profile = () => modal(<div className="pad"><div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><div><p className="meta">Account</p><h3 className="h3" style={{ marginTop: 6 }}>Sign-in is coming soon</h3></div><button className="x" onClick={closeModal} aria-label="Close"><Close /></button></div>
    <p className="muted">Accounts, saved trips across devices and booking history arrive with the production platform. For now, My Trip is kept in this browser only.</p><button className="btn btn-d" onClick={closeModal}>Got it</button></div>);
  const C = catalog; const feat = destBySlug('mustang'), feat2 = destBySlug('pokhara');
  return (<>
    <header className={`nav ${isSolid ? 'solid' : 'clear'}`}>
      <span className="sig sig-top" aria-label="Dikshya"><i />Dikshya<i /></span>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Nepal Atlas home"><Logo />NEPAL ATLAS</Link>
        <ul className="menu">
          <li><Link href="/" className={cur === 'home' ? 'on' : ''}>Home</Link></li>
          <li><button className={`mm${cur === 'explore' ? ' on' : ''}`} data-mega aria-expanded={mega === 'explore'} onClick={() => setMega(mega === 'explore' ? '' : 'explore')}>Explore<Caret /></button></li>
          <li><button className={`mm${cur === 'destinations' ? ' on' : ''}`} data-mega aria-expanded={mega === 'dest'} onClick={() => setMega(mega === 'dest' ? '' : 'dest')}>Destinations<Caret /></button></li>
          {MAIN.slice(1).map(([h, l, k]) => <li key={h}><Link href={h} className={cur === k ? 'on' : ''}>{l}</Link></li>)}
        </ul>
        <div className="tools">
          <button className="ib" onClick={() => openSearch()} aria-label="Search (press /)"><Search /></button>
          <button className="ib" onClick={openTrip} aria-label="Open My Trip"><Bag /><span className="n">{n || ''}</span></button>
          <button className="ib" onClick={profile} aria-label="Profile"><User /></button>
          <button className="ib burger" onClick={() => setMob(true)} aria-label="Open menu"><Menu /></button>
        </div>
      </div>
    </header>

    <div className={`mega${mega === 'explore' ? ' open' : ''}`} role="region" aria-label="Explore menu"><div className="wrap">
      <div><h4>By region</h4><ul>{C.regions.map(r => <li key={r.name}><Link href={`/destinations?region=${encodeURIComponent(r.name)}`}>{r.name}<small>{C.destinations.filter(d => d.region === r.name).length} places</small></Link></li>)}</ul></div>
      <div><h4>Ways to explore</h4><ul>{[['/explore', 'Explore Nepal', 'Map'], ['/places', 'Places to visit', C.attractions.length], ['/food', 'Nepali food', C.dishes.length], ['/restaurants', 'Restaurants', C.restaurants.length], ['/hotels', 'Hotels & stays', C.hotels.length], ['/experiences', 'Experiences', C.experiences.length], ['/about-nepal', 'About Nepal', 'Facts']].map(([h, l, c]) => <li key={h as string}><Link href={h as string}>{l}<small>{c}</small></Link></li>)}</ul></div>
      <Link className="feat" href="/destinations/mustang"><Scene svg={destScene(feat, 'mega')} src={img.destCard('mustang')} alt="Mustang" /><p className="meta">Featured · {feat.region}</p><h3 className="h3">The forbidden kingdom of Mustang</h3></Link>
    </div></div>
    <div className={`mega dest${mega === 'dest' ? ' open' : ''}`} role="region" aria-label="Destinations menu"><div className="wrap">
      <div><h4>All twelve destinations</h4><ul className="dgrid">{C.destinations.map(d => <li key={d.slug}><Link href={`/destinations/${d.slug}`}>{d.name}<small>{d.region.split(' ')[0]}</small></Link></li>)}</ul>
        <p style={{ marginTop: 18 }}><Link className="link" href="/destinations">See all destinations with filters →</Link></p></div>
      <Link className="feat" href="/destinations/pokhara"><Scene svg={destScene(feat2, 'mega2')} src={img.destCard('pokhara')} alt="Pokhara" /><p className="meta">Featured · Gandaki</p><h3 className="h3">Pokhara, where Nepal exhales</h3></Link>
    </div></div>

    <div className={`mob${mob ? ' open' : ''}`} aria-hidden={!mob}>
      <div className="top"><span className="brand">NEPAL ATLAS</span><button className="x" onClick={() => setMob(false)} aria-label="Close menu"><Close /></button></div>
      <nav>{MOB.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
    </div>
  </>);
}
