import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import { ProjectCover } from './ProjectCover';
import { useVisibleAnimation } from './useVisibleAnimation';

export const pointerState = { x: 0, y: 0, active: false };
let pointerBound = false;

export function ensureGlobalPointer() {
  if (pointerBound || typeof window === 'undefined') return;
  pointerBound = true;
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    pointerState.x = event.clientX;
    pointerState.y = event.clientY;
    pointerState.active = true;
  }, { passive: true });
  document.addEventListener('pointerleave', () => {
    pointerState.active = false;
  });
}

const tiles = [
  [86, 47, 15, -4, 80, 33, 30, 8, -6, 8.5, 1.08],
  [72, 73, 15.7, 4, 72, 66, 44, -9, 7, 10, 0.72],
  [29, 74, 13.8, -2, 28, 72, 39, 6, -7, 9, -0.7],
  [14, 43, 11.3, 4, 20, 34, 28, -8, -4, 11, -1.05],
  [52, 20, 9.5, -3, 51, 21, 31, 5, 8, 9.5, 0.42],
];

export function Underline({ draw = false }: { draw?: boolean }) {
  return <svg className={`underline${draw ? ' scroll-stroke' : ''}`} viewBox="0 0 245 38" aria-hidden="true">
    <path pathLength={1} d="M5 28 Q114 12 239 8" />
    <path pathLength={1} d="M12 34 Q121 9 239 6" />
  </svg>;
}

export function Star() {
  return <svg className="star" viewBox="0 0 64 64" aria-hidden="true"><path d="m28 3 11 2-2 17 15-10 7 10-17 10 18 4-3 12-18-6 6 16-12 4-5-18-11 12-9-7 12-14-17-1 1-12 18 3-7-16 11-5 6 16z" /></svg>;
}

export function Wordmark({ reactive = false }: { reactive?: boolean }) {
  return <span className="wordmark">{reactive
    ? Array.from('DARWIN', (letter, i) => <span key={letter} style={{ '--letter-offset': i - 2.5, '--letter-index': i, '--letter-wave': i % 2 ? 1 : -1 } as CSSProperties}>{letter}</span>)
    : 'DARWIN'}</span>;
}

function Hero() {
  const hero = useRef<HTMLElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number>();
  const [focused, setFocused] = useState<number>();
  const [inView, setInView] = useState(true);
  const highlighted = hovered ?? focused;

  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    orbit.current?.style.setProperty('--dx', `${(event.clientX / innerWidth - 0.5) * 21}px`);
    orbit.current?.style.setProperty('--dy', `${(event.clientY / innerHeight - 0.5) * 17}px`);
  }

  return (
    <section ref={hero} className="home-hero" id="top" aria-labelledby="home-title" data-in-view={inView} data-project-highlight={highlighted !== undefined} onPointerMove={move} onPointerLeave={() => {
      setHovered(undefined);
      orbit.current?.style.removeProperty('--dx');
      orbit.current?.style.removeProperty('--dy');
    }}>
      <div className="hero-orbit" ref={orbit}>
        {PROJECTS.slice(0, tiles.length).map((project, i) => {
          const [x, y, width, rotation, mx, my, mw, driftX, driftY, period, response] = tiles[i];
          return <a key={project.id} className="orbit-tile" href={`#case/${project.id}`} id={`hero-${project.id}`} aria-label={project.title}
            data-project-link data-highlighted={highlighted === i}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(i); }}
            onPointerLeave={() => setHovered(previous => previous === i ? undefined : previous)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setFocused(i); }}
            onBlur={() => setFocused(undefined)}
            style={{
            '--x': x, '--y': y, '--w': `${width}%`, '--r': `${rotation}deg`,
            '--mx': mx, '--my': my, '--mw': `${mw}%`, '--delay': `${i * 42}ms`,
            '--base-angle': `${i * 72 - 18}deg`,
            '--drift-x': `${driftX}px`, '--drift-y': `${driftY}px`, '--period': `${period}s`,
            '--phase': `${-i * 1.45}s`, '--response': response, '--spiral-direction': i % 2 ? 1 : 0.74,
          } as CSSProperties}>
            <ProjectCover project={project} eager />
            <span className="orbit-caption" aria-hidden="true">{project.title}<span>↗</span></span>
          </a>;
        })}
      </div>
      <div className="hero-identity">
        <svg className="hero-ink" viewBox="0 0 830 306" aria-hidden="true">
          <path className="ink-blue" d="M278 96C355-18 269-35 211 43 150 126 113 246 177 259q25 8 63-28" />
          <path className="ink-orange" d="M777 23c14 51-39 110-103 127-69 19-82 72-39 72 41 0 76-48 56-43-16 3-52 73-100 73q-19 0-34-8" />
          <path className="ink-yellow" d="M6 263q194-38 363-54M18 273q176-49 351-63M655 215q94 5 166-2" />
        </svg>
        <h1 id="home-title" aria-label={PROFILE.name}><Wordmark reactive /></h1>
        <span className="hero-star upper"><Star /></span>
        <span className="hero-star lower"><Star /></span>
        <p>Full-stack developer. Web apps and backend systems.</p>
      </div>
      <div className="hero-bottom page-gutter">
        <p>Full-stack Development<br /><span>and Software Engineering</span></p>
        <a className="under-link" href="#skills">Discover <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

const stack = ['React', 'TypeScript', 'Java', 'Spring Boot', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS', 'Git'];

function Stack() {
  return <section className="stack-band" aria-label="Technologies">
    <ul>{stack.map(name => <li key={name}>{name}</li>)}</ul>
  </section>;
}

const colors = ['#2775ef', '#7c4dff', '#f46b2a'];
const clamp = (value: number, max = 1) => Math.min(max, Math.max(0, value));
const fullTurn = Math.PI * 2;

const skillCurves = [
  (t: number) => [0.79 * Math.sin(t), 0.61 * Math.sin(2 * t + 0.38) + 0.19 * Math.cos(t), 0.35 * Math.cos(2 * t)],
  (t: number) => [0.72 * Math.sin(2 * t) + 0.16 * Math.sin(t), 0.82 * Math.cos(t), 0.38 * Math.sin(3 * t)],
  (t: number) => {
    const radius = 0.69 + 0.16 * Math.sin(3 * t);
    return [radius * Math.cos(t), radius * Math.sin(t), 0.28 * Math.cos(3 * t)];
  },
];

const curveSteps = Array.from({ length: 97 }, (_, i) => skillCurves.map(curve => curve(i / 96 * fullTurn)));

const colorRgb = [
  [39, 117, 239],
  [124, 77, 255],
  [244, 107, 42],
];

function SkillsForm({ active }: { active: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const weights = useRef([1, 0, 0]);
  const colorMix = useRef([39, 117, 239]);
  const pointer = useRef({ x: 0, y: 0 });
  const rectRef = useRef<DOMRect | null>(null);
  const projectedPool = useRef(curveSteps.map(() => ({ sx: 0, sy: 0, depth: 0, radius: 10 })));
  const segmentPool = useRef(Array.from({ length: curveSteps.length - 1 }, (_, i) => ({
    a: null as unknown as { sx: number; sy: number; depth: number; radius: number },
    b: null as unknown as { sx: number; sy: number; depth: number; radius: number },
    depth: 0,
    index: i,
  })));

  useEffect(() => {
    ensureGlobalPointer();
    const updateRect = () => {
      rectRef.current = canvas.current?.getBoundingClientRect() ?? null;
    };
    updateRect();
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect);
    return () => {
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
    };
  }, []);

  useVisibleAnimation(canvas, time => {
    const el = canvas.current;
    const context = el?.getContext('2d');
    if (!el || !context) return;
    weights.current = weights.current.map((weight, index) => {
      const target = Number(index === active);
      return time ? weight + (target - weight) * 0.15 : target;
    });

    const targetRgb = colorRgb[active];
    colorMix.current = colorMix.current.map((c, i) => c + (targetRgb[i] - c) * 0.12);
    const [cr, cg, cb] = colorMix.current;

    let tx = 0;
    let ty = 0;
    const rect = rectRef.current;
    if (rect && pointerState.active && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (rect.width && rect.height && pointerState.x >= rect.left && pointerState.x <= rect.right && pointerState.y >= rect.top && pointerState.y <= rect.bottom) {
        tx = ((pointerState.x - rect.left) / rect.width - 0.5) * 1.4;
        ty = ((pointerState.y - rect.top) / rect.height - 0.5) * 1.1;
      }
    }
    const p = pointer.current;
    p.x += (tx - p.x) * 0.08;
    p.y += (ty - p.y) * 0.08;

    const yaw = time * 0.45 + Math.sin(time * 0.65) * 0.35 + p.x;
    const tilt = -0.32 + Math.sin(time * 0.46) * 0.24 + p.y;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);

    context.setTransform(2, 0, 0, 2, 0, 0);
    context.clearRect(0, 0, 390, 390);

    // Subtle ground shadow for 3D depth
    const shadow = context.createRadialGradient(195, 342, 8, 195, 342, 118);
    shadow.addColorStop(0, 'rgba(18, 18, 17, 0.14)');
    shadow.addColorStop(1, 'rgba(18, 18, 17, 0)');
    context.fillStyle = shadow;
    context.beginPath();
    context.ellipse(195, 342, 118, 20, 0, 0, fullTurn);
    context.fill();

    // Project 3D spine points in place to avoid per-frame allocations
    const projected = projectedPool.current;
    for (let i = 0; i < curveSteps.length; i++) {
      const shapes = curveSteps[i];
      const x = shapes.reduce((sum, point, j) => sum + point[0] * weights.current[j], 0);
      const y = shapes.reduce((sum, point, j) => sum + point[1] * weights.current[j], 0);
      const z = shapes.reduce((sum, point, j) => sum + point[2] * weights.current[j], 0);
      const px = x * cy + z * sy;
      const pz = z * cy - x * sy;
      const py = y * ct - pz * st;
      const depth = pz * ct + y * st;
      const scale = 165 / (1 + depth * 0.28);
      const slot = projected[i];
      slot.sx = 195 + px * scale;
      slot.sy = 185 + py * scale;
      slot.depth = depth;
      slot.radius = Math.max(7, 17 / (1 + depth * 0.28));
    }

    // Depth-sort segments back-to-front in place
    const segments = segmentPool.current;
    for (let i = 0; i < projected.length - 1; i++) {
      const a = projected[i];
      const b = projected[i + 1];
      const seg = segments[i];
      seg.a = a;
      seg.b = b;
      seg.depth = (a.depth + b.depth) * 0.5;
      seg.index = i;
    }
    segments.sort((u, v) => v.depth - u.depth);

    context.lineCap = 'round';
    for (const { a, b, depth, index } of segments) {
      const light = clamp(0.68 - depth * 0.42, 1);
      const r = Math.round(cr * (0.45 + light * 0.55));
      const g = Math.round(cg * (0.45 + light * 0.55));
      const bl = Math.round(cb * (0.45 + light * 0.55));
      const radius = (a.radius + b.radius) * 0.5;

      // Outer shaded 3D tube body
      context.beginPath();
      context.moveTo(a.sx, a.sy);
      context.lineTo(b.sx, b.sy);
      context.strokeStyle = `rgb(${r} ${g} ${bl})`;
      context.lineWidth = radius * 2;
      context.stroke();

      // Lit specular ridge
      context.beginPath();
      context.moveTo(a.sx - radius * 0.25, a.sy - radius * 0.28);
      context.lineTo(b.sx - radius * 0.25, b.sy - radius * 0.28);
      context.strokeStyle = `rgba(255, 255, 255, ${(0.12 + light * 0.34).toFixed(2)})`;
      context.lineWidth = Math.max(1.5, radius * 0.42);
      context.stroke();

      // Subtle wireframe contour ribs for sculptural 3D feel
      if (index % 6 === 0) {
        context.beginPath();
        context.arc(a.sx, a.sy, radius * 0.96, 0, fullTurn);
        context.strokeStyle = `rgba(18, 18, 17, ${(0.08 + light * 0.1).toFixed(2)})`;
        context.lineWidth = 0.9;
        context.stroke();
      }
    }
  });

  return <canvas ref={canvas} width={780} height={780} />;
}

function Skills() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number>();
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const strokes = section.current?.querySelectorAll<SVGSVGElement>('.scroll-stroke');
    if (!strokes?.length) return;

    let frame = 0;
    const draw = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const lengths = Array.from(strokes, stroke => clamp((viewport - stroke.getBoundingClientRect().top) / (viewport * 0.48)));
      strokes.forEach((stroke, i) => stroke.style.setProperty('--ink-length', String(lengths[i])));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <section ref={section} className="skills page-gutter" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Full-stack Development<br />&amp; Engineering</h2>
      <Underline draw />
      <p className="skills-description">I build responsive interfaces, backend services, and browser tools. I work across the stack, from the first layout to implementing and testing the rules behind it.</p>
      <div className="skills-diagram">
        <div className="diagram-art" aria-hidden="true">
          <Star />
          <SkillsForm active={active} />
        </div>
        <div className="skill-buttons">
          {SKILLS.map(({ label, items }, i) => <div key={label}>
            <button type="button" aria-expanded={expanded === i} aria-controls={`skill-items-${i}`} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => {
              setActive(i);
              setExpanded(expanded === i ? undefined : i);
            }} style={{ color: active === i ? colors[i] : undefined }}>{label}</button>
            <div className="skill-panel" data-open={expanded === i} id={`skill-items-${i}`} inert={expanded !== i}>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>)}
        </div>
      </div>
      <p className="skills-foot">
        <svg className="scroll-stroke" viewBox="0 0 46 32" aria-hidden="true"><path pathLength={1} d="M3 21c8 7 26 2 25-9-1-7-10-5-10 0-1 7 12 10 24 4" /></svg>
        I work on the interface and the logic behind it, from keyboard navigation to booking rules and automated tests.
      </p>
    </section>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');

const galleryDoodles = [
  ['#2775ef', 'M257 273C75 397 12 251 84 145 166 24 367-24 328 74q-15 39-52 59'],
  ['#f46b2a', 'M45 258c25 35 119 27 162-19 47-51 31-148 6-121-30 33 7 82 49 27 34-46 56-102 61-138'],
  ['#7c4dff', 'M73 91l84 68m30-122-13 115m-95 65 92-45m-32 106 50-91'],
  ['#f2b705', 'M32 239c92-25 183-40 285-52M47 253c92-30 175-51 276-66'],
];

function WorkGallery() {
  const gallery = useRef<HTMLElement>(null);
  const cards = useRef<Array<HTMLAnchorElement | null>>([]);
  const doodles = useRef<Array<SVGSVGElement | null>>([]);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const suppressTouchClick = useRef(false);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    let position: number | undefined;
    let previousTime = 0;
    let displayedProject = -1;
    const lastProject = PROJECTS.length - 1;
    const update = (time: number) => {
      frame = 0;
      const section = gallery.current;
      if (!section) return;
      const stageHeight = section.firstElementChild?.clientHeight ?? innerHeight;
      const travel = section.offsetHeight - stageHeight;
      const bounds = section.getBoundingClientRect();
      const target = clamp(-bounds.top / Math.max(1, travel)) * lastProject;
      const elapsed = clamp(time - previousTime, 48);
      previousTime = time;
      if (position === undefined || bounds.bottom < 0 || bounds.top > innerHeight || Math.abs(target - position) < 0.002) {
        position = target;
      } else {
        position += (target - position) * (1 - Math.exp(-elapsed / 135));
      }
      const current = position;
      const projectIndex = Math.round(current);
      if (displayedProject !== projectIndex) {
        displayedProject = projectIndex;
        setActive(projectIndex);
      }
      section.style.setProperty('--progress', String(current / lastProject));
      cards.current.forEach((card, i) => {
        if (!card) return;
        const offset = i - current;
        const rotation = Math.max(-1.5, Math.min(1.5, offset * 0.59));
        const recession = 1 - Math.cos(rotation);
        card.style.setProperty('--sweep', `${(Math.sin(rotation) * 55 + offset * 24).toFixed(2)}vw`);
        card.style.setProperty('--lift', `${(-recession * 48).toFixed(2)}vh`);
        card.style.setProperty('--recede', `${(-recession * 650).toFixed(2)}px`);
        card.style.setProperty('--turn', `${(-rotation * 50).toFixed(2)}deg`);
        card.style.setProperty('--tilt', `${(rotation * 9).toFixed(2)}deg`);
        card.style.setProperty('--curve', String(1 + recession * 5));
        card.style.setProperty('--depth', String(20 - Math.round(Math.abs(offset) * 5)));
        card.style.setProperty('--caption-opacity', String(1 - clamp(Math.abs(offset) * 1.47)));
      });

      const inRange = bounds.top <= 0 && bounds.bottom >= stageHeight;
      doodles.current.forEach((svg, i) => {
        if (!svg) return;
        const t = current - i;
        if (!inRange || t <= 0.14 || t >= 0.86) {
          svg.style.setProperty('--doodle-opacity', '0');
          svg.style.setProperty('--doodle-draw', '0');
          return;
        }
        const drawProgress = clamp((t - 0.16) / 0.46);
        const visibility = Math.sin(clamp((t - 0.14) / 0.72) * Math.PI);
        svg.style.setProperty('--doodle-draw', drawProgress.toFixed(3));
        svg.style.setProperty('--doodle-opacity', visibility.toFixed(3));
      });
      if (current !== target) frame = requestAnimationFrame(update);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(performance.now());
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  function goTo(index: number) {
    const section = gallery.current;
    if (!section) return;
    const next = (index + PROJECTS.length) % PROJECTS.length;
    const stageHeight = section.firstElementChild?.clientHeight ?? innerHeight;
    window.scrollTo({ top: section.getBoundingClientRect().top + scrollY + (section.offsetHeight - stageHeight) * next / (PROJECTS.length - 1), behavior: 'smooth' });
  }

  return (
    <section ref={gallery} className="gallery" id="work" aria-labelledby="work-title">
      <div className="gallery-stage" onKeyDown={event => {
        if (reduced || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        goTo(active + (event.key === 'ArrowRight' ? 1 : -1));
      }}>
        <div className="gallery-heading page-gutter">
          <h2 id="work-title">Selected Work</h2>
        </div>
        <div className="gallery-cards" onTouchStart={event => {
          suppressTouchClick.current = false;
          swipeStart.current = event.touches.length === 1
            ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
            : null;
        }} onTouchEnd={event => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (!start || reduced || event.changedTouches.length !== 1) return;
          const { clientX, clientY } = event.changedTouches[0];
          const x = clientX - start.x;
          if (Math.abs(x) < 42 || Math.abs(x) < Math.abs(clientY - start.y) * 1.4) return;
          suppressTouchClick.current = true;
          const next = active + (x < 0 ? 1 : -1);
          if (next >= 0 && next < PROJECTS.length) goTo(next);
        }} onTouchCancel={() => { swipeStart.current = null; }} onClickCapture={event => {
          if (!suppressTouchClick.current || !event.detail) return;
          suppressTouchClick.current = false;
          event.preventDefault();
        }}>
          {galleryDoodles.map(([stroke, path], i) => (
            <svg key={i} ref={node => { doodles.current[i] = node; }} className="gallery-doodle" data-side={i % 2 ? 'right' : 'left'} viewBox="0 0 360 330" aria-hidden="true">
              <path pathLength={1} stroke={stroke} d={path} />
            </svg>
          ))}
          {PROJECTS.map((project, i) => <a key={project.id} href={`#case/${project.id}`} id={`gallery-${project.id}`} data-project-link ref={node => { cards.current[i] = node; }} className="gallery-card" tabIndex={reduced || active === i ? 0 : -1} style={{ '--sweep': `${i * 55}vw`, '--depth': 20 - i } as CSSProperties}>
            <ProjectCover project={project} />
            <div className="gallery-caption">
              <h3>{project.title}</h3><span className="project-arrow" aria-hidden="true">↗</span>
              <p className="mono">{project.category}<i />{project.year}</p>
            </div>
          </a>)}
        </div>
        <div className="gallery-controls page-gutter">
          <div className="gallery-counter"><span>{pad(active + 1)}</span><div><i /></div><small>{pad(PROJECTS.length)}</small></div>
          <button className="mono gallery-scroll" type="button" onClick={() => active < PROJECTS.length - 1 ? goTo(active + 1) : document.getElementById('beyond')?.scrollIntoView({ behavior: 'smooth' })}>Scroll into the work <span aria-hidden="true">↓</span></button>
          <div className="gallery-arrows">
            <button type="button" disabled={active === 0} aria-label="Previous project" onClick={() => goTo(active - 1)}>←</button>
            <button type="button" disabled={active === PROJECTS.length - 1} aria-label="Next project" onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

const wirePoint = (u: number, v: number) => {
  const r = 113 + 49 * Math.cos(v);
  return [r * Math.cos(u), r * Math.sin(u), 49 * Math.sin(v)];
};
const wireSteps = Array.from({ length: 37 }, (_, i) => i / 36 * fullTurn);
const wireLines = [
  ...Array.from({ length: 12 }, (_, i) => ({
    points: wireSteps.map(u => wirePoint(u, i / 12 * fullTurn)),
    stroke: i % 4 === 0 ? '#f46b2a' : i % 2 === 0 ? '#7c4dff' : 'rgba(246, 244, 239, 0.5)',
  })),
  ...Array.from({ length: 38 }, (_, i) => ({
    points: wireSteps.map(v => wirePoint(i / 38 * fullTurn, v)),
    stroke: 'rgba(246, 244, 239, 0.28)',
  })),
];
const staticWire = wireLines.map(({ points }) => points.map(([x, y, z]) =>
  `${(200 + x * 0.94 - y * 0.22).toFixed(1)},${(165 + x * 0.19 + y * 0.66 - z * 0.79).toFixed(1)}`,
).join(' '));

export function WireStudy({ animated = true }: { animated?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const lines = useRef<Array<SVGPolylineElement | null>>([]);
  const pointer = useRef({ yaw: 0, tilt: 0 });
  const rectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    ensureGlobalPointer();
    const updateRect = () => {
      const el = svg.current;
      const host = el?.closest('figure') ?? el?.parentElement ?? el;
      rectRef.current = host?.getBoundingClientRect() ?? null;
    };
    updateRect();
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect);
    return () => {
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
    };
  }, []);

  useVisibleAnimation(svg, time => {
    let targetYaw = 0;
    let targetTilt = 0;
    const rect = rectRef.current;
    if (rect && pointerState.active && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (rect.width && rect.height && pointerState.x >= rect.left && pointerState.x <= rect.right && pointerState.y >= rect.top && pointerState.y <= rect.bottom) {
        targetYaw = ((pointerState.x - rect.left) / rect.width - 0.5) * 0.95;
        targetTilt = ((pointerState.y - rect.top) / rect.height - 0.5) * 0.65;
      }
    }
    const p = pointer.current;
    p.yaw += (targetYaw - p.yaw) * 0.08;
    p.tilt += (targetTilt - p.tilt) * 0.08;
    const yaw = -0.18 + Math.sin(time * 0.55) * 0.48 + p.yaw;
    const tilt = 0.8 + Math.sin(time * 0.39) * 0.19 + p.tilt;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    wireLines.forEach(({ points }, i) => {
      const line = lines.current[i];
      if (!line) return;
      let depthSum = 0;
      const projected = points.map(([x, y, z]) => {
        const px = x * cy + z * sy;
        const pz = z * cy - x * sy;
        const py = y * ct - pz * st;
        const depth = pz * ct + y * st;
        const scale = 1 / (1 + depth / 800);
        depthSum += depth;
        return `${(200 + (px * 0.96 - py * 0.22) * scale).toFixed(1)},${(165 + (px * 0.22 + py * 0.96) * scale).toFixed(1)}`;
      });
      const light = 0.52 - depthSum / (points.length * 510);
      const ripple = time ? Math.sin(time * 1.06 + i * 0.22) * 0.12 : 0;
      line.setAttribute('points', projected.join(' '));
      line.style.opacity = String(clamp(light + ripple));
    });
  }, animated);

  return <svg ref={svg} viewBox="0 0 400 330" aria-hidden="true">
    {wireLines.map(({ stroke }, i) => <polyline ref={node => { lines.current[i] = node; }} key={i} points={staticWire[i]} stroke={stroke} />)}
  </svg>;
}

export function CodeArt() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const view = canvas.current;
    const container = view?.parentElement;
    const label = container?.querySelector('span');
    const context = view?.getContext('2d');
    const mask = document.createElement('canvas');
    const ink = mask.getContext('2d', { willReadFrequently: true });
    if (!view || !container || !label || !context || !ink) return;

    let particles: Array<{ x: number; y: number; ox: number; oy: number; rx: number; ry: number; spring: number; reach: number; size: number; shade: string; phase: number }> = [];
    let height = 0;
    let width = 0;
    let frame = 0;
    let disposed = false;
    let visible = false;
    let lastDraw = -Infinity;
    let cachedRect: DOMRect | null = null;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    ensureGlobalPointer();
    const updateRect = () => { cachedRect = container.getBoundingClientRect(); };
    window.addEventListener('scroll', updateRect, { passive: true });

    function draw(time: number) {
      if (!context || !container) return;
      const rect = cachedRect ?? (cachedRect = container.getBoundingClientRect());
      let px = 0;
      let py = 0;
      let hovering = false;

      if (pointerState.active && !reduced.matches) {
        px = pointerState.x - rect.left;
        py = pointerState.y - rect.top;
        hovering = px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;
      }

      const interval = hovering ? 16 : 33;
      if (time - lastDraw > interval || reduced.matches) {
        context.clearRect(0, 0, width, height);
        const motion = reduced.matches ? 0 : time / 1150;
        const baseRadius = Math.min(88, Math.max(48, width * 0.085));

        for (const p of particles) {
          let tx = 0;
          let ty = 0;
          let boost = 0;

          if (hovering) {
            const dx = p.x - px;
            const dy = p.y - py;
            const r = baseRadius * p.reach;
            const distSq = dx * dx + dy * dy;
            if (distSq < r * r && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const force = 1 - dist / r;
              const pop = force * force * 30;
              tx = (dx / dist) * pop * 0.55 + p.rx * pop;
              ty = (dy / dist) * pop * 0.55 + p.ry * pop;
              boost = force;
            }
          }

          p.ox += (tx - p.ox) * p.spring;
          p.oy += (ty - p.oy) * p.spring;

          if (boost > 0.45) context.fillStyle = '#4be8a8';
          else if (boost > 0.22) context.fillStyle = '#f2b705';
          else if (boost > 0.1) context.fillStyle = '#f6f4ef';
          else context.fillStyle = p.shade;

          const s = p.size + boost * 1.35;
          context.fillRect(
            p.x + p.ox + Math.sin(motion + p.phase) * .9,
            p.y + p.oy + Math.cos(motion + p.phase) * .9,
            s,
            s,
          );
        }
        lastDraw = time;
      }
      frame = visible && !reduced.matches ? requestAnimationFrame(draw) : 0;
    }

    function resize() {
      if (disposed || !container || !view || !label || !context || !ink) return;
      width = container.clientWidth;
      height = container.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(devicePixelRatio, 2);
      view.width = width * dpr;
      view.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      mask.width = width;
      mask.height = height;
      const size = parseFloat(getComputedStyle(label).fontSize) * .94;
      ink.font = `650 ${size}px "Epilogue Variable"`;
      ink.letterSpacing = `${-size * .05}px`;
      const metrics = ink.measureText('code');
      ink.textAlign = 'center';
      ink.fillText('code', width / 2, height / 2 + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2, width * .88);
      const pixels = ink.getImageData(0, 0, width, height).data;
      const step = Math.max(3.2, size / 76);
      const shades = ['rgba(246, 244, 239, 0.35)', 'rgba(246, 244, 239, 0.55)', 'rgba(246, 244, 239, 0.72)', '#f6f4ef'];
      let seed = 266;
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      particles = [];
      for (let row = 0; row < height; row += step) {
        for (let col = 0; col < width; col += step) {
          const x = Math.floor(col + random() * step);
          const y = Math.floor(row + random() * step);
          if (x >= width || y >= height || pixels[(y * width + x) * 4 + 3] < 100 || random() > .86) continue;
          const angle = random() * Math.PI * 2;
          particles.push({
            x,
            y,
            ox: 0,
            oy: 0,
            rx: Math.cos(angle),
            ry: Math.sin(angle),
            spring: 0.09 + random() * 0.14,
            reach: 0.72 + random() * 0.65,
            size: .55 + random() * Math.min(1.45, step / 3),
            shade: shades[Math.floor(random() * shades.length)],
            phase: random() * 6.28,
          });
        }
      }
      cachedRect = container.getBoundingClientRect();
      setReady(true);
      restart();
    }

    function restart() {
      cancelAnimationFrame(frame);
      lastDraw = -Infinity;
      draw(performance.now());
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    sizeObserver.observe(container);
    visibilityObserver.observe(container);
    reduced.addEventListener('change', restart);
    document.fonts.ready.then(resize);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateRect);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      reduced.removeEventListener('change', restart);
    };
  }, []);

  return <div className={`code-art${ready ? ' code-art-ready' : ''}`} aria-hidden="true"><span>code</span><canvas ref={canvas} /></div>;
}

function Beyond() {
  const darkWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGlobalPointer();
    let frame = 0;
    const syncGlow = () => {
      frame = 0;
      const el = darkWrapRef.current;
      if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = el.getBoundingClientRect();
      if (pointerState.active && rect.width && rect.height && pointerState.x >= rect.left && pointerState.x <= rect.right && pointerState.y >= rect.top && pointerState.y <= rect.bottom) {
        el.style.setProperty('--bg-x', `${((pointerState.x - rect.left) / rect.width * 100).toFixed(2)}%`);
        el.style.setProperty('--bg-y', `${((pointerState.y - rect.top) / rect.height * 100).toFixed(2)}%`);
        el.style.setProperty('--bg-alpha', '1');
      } else {
        el.style.setProperty('--bg-alpha', '0.65');
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(syncGlow); };
    window.addEventListener('pointermove', queue, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', queue);
      window.removeEventListener('scroll', queue);
    };
  }, []);

  return (
    <>
      <section className="archive-link page-gutter" id="beyond" aria-label="Project archive">
        <a href="#work/all"><span className="mono">Project archive</span><strong>Explore All Work</strong><span aria-hidden="true">↗</span></a>
      </section>
      <div ref={darkWrapRef} className="dark reactive-bg">
        <section className="lab-preview">
          <div className="page-gutter">
            <p className="dark-label mono">Lab / Research and learning</p>
            <div className="lab-preview-grid">
              <figure><div className="wire-study"><WireStudy animated /></div><figcaption className="mono">Form study <span aria-hidden="true">▥</span></figcaption></figure>
              <div><h2>Experiments, tools and AI research.</h2><p>My lab brings together coursework and experiments in generative AI, cloud fundamentals, and browser development.</p><p>I use small projects to practise what I’m learning, from working with public APIs to making browser tools work offline.</p></div>
              <p className="lab-scope">Focus areas include AI, cloud fundamentals, and interactive web tools.</p>
              <a className="dark-link" href="#lab">Explore the lab <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
        <section className="code-preview">
        <a className="page-gutter" href="#code">
          <div className="code-preview-top mono"><span>Web design and development</span><span>/Code</span></div>
          <CodeArt />
          <h2 className="sr-only">Code</h2>
          <p>I build websites, browser tools, and backend services, working on appearance, interaction, and functionality together.</p>
          <div className="code-preview-bottom"><span className="mono">Interfaces · Web apps · Backend services</span><span>Explore Code <small className="mono">Go to Code</small></span></div>
        </a>
      </section>
      </div>
    </>
  );
}

export function Home() {
  return <><Hero /><Stack /><Skills /><WorkGallery /><Beyond /></>;
}
