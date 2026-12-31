import { useState } from 'react';
import { MapSVG, MapPanel } from '@/components/map/NepalMap';
import { useTrip } from '@/components/providers/TripProvider';
import { useUI } from '@/components/providers/UIProvider';
import { tripDests } from '@/lib/trip';
import type { Guide } from '@/lib/types';

export default function RouteMap({ routes }: { routes: Guide[] }) {
  const { trip } = useTrip(); const { toast } = useUI();
  const [id, setId] = useState(routes[0].slug); const [sel, setSel] = useState<string | null>(null);
  const route = id === 'mine' ? tripDests(trip) : routes.find(r => r.slug === id)!.route!;
  const pick = (k: string) => { setId(k); setSel(null); if (k === 'mine' && tripDests(trip).length < 2) toast('Save two or more destinations to draw your route'); };
  const shown = sel || route[0] || 'kathmandu';
  return (<>
    <div className="chips" style={{ marginBottom: 18 }}>
      {routes.map(g => <button key={g.slug} className="chip" aria-pressed={id === g.slug} onClick={() => pick(g.slug)}>{g.title}</button>)}
      <button className="chip" aria-pressed={id === 'mine'} onClick={() => pick('mine')}>My Trip route</button>
    </div>
    <div className="mapbox"><div className="map"><MapSVG route={route} selected={shown} onPick={setSel} /></div><div className="mpanel" key={shown}><MapPanel slug={shown} /></div></div>
  </>);
}
