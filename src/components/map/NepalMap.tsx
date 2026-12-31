import Link from '@/lib/link';
import { useState } from 'react';
import { catalog, destBySlug } from '@/lib/api';
import Scene from '@/components/ui/Scene';
import { SaveButton } from '@/components/ui/bits';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

const BORDER: [number, number][] = [[80.06, 28.83], [80.5, 29.8], [81.2, 30.2], [82.1, 30.3], [83.0, 29.6], [83.6, 29.2], [84.2, 28.9], [85.0, 28.6], [85.4, 28.3], [86.0, 27.95], [86.7, 28.1], [87.2, 27.85], [88.1, 27.9], [88.2, 26.75], [87.6, 26.4], [86.5, 26.55], [85.6, 26.85], [84.6, 27.35], [84.1, 27.5], [83.3, 27.35], [82.7, 27.5], [81.9, 27.85], [81.2, 28.4], [80.5, 28.6]];
const PEAKS: [string, number, number][] = [['Everest', 86.93, 27.99], ['Kangchenjunga', 88.15, 27.7], ['Makalu', 87.09, 27.89], ['Cho Oyu', 86.66, 28.09], ['Dhaulagiri', 83.49, 28.7], ['Manaslu', 84.56, 28.55], ['Annapurna', 83.82, 28.6]];
import { pj } from '@/lib/geo';
const LAB: Record<string, [number, number, 'start' | 'middle' | 'end']> = { kathmandu: [0, -18, 'middle'], patan: [-12, 20, 'end'], bhaktapur: [14, 20, 'start'], nagarkot: [14, -6, 'start'], bandipur: [-14, 5, 'end'], chitwan: [-14, 5, 'end'] };

export function MapSVG({ route = [], selected, onPick, viewBox }: { route?: string[]; selected?: string; onPick?: (slug: string) => void; viewBox?: string }) {
  const poly = BORDER.map(p => pj(...p).map(v => v.toFixed(1)).join(',')).join(' ');
  const rp = route.map(id => pj(...destBySlug(id).coords));
  const path = rp.length > 1 ? 'M' + rp.map((p, i) => { if (!i) return p.join(','); const q = rp[i - 1]; return `Q${(p[0] + q[0]) / 2},${Math.min(p[1], q[1]) - 40} ${p.join(',')}`; }).join(' ') : '';
  const lbl = { font: '12px var(--mono)', fill: 'var(--muted)' };
  return (
    <svg viewBox={viewBox || '0 0 1000 590'} role="group" aria-label="Map of Nepal with destination markers">
      <polygon className="np" points={poly} />
      <text x="560" y="150" style={lbl}>HIGH HIMALAYA</text><text x="380" y="330" style={lbl}>MIDDLE HILLS</text><text x="620" y="520" style={lbl}>TERAI</text>
      {PEAKS.map(([n, lo, la]) => { const [x, y] = pj(lo, la); return <path key={n} d={`M${x - 9},${y + 6} L${x},${y - 10} L${x + 9},${y + 6}Z`} fill="var(--muted)" opacity=".55"><title>{n}</title></path>; })}
      {path && <path className="route" d={path} />}
      {catalog.destinations.map(d => { const [x, y] = pj(...d.coords); const l = LAB[d.slug] || [14, 5, 'start'];
        return <g key={d.slug} className={`mk${selected === d.slug ? ' on' : ''}`} tabIndex={0} role="button" aria-label={d.name}
          onClick={() => onPick?.(d.slug)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick?.(d.slug); } }}>
          <circle className="p" cx={x} cy={y} r="16" /><circle className="d" cx={x} cy={y} r="8" /><text x={x + l[0]} y={y + l[1]} textAnchor={l[2]}>{d.name.replace(' Region', '')}</text></g>; })}
    </svg>
  );
}
export function MapPanel({ slug }: { slug: string }) {
  const d = destBySlug(slug);
  return (<>
    <Scene svg={destScene(d, 'map')} src={img.destCard(d.slug)} alt={d.name} style={{ aspectRatio: '16/10' }} />
    <p className="meta">{d.region} · {d.altitude}</p><h3 className="h3">{d.name}</h3><p className="muted">{d.short}</p><p className="meta">Best: {d.bestText}</p>
    <div className="ctas"><Link className="btn btn-p btn-s" href={`/destinations/${d.slug}`}>Explore {d.name}</Link><SaveButton t="d" id={d.slug} name={d.name} /></div>
  </>);
}
export default function MapExplorer({ initial = 'pokhara', route = [] }: { initial?: string; route?: string[] }) {
  const [sel, setSel] = useState(initial);
  return (
    <div className="mapbox">
      <div className="map"><MapSVG route={route} selected={sel} onPick={setSel} /></div>
      <div className="mpanel" key={sel}><MapPanel slug={sel} /></div>
    </div>
  );
}
