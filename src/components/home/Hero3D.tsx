import { useEffect, useRef, useState } from 'react';
import { useRouter } from '@/lib/nav';
import { gsap } from 'gsap';
import { heightAt, colorFor, toXZ } from '@/lib/terrain';
import { reduced } from '@/lib/motion';

const MARKERS: [string, string, number, number][] = [['everest', 'Everest', 86.93, 27.99], ['annapurna', 'Annapurna', 83.85, 28.58], ['pokhara', 'Pokhara', 83.99, 28.21], ['kathmandu', 'Kathmandu', 85.32, 27.71], ['chitwan', 'Chitwan', 84.43, 27.53], ['mustang', 'Mustang', 83.95, 29.0]];

/* Interactive Three.js terrain. If WebGL is unavailable, onFail() lets the hero keep its static scene. */
export default function Hero3D({ onReady }: { onReady: (ok: boolean) => void }) {
  const host = useRef<HTMLDivElement>(null); const labels = useRef<HTMLDivElement>(null);
  const router = useRouter(); const [ok, setOk] = useState(false);

  useEffect(() => {
    let disposed = false, raf = 0, running = true; const cleanups: (() => void)[] = [];
    (async () => {
      const el = host.current, lb = labels.current; if (!el || !lb) return;
      const test = document.createElement('canvas');
      if (!(test.getContext('webgl2') || test.getContext('webgl'))) { onReady(false); return; }
      const THREE = await import('three'); if (disposed) return;
      const mobile = matchMedia('(max-width: 700px)').matches, rm = reduced();
      const R = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
      R.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.75)); R.outputColorSpace = THREE.SRGBColorSpace;
      const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xcfd6d8, 110, 300);
      const cam = new THREE.PerspectiveCamera(mobile ? 62 : 48, 1, 0.1, 600); cam.position.set(0, 70, 170);
      const seg = mobile ? 110 : 190;
      const geo = new THREE.PlaneGeometry(300, 200, seg, Math.round(seg * 0.7)); geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color();
      for (let i = 0; i < pos.count; i++) { const h = heightAt(pos.getX(i), pos.getZ(i)); pos.setY(i, h); const [r, g, b] = colorFor(h); c.setRGB(r, g, b, THREE.SRGBColorSpace); col.set([c.r, c.g, c.b], i * 3); }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
      scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.92, metalness: 0 })));
      scene.add(new THREE.HemisphereLight(0xfff1dc, 0x1d3a30, 0.85 * Math.PI));
      const sun = new THREE.DirectionalLight(0xffcf8a, 1.5 * Math.PI); sun.position.set(-80, 70, 30); scene.add(sun);
      const n = mobile ? 400 : 1000, pp = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) pp.set([(Math.random() - 0.5) * 260, 10 + Math.random() * 60, (Math.random() - 0.5) * 200], i * 3);
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
      const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.45, transparent: true, opacity: 0.65, depthWrite: false })); scene.add(pts);
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d')!;
      const gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
      const tex = new THREE.CanvasTexture(cv); const clouds: { s: InstanceType<typeof THREE.Sprite>; v: number }[] = [];
      for (let i = 0; i < (mobile ? 8 : 16); i++) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.28 + Math.random() * 0.2, depthWrite: false }));
        s.position.set((Math.random() - 0.5) * 280, 26 + Math.random() * 22, -70 + Math.random() * 120); s.scale.set(70 + Math.random() * 50, 18 + Math.random() * 10, 1);
        clouds.push({ s, v: 0.02 + Math.random() * 0.04 }); scene.add(s);
      }
      const mg = new THREE.SphereGeometry(0.9, 12, 12), mm = new THREE.MeshBasicMaterial({ color: 0xd9a441 });
      const look = { x: 0, y: 6, z: -20 }, off = { x: 0, y: 0, z: 0 }, base = { x: 0, y: 38, z: 118 }, mouse = { x: 0, y: 0 };
      const marks = MARKERS.map(([id, name, lon, lat]) => {
        const [x, z] = toXZ(lon, lat), y = heightAt(x, z) + 2.5;
        const s = new THREE.Mesh(mg, mm); s.position.set(x, y, z); scene.add(s);
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y - 2.5, z), new THREE.Vector3(x, y, z)]), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })));
        const b = document.createElement('button'); b.className = 'mk3'; b.innerHTML = `<i></i><span>${name}</span>`; b.setAttribute('aria-label', 'Fly to ' + name);
        b.onclick = () => {
          const v = new THREE.Vector3(x, y + 1.5, z);
          if (rm) return router.push(`/destinations/${id}`);
          gsap.to(look, { x: v.x, y: v.y, z: v.z, duration: 1.2, ease: 'power3.inOut' });
          gsap.to(off, { x: v.x * 0.8, y: -10, z: v.z - 50, duration: 1.3, ease: 'power3.inOut', onComplete: () => router.push(`/destinations/${id}`) });
        };
        lb.appendChild(b); return { v: new THREE.Vector3(x, y + 1.5, z), el: b };
      });
      el.appendChild(R.domElement);
      const size = () => { const w = el.clientWidth, h = el.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }; size();
      const pm = (e: PointerEvent) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; };
      addEventListener('pointermove', pm, { passive: true }); addEventListener('resize', size);
      const io = new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) { cancelAnimationFrame(raf); tick(); } }); io.observe(el);
      const t0 = performance.now();
      function tick() {
        if (!running || disposed) return;
        const t = (performance.now() - t0) / 1000;
        cam.position.x += (base.x + off.x + (rm ? 0 : mouse.x * 10 + Math.sin(t * 0.12) * 4) - cam.position.x) * 0.04;
        cam.position.y += (base.y + off.y + (rm ? 0 : -mouse.y * 5) - cam.position.y) * 0.04;
        cam.position.z += (base.z + off.z - cam.position.z) * 0.04;
        cam.lookAt(look.x, look.y, look.z);
        if (!rm) { pts.rotation.y = t * 0.01; pts.position.y = Math.sin(t * 0.3) * 1.5; clouds.forEach(cl => { cl.s.position.x += cl.v; if (cl.s.position.x > 160) cl.s.position.x = -160; }); }
        R.render(scene, cam);
        const w = el!.clientWidth, h = el!.clientHeight;
        marks.forEach(m => { const p = m.v.clone().project(cam); const vis = p.z < 1 && p.x > -1.05 && p.x < 1.05 && p.y > -1 && p.y < 1;
          m.el.style.opacity = vis ? '1' : '0'; m.el.style.transform = `translate(${(p.x * 0.5 + 0.5) * w - 12}px,${(-p.y * 0.5 + 0.5) * h - 12}px)`; });
        raf = requestAnimationFrame(tick);
      }
      tick(); setOk(true); onReady(true);
      cleanups.push(() => { io.disconnect(); removeEventListener('pointermove', pm); removeEventListener('resize', size); R.dispose(); geo.dispose(); pg.dispose(); tex.dispose(); R.domElement.remove(); lb.innerHTML = ''; });
    })().catch(() => onReady(false));
    return () => { disposed = true; cancelAnimationFrame(raf); cleanups.forEach(f => f()); };
  }, [router, onReady]);

  return (<>
    <div className="h3d" ref={host} style={{ opacity: ok ? 1 : 0, transition: 'opacity 1s' }} />
    <div className="labels" ref={labels} />
  </>);
}
