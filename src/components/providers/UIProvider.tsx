import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from '@/lib/nav';

type Ctx = {
  toast: (m: string) => void; modalNode: React.ReactNode; toastMsg: string; toastOn: boolean;
  modal: (node: React.ReactNode) => void; closeModal: () => void;
  searchOpen: boolean; openSearch: (q?: string, kind?: string) => void; closeSearch: () => void; searchSeed: { q: string; kind: string };
  tripOpen: boolean; openTrip: () => void; closeTrip: () => void;
};
const UICtx = createContext<Ctx | null>(null);
export const useUI = () => { const c = useContext(UICtx); if (!c) throw new Error('useUI outside UIProvider'); return c; };

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState(''); const [toastOn, setToastOn] = useState(false); const tt = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [modalNode, setModalNode] = useState<React.ReactNode>(null);
  const [searchOpen, setSearchOpen] = useState(false); const [searchSeed, setSeed] = useState({ q: '', kind: 'All' });
  const [tripOpen, setTripOpen] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  const toast = useCallback((m: string) => { setMsg(m); setToastOn(true); clearTimeout(tt.current); tt.current = setTimeout(() => setToastOn(false), 2400); }, []);
  const modal = useCallback((n: React.ReactNode) => { lastFocus.current = document.activeElement as HTMLElement; setModalNode(n); }, []);
  const closeModal = useCallback(() => { setModalNode(null); lastFocus.current?.focus?.(); }, []);
  const openSearch = useCallback((q = '', kind = 'All') => { setSeed({ q, kind }); setSearchOpen(true); }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openTrip = useCallback(() => { lastFocus.current = document.activeElement as HTMLElement; setTripOpen(true); }, []);
  const closeTrip = useCallback(() => { setTripOpen(false); lastFocus.current?.focus?.(); }, []);

  useEffect(() => { setModalNode(null); setSearchOpen(false); setTripOpen(false); }, [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setModalNode(null); setSearchOpen(false); setTripOpen(false); }
      const tag = (document.activeElement as HTMLElement)?.tagName;
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); openSearch(); }
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [openSearch]);

  return (
    <UICtx.Provider value={{ toast, modalNode, toastMsg: msg, toastOn, modal, closeModal, searchOpen, openSearch, closeSearch, searchSeed, tripOpen, openTrip, closeTrip }}>
      {children}
    </UICtx.Provider>
  );
}

/* Rendered inside TripProvider (see app/layout.tsx) so modal content can use trip state. */
export function ModalHost() {
  const { modalNode, closeModal, toastMsg, toastOn } = useUI();
  return (<>
    <div className={`modal${modalNode ? ' open' : ''}`} role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget) closeModal(); }}>
      <div className="box">{modalNode}</div>
    </div>
    <div className={`toast${toastOn ? ' on' : ''}`} role="status" aria-live="polite">{toastMsg}</div>
  </>);
}
