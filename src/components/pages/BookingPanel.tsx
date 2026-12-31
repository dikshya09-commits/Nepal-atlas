import { useEffect, useState } from 'react';
import { useUI } from '@/components/providers/UIProvider';
import { useTrip } from '@/components/providers/TripProvider';
import { Close } from '@/components/ui/Icons';
import type { Hotel } from '@/lib/types';
import { addDays, nice, parseD, usd, ymd } from '@/lib/format';

/* Booking-ready UI only. No availability check, no reservation, no payment — the future
   backend endpoint (POST /api/bookings) plugs in at onSubmit. */
export default function BookingPanel({ h }: { h: Hotel }) {
  const { modal, closeModal, openTrip } = useUI(); const { has, toggle, set } = useTrip();
  const [ci, setCi] = useState(''); const [co, setCo] = useState(''); const [today, setToday] = useState('');
  const [g, setG] = useState(2); const [k, setK] = useState(0);
  useEffect(() => { const t = new Date(), a = addDays(t, 21); setToday(ymd(t)); setCi(ymd(a)); setCo(ymd(addDays(a, 3))); }, []);
  const room = h.rooms[k], a = parseD(ci), b = parseD(co);
  const n = a && b ? Math.round((+b - +a) / 864e5) : 0, rooms = Math.ceil(g / room.sleeps);
  const err = !a || !b ? 'Choose both dates.' : n < 1 ? 'Check-out must be after check-in.' : n > 30 ? 'Stays over 30 nights need a custom request.' : '';
  const base = room.price * n * rooms, svc = base * 0.1, vat = (base + svc) * 0.13, tot = base + svc + vat;
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); if (err || !a || !b) return;
    modal(<div className="pad">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 12 }}><div><p className="meta">Booking preview · prototype</p><h3 className="h2" style={{ fontSize: 32, marginTop: 8 }}>Your stay summary</h3></div><button className="x" onClick={closeModal} aria-label="Close"><Close /></button></div>
      <div className="pill-note">This is a frontend prototype. No reservation has been made, no room is held and no payment has been taken.</div>
      <div className="facts-t"><div><span className="meta">Stay</span><b>{h.name}</b></div><div><span className="meta">Room</span><b>{room.name}{rooms > 1 ? ` × ${rooms}` : ''}</b></div><div><span className="meta">Dates</span><b>{nice(a)} – {nice(b)}</b></div><div><span className="meta">Guests · total</span><b>{g} · {usd(tot)}</b></div></div>
      <div className="ctas"><button className="btn btn-p" onClick={() => { if (!has('h', h.id)) toggle('h', h.id); set('start', ci); set('end', co); closeModal(); openTrip(); }}>Add stay & dates to My Trip</button><button className="btn btn-g" onClick={closeModal}>Keep browsing</button></div>
    </div>);
  };
  return (
    <aside className="panel sticky" aria-label="Booking">
      <p className="meta">Booking preview</p><h3 className="h3">{usd(room.price)} <span className="muted" style={{ font: '15px var(--sans)' }}>/ night</span></h3>
      <form className="grid" style={{ gap: 12 }} noValidate onSubmit={submit}>
        <div className="grid g2" style={{ gap: 10 }}>
          <div className="field"><label htmlFor="bci">Check-in</label><input className="input" type="date" id="bci" value={ci} min={today} onChange={e => setCi(e.target.value)} /></div>
          <div className="field"><label htmlFor="bco">Check-out</label><input className="input" type="date" id="bco" value={co} min={ci} onChange={e => setCo(e.target.value)} /></div>
        </div>
        <div className="field"><label htmlFor="bg">Guests</label><select className="input" id="bg" value={g} onChange={e => setG(+e.target.value)}>{[1, 2, 3, 4, 5, 6].map(x => <option key={x} value={x}>{x} guest{x > 1 ? 's' : ''}</option>)}</select></div>
        <fieldset className="rooms" style={{ border: 0, padding: 0, margin: 0 }}><legend className="meta" style={{ marginBottom: 8 }}>Room</legend>
          {h.rooms.map((r, i) => <label key={r.name}><span><input type="radio" name="room" checked={k === i} onChange={() => setK(i)} /> {r.name}<br /><span className="meta">Sleeps {r.sleeps}</span></span><span>{usd(r.price)}</span></label>)}</fieldset>
        {!err && <div className="brk">
          <div><span>{usd(room.price)} × {n} night{n > 1 ? 's' : ''}{rooms > 1 ? ` × ${rooms} rooms` : ''}</span><span>{usd(base)}</span></div>
          <div><span>Service charge (10%, sample)</span><span>{usd(svc)}</span></div><div><span>VAT (13%, sample)</span><span>{usd(vat)}</span></div>
          <div className="tot"><span>Total</span><span>{usd(tot)}</span></div></div>}
        <p className="meta" role="alert" style={{ color: 'var(--terra-ink)' }}>{ci ? err : ''}</p>
        <button className="btn btn-p" type="submit" style={{ justifyContent: 'center' }}>Reserve room</button>
        <p className="meta">Prototype: no room is held, no payment is taken and availability is not checked.</p>
      </form>
    </aside>
  );
}
