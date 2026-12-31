import { useEffect } from 'react';
export function useTitle(title: string) {
  useEffect(() => { document.title = title ? `${title} — Nepal Atlas` : 'Nepal Atlas — Discover Every Side of Nepal'; }, [title]);
}
