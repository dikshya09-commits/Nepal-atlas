import { useMemo } from 'react';
import { useLocation, useNavigate, useSearchParams as useRRSearchParams } from 'react-router-dom';

export const usePathname = () => useLocation().pathname;
export const useSearchParams = () => useRRSearchParams()[0];
export function useRouter() {
  const nav = useNavigate();
  return useMemo(() => ({ push: (href: string) => nav(href) }), [nav]);
}
