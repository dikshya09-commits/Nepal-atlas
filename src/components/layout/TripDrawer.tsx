import Link from '@/lib/link';
import { useEffect, useRef } from 'react';
import { useUI } from '@/components/providers/UIProvider';
import { useTrip } from '@/components/providers/TripProvider';
import { TripSettings, TripList, Budget, EmptyTrip } from '@/components/trip/TripParts';
import { Close } from '@/components/ui/Icons';

export default function TripDrawer() {
  const { tripOpen, closeTrip, openTrip } = useUI(); const { trip } = useTrip();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (tripOpen) setTimeout(() => closeRef.current?.focus(), 50); }, [tripOpen]);
  const n = trip.items.length;
  return (<>
    <div className={`scrim${tripOpen ? ' on' : ''}`} onClick={closeTrip} />
    <aside className={`drawer${tripOpen ? ' open' : ''}`} aria-label="My Trip" aria-hidden={!tripOpen}>
      <div className="dh"><div><p className="meta">Trip planner</p><h3 className="h3">My Trip</h3></div><button ref={closeRef} className="x" onClick={closeTrip} aria-label="Close My Trip"><Close /></button></div>
      <div className="db">{n ? <><TripSettings idp="dr" /><TripList /><div><p className="meta" style={{ marginBottom: 10 }}>Estimated budget</p><Budget /></div></> : <EmptyTrip />}</div>
      <div className="df"><Link className="btn btn-d" href="/planner" style={{ justifyContent: 'center' }}>Open full planner</Link></div>
    </aside>
    <button className="btn btn-p fab" onClick={openTrip}>My Trip {n ? `(${n})` : ''}</button>
  </>);
}
