import { useState } from 'react';
import { useUI } from '@/components/providers/UIProvider';

/* Future: POST to /api/partners on the Express backend. */
export default function ContactForm() {
  const { modal, closeModal } = useUI(); const [err, setErr] = useState('');
  return (
    <form className="panel" noValidate onSubmit={e => {
      e.preventDefault(); const fd = new FormData(e.currentTarget); const n = String(fd.get('name') || '').trim(), m = String(fd.get('email') || '').trim();
      if (!n || !/^\S+@\S+\.\S+$/.test(m)) { setErr('Please add your name and a valid email.'); return; } setErr(''); e.currentTarget.reset();
      modal(<div className="pad"><h3 className="h3">Thanks, {n}</h3><p className="muted">This prototype has no backend, so your message was not sent anywhere. In production it would reach the partnerships team.</p><button className="btn btn-d" onClick={closeModal}>Close</button></div>);
    }}>
      <div className="field"><label htmlFor="cn">Name</label><input className="input" id="cn" name="name" required /></div>
      <div className="field"><label htmlFor="cm">Email</label><input className="input" id="cm" name="email" type="email" required /></div>
      <div className="field"><label htmlFor="ct">I am a…</label><select className="input" id="ct" name="role"><option>Hotel or homestay</option><option>Tour operator</option><option>Investor</option><option>Traveller</option></select></div>
      <p className="meta" role="alert" style={{ color: 'var(--terra-ink)' }}>{err}</p><button className="btn btn-p" type="submit">Send</button>
    </form>
  );
}
