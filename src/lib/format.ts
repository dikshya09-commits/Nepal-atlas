export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n: number) => String(n).padStart(2, '0');
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseD = (s?: string) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const nice = (d: Date | null) => (d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '');
export const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/) || [s])[0];
export function monthsOf(s: string): number[] {
  if (/all year/i.test(s)) return MON.map((_, i) => i + 1);
  const out = new Set<number>();
  s.split(',').forEach(part => {
    const m = part.trim().split(/[–-]/).map(x => MON.indexOf(x.trim().slice(0, 3)) + 1);
    if (m[0] > 0) { const b = m[1] > 0 ? m[1] : m[0]; for (let i = m[0]; ; i = (i % 12) + 1) { out.add(i); if (i === b) break; } }
  });
  return [...out];
}
