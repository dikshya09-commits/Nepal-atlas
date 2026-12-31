/* Renders heading text as word spans so GSAP can reveal it word by word (no DOM mutation). */
export default function Split({ as: Tag = 'h2', className = '', style, children }: { as?: 'h1' | 'h2' | 'h3'; className?: string; style?: React.CSSProperties; children: string }) {
  const cls = className || (Tag === 'h2' ? 'h2' : '');
  const lines = children.split('\n');
  return (
    <Tag className={`split ${cls}`} style={style} aria-label={children.replace('\n', ' ')}>
      {lines.map((l, li) => (
        <span key={li} aria-hidden="true">
          {l.split(' ').map((w, wi) => <span key={wi}><span className="w"><span>{w}</span></span>{wi < l.split(' ').length - 1 ? ' ' : ''}</span>)}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  );
}
