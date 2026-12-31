import Link from '@/lib/link';
export default function Footer() {
  const col = (t: string, links: [string, string][]) => (
    <div><p className="meta" style={{ color: '#8d938d' }}>{t}</p><ul>{links.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
  );
  return (
    <footer className="foot"><div className="wrap">
      <div className="cols">
        <div><Link className="brand" href="/" style={{ color: '#fff' }}>NEPAL ATLAS</Link><p style={{ marginTop: 16, maxWidth: '36ch' }}>Discover every side of Nepal — one country, endless experiences.</p>
          <p className="meta" style={{ marginTop: 16, color: '#8d938d' }}>Interactive prototype. Listings, ratings, prices and availability are illustrative sample data.</p></div>
        {col('Discover', [['/explore', 'Explore Nepal'], ['/destinations', 'All destinations'], ['/places', 'Places to visit'], ['/experiences', 'Experiences']])}
        {col('Taste & stay', [['/food', 'Nepali food'], ['/restaurants', 'Restaurants'], ['/hotels', 'Hotels & stays'], ['/planner', 'Trip planner']])}
        {col('Know before you go', [['/guides', 'Travel guides'], ['/about-nepal', 'About Nepal'], ['/about', 'About us'], ['/credits', 'Photo credits']])}
      </div>
      <div className="sig sig-bot" aria-label="Dikshya"><i />Dikshya<i /></div>
      <div className="bot"><span>© 2026 Nepal Atlas — prototype</span><span className="meta" style={{ color: '#8d938d' }}>28.3949° N · 84.1240° E</span></div>
    </div></footer>
  );
}
