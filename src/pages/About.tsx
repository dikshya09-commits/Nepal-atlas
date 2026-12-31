import { useTitle } from '@/lib/useTitle';
import PageHero from '@/components/ui/PageHero';
import Split from '@/components/ui/Split';
import ContactForm from '@/components/pages/ContactForm';
import { catalog, destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function About() {
  useTitle('About Us');
  const C = catalog;
  return (<>
    <PageHero short svg={destScene(destBySlug('patan'), 'aboutus')} src={img.page('about')} crumbs={[[null, 'About us']]} title="About Nepal Atlas" lead="One place to discover every side of Nepal — and, soon, to book it." />
    <section className="band"><div className="wrap split2">
      <div><p className="meta">Our mission</p><Split style={{ margin: '12px 0 20px' }}>Make Nepal the first place you want to explore — and the easiest to plan.</Split>
        <p className="lead muted" data-reveal>Travel information about Nepal is scattered across agency sites, forums and booking platforms. Nepal Atlas brings destinations, places, food, stays and experiences into one calm, beautiful product with a planner that turns inspiration into an itinerary.</p></div>
      <div className="panel"><p className="meta">What this prototype includes</p><ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}><li>12 destination pages with their own content</li><li>{C.attractions.length} attractions, {C.dishes.length} dishes, {C.restaurants.length} restaurants, {C.hotels.length} stays, {C.experiences.length} experiences</li><li>Search, filters, map discovery and a sample booking flow</li><li>My Trip planner with itinerary and budget estimate</li></ul>
        <div className="pill-note">Listings, ratings, prices and availability are illustrative sample data, not verified or bookable.</div></div>
    </div></section>
    <section className="band soft"><div className="wrap"><p className="meta">Roadmap</p><Split style={{ margin: '12px 0 30px' }}>From prototype to platform</Split>
      <div className="grid g3" data-stagger>{[['Phase 1 · Now', 'React frontend — design system, discovery, planner, booking UI and real photography.'], ['Phase 2 · Content', 'Content management for destinations, listings and partner photos.'], ['Phase 3 · Platform', 'Node.js/Express API, database, accounts, hotel and activity booking, payment gateway, reviews and an admin dashboard.']].map(([t, p]) => <div key={t} className="panel"><h3 className="h3">{t}</h3><p className="muted">{p}</p></div>)}</div></div></section>
    <section className="band"><div className="wrap split2"><div><p className="meta">Partner with us</p><h2 className="h2" style={{ margin: '12px 0 16px' }}>Hotels, operators and investors</h2><p className="muted">Tell us about your property or company and we&apos;ll be in touch when partner onboarding opens.</p></div><ContactForm /></div></section>
  </>);
}
