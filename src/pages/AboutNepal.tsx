import { useTitle } from '@/lib/useTitle';
import PageHero from '@/components/ui/PageHero';
import Split from '@/components/ui/Split';
import { destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

const PROF: [number, number, string][] = [[0, 59, 'Terai'], [12, 150, ''], [22, 1800, 'Mahabharat range'], [30, 900, ''], [40, 1400, 'Kathmandu'], [52, 2200, ''], [62, 3440, 'Namche'], [72, 5364, 'Base Camp'], [82, 8849, 'Everest'], [92, 6000, ''], [100, 5000, 'Tibetan plateau']];
const FACTS = [['Capital', 'Kathmandu'], ['Area', '≈ 147,516 km²'], ['Highest point', 'Everest, 8,849 m'], ['Lowest point', '≈ 59 m (Kechana Kalan)'], ['Provinces', '7'], ['Currency', 'Nepalese rupee (NPR)'], ['Time zone', 'UTC +5:45'], ['Official language', 'Nepali, with 120+ languages spoken']];
const FEST = [['Dashain', 'Sep–Oct', 'The biggest Hindu festival — family, kites and blessings.'], ['Tihar', 'Oct–Nov', 'Festival of lights, honouring crows, dogs, cows and siblings.'], ['Chhath', 'Oct–Nov', 'Offerings to the sun at dawn, especially in the Terai.'], ['Losar', 'Jan–Mar', 'Tibetan, Sherpa and Gurung new year celebrations.'], ['Holi', 'Mar', 'Colours and water in the streets.'], ['Buddha Jayanti', 'Apr–May', "The Buddha's birthday, celebrated in Lumbini and at the stupas."], ['Indra Jatra', 'Sep', 'Masked dances and the Kumari chariot in Kathmandu.']];

export default function AboutNepal() {
  useTitle('About Nepal');
  const pts = PROF.map(([x, h]) => `${x * 10},${280 - (h / 8849) * 240}`).join(' ');
  return (<>
    <PageHero svg={destScene(destBySlug('everest'), 'about')} src={img.page('about-nepal')} crumbs={[[null, 'About Nepal']]} title="About Nepal" lead="A landlocked country between India and China, where the Himalaya meets the plains of the Ganges." />
    <section className="band"><div className="wrap"><div className="facts-t" data-stagger>{FACTS.map(([k, v]) => <div key={k}><span className="meta">{k}</span><b>{v}</b></div>)}</div></div></section>
    <section className="band green"><div className="wrap"><p className="meta">South to north</p><Split style={{ margin: '12px 0 30px' }}>Three landscapes in 200 kilometres</Split>
      <div className="elev" data-reveal><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-label="Elevation profile from the Terai to Everest"><polygon points={`0,300 ${pts} 1000,300`} fill="rgba(247,245,239,.14)" /><polyline points={pts} fill="none" stroke="#D9A441" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg></div>
      <div className="grid g4" style={{ marginTop: 14 }}>{[0, 4, 7, 8].map(i => <div key={i}><b style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>{PROF[i][2]}</b><p className="meta">{PROF[i][1].toLocaleString('en-US')} m</p></div>)}</div>
      <div className="grid g3" style={{ marginTop: 48 }}>{[['Terai', 'Hot, flat lowlands along the Indian border: rice fields, sal forests, Chitwan and Bardiya national parks, Lumbini and Janakpur.'], ['Hills', 'The Mahabharat and middle hills where most Nepalis live: terraced farms, Kathmandu Valley, Pokhara and Bandipur.'], ['Himalaya', 'The high mountains and trans-Himalayan valleys: Everest, Annapurna, Mustang and eight of the fourteen 8,000-m peaks.']].map(([t, p]) => <div key={t}><h3 className="h3">{t}</h3><p style={{ color: '#dfe7e2', marginTop: 8 }}>{p}</p></div>)}</div>
    </div></section>
    <section className="band"><div className="wrap split2">
      <div><p className="meta">Festivals</p><Split style={{ margin: '12px 0 26px' }}>A calendar full of celebration</Split>
        <div className="list-rows">{FEST.map(([n, m, t]) => <div key={n} className="lr" style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}><div><b style={{ fontSize: 20 }}>{n}</b><p className="muted">{t}</p></div><span className="meta">{m}</span></div>)}</div>
        <p className="meta" style={{ marginTop: 12 }}>Dates follow the lunar calendar and shift each year.</p></div>
      <div className="grid" style={{ gap: 24 }}>
        <div className="panel"><p className="meta">Practical</p><div className="brk">{[['Power', '230 V · plugs C, D, M'], ['Emergency (police)', '100'], ['Tourist police', '1144'], ['Driving side', 'Left'], ['Tipping', 'Appreciated, ~10%']].map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}</div></div>
        <div className="panel"><p className="meta">Travel responsibly</p><ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}><li>Carry out your rubbish on trails; refill water instead of buying plastic.</li><li>Hire licensed local guides and porters, and pay fairly.</li><li>Ask before photographing people and rituals.</li><li>Dress modestly at religious sites.</li></ul></div>
      </div>
    </div></section>
  </>);
}
