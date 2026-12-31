import Link from '@/lib/link';
import { useTrip } from '@/components/providers/TripProvider';
import type { TripItemType } from '@/lib/types';
import { Heart } from './Icons';
import { MON } from '@/lib/format';

export const Sample = () => <span className="sample" title="Illustrative prototype data — not real or verified">Sample data</span>;
export const Tags = ({ items }: { items: string[] }) => <>{items.map(x => <span key={x} className="tag">{x}</span>)}</>;

export function SaveButton({ t, id, name }: { t: TripItemType; id: string; name: string }) {
  const { has, toggle } = useTrip();
  return <button className="save" aria-pressed={has(t, id)} aria-label={`Save ${name} to My Trip`} onClick={e => { e.preventDefault(); toggle(t, id); }}><Heart /></button>;
}
export function SaveText({ t, id, className = 'btn btn-p', on = 'In My Trip', off = 'Add to My Trip' }: { t: TripItemType; id: string; className?: string; on?: string; off?: string }) {
  const { has, toggle } = useTrip();
  return <button className={className} onClick={() => toggle(t, id)}>{has(t, id) ? on : off}</button>;
}
export function LoadRoute({ slug, className = 'btn btn-p btn-s', children = 'Load into My Trip' }: { slug: string; className?: string; children?: React.ReactNode }) {
  const { loadRoute } = useTrip();
  return <button className={className} onClick={() => loadRoute(slug)}>{children}</button>;
}
export function Chips({ list, value, onPick }: { list: string[]; value: string; onPick: (v: string) => void }) {
  return <div className="chips" role="group">{list.map(c => <button key={c} className="chip" aria-pressed={c === value} onClick={() => onPick(c)}>{c}</button>)}</div>;
}
export function Empty({ msg, onReset }: { msg: string; onReset: () => void }) {
  return <div className="empty"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 50 L26 18 L34 30 L42 16 L58 50Z" /><circle cx="46" cy="44" r="8" /><path d="M52 50l6 6" /></svg>
    <h3 className="h3">No matches</h3><p className="muted">{msg}</p><button className="btn btn-d btn-s" onClick={onReset}>Clear filters</button></div>;
}
export const Skeleton = ({ n = 3 }: { n?: number }) => <div className="grid g3">{Array.from({ length: n }, (_, i) => <div key={i} className="skel" />)}</div>;
export const Months = ({ best }: { best: number[] }) => <div className="months">{MON.map((m, i) => <div key={m} className={best.includes(i + 1) ? 'y' : ''}>{m}</div>)}</div>;
export const Crumbs = ({ items }: { items: [string | null, string][] }) => (
  <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span>
    {items.map(([h, n], i) => h ? <span key={i} style={{ display: 'contents' }}><Link href={h}>{n}</Link><span>/</span></span> : <span key={i}>{n}</span>)}</nav>
);
