import Scene from './Scene';
import Split from './Split';
import { Crumbs } from './bits';

export default function PageHero({ svg, src, crumbs, title, lead, children, short, tall }:
  { svg: string; src?: string; crumbs?: [string | null, string][]; title: string; lead?: string; children?: React.ReactNode; short?: boolean; tall?: boolean }) {
  return (
    <section className={`phero${short ? ' short' : ''}`} style={tall ? { minHeight: 'clamp(520px,92vh,860px)' } : undefined}>
      <Scene svg={svg} src={src} alt={title} priority sizes="100vw" />
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        <Split as="h1" className="display" style={{ fontSize: 'clamp(44px,7vw,104px)' }}>{title}</Split>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
