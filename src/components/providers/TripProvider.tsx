import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Trip, TripItemType } from '@/lib/types';
import { getItem } from '@/lib/trip';
import { catalog } from '@/lib/api';
import { addDays, ymd } from '@/lib/format';
import { useUI } from './UIProvider';

const KEY = 'nepal-atlas-trip-v1';
const EMPTY: Trip = { items: [], start: '', end: '', pax: 2, style: 'mid' };
type Ctx = {
  trip: Trip; ready: boolean;
  has: (t: TripItemType, id: string) => boolean;
  toggle: (t: TripItemType, id: string) => void;
  remove: (t: TripItemType, id: string) => void;
  set: <K extends keyof Trip>(k: K, v: Trip[K]) => void;
  move: (from: number, to: number) => void;
  step: (index: number, dir: number) => void;
  loadRoute: (guideSlug: string) => void;
  clear: () => void;
};
const TripCtx = createContext<Ctx | null>(null);
export const useTrip = () => { const c = useContext(TripCtx); if (!c) throw new Error('useTrip outside TripProvider'); return c; };

export function TripProvider({ children }: { children: React.ReactNode }) {
  const { toast, openTrip } = useUI();
  const [trip, setTrip] = useState<Trip>(EMPTY);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const t = JSON.parse(localStorage.getItem(KEY) || 'null'); if (t && Array.isArray(t.items)) setTrip({ ...EMPTY, ...t }); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(trip)); } catch {} }, [trip, ready]);

  const has = useCallback((t: TripItemType, id: string) => trip.items.some(i => i.t === t && i.id === id), [trip]);
  const toggle = useCallback((t: TripItemType, id: string) => {
    const o = getItem(t, id); if (!o) return;
    setTrip(p => {
      if (p.items.some(i => i.t === t && i.id === id)) { toast(`Removed ${o.name} from My Trip`); return { ...p, items: p.items.filter(i => !(i.t === t && i.id === id)) }; }
      toast(`Saved ${o.name} to My Trip`);
      const items = [...p.items, { t, id }];
      if (t !== 'd' && o.destination && !items.some(i => i.t === 'd' && i.id === o.destination)) items.push({ t: 'd', id: o.destination });
      return { ...p, items };
    });
  }, [toast]);
  const remove = useCallback((t: TripItemType, id: string) => setTrip(p => ({ ...p, items: p.items.filter(i => !(i.t === t && i.id === id)) })), []);
  const set = useCallback(<K extends keyof Trip>(k: K, v: Trip[K]) => setTrip(p => ({ ...p, [k]: v })), []);
  const move = useCallback((a: number, b: number) => setTrip(p => { if (a === b) return p; const items = [...p.items]; const [x] = items.splice(a, 1); items.splice(b, 0, x); return { ...p, items }; }), []);
  const step = useCallback((i: number, dir: number) => setTrip(p => {
    const idx = p.items.map((x, k) => (x.t === 'd' ? k : -1)).filter(k => k >= 0), pos = idx.indexOf(i), q = pos + dir;
    if (q < 0 || q >= idx.length) return p; const items = [...p.items]; [items[idx[pos]], items[idx[q]]] = [items[idx[q]], items[idx[pos]]]; return { ...p, items };
  }), []);
  const loadRoute = useCallback((slug: string) => {
    const g = catalog.guides.find(x => x.slug === slug); if (!g?.route) return;
    setTrip(p => {
      const items = [...p.items]; g.route!.forEach(id => { if (!items.some(i => i.t === 'd' && i.id === id)) items.push({ t: 'd', id }); });
      let { start, end } = p;
      if (!start) { const s = addDays(new Date(), 30); start = ymd(s); end = ymd(addDays(s, slug === 'classic-7' ? 7 : slug === 'culture-10' ? 10 : 14)); }
      return { ...p, items, start, end };
    });
    toast(`${g.title} added to My Trip`); openTrip();
  }, [toast, openTrip]);
  const clear = useCallback(() => { setTrip(EMPTY); toast('Trip cleared'); }, [toast]);

  const value = useMemo(() => ({ trip, ready, has, toggle, remove, set, move, step, loadRoute, clear }), [trip, ready, has, toggle, remove, set, move, step, loadRoute, clear]);
  return <TripCtx.Provider value={value}>{children}</TripCtx.Provider>;
}
