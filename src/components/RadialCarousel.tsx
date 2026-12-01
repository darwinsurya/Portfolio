import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATES } from '../data/portfolioData';
import { Reveal } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

const COUNT = CERTIFICATES.length;
const STEP = 360 / COUNT;

const modulo = (value: number, length: number) => ((value % length) + length) % length;

export function RadialCarousel() {
  const [selected, setSelected] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  useEffect(() => {
    const stage = stageRef.current;
    const rings = stage?.querySelector('.radial-rings');
    if (!stage || !rings) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(rings, { '--credential-scroll-angle': '-32deg' }, {
        '--credential-scroll-angle': '40deg',
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
    });

    return () => media.revert();
  }, []);

  const drag = useRef({
    active: false,
    lastAngle: 0,
    startRotation: 0,
    accumulated: 0,
    moved: 0,
    currentRotation: 0,
    pointerId: -1,
  });

  const pulse = useCallback(() => setPulseKey((key) => key + 1), []);

  const angleFromCenter = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return 0;
    const rect = stage.getBoundingClientRect();
    return (
      (Math.atan2(
        clientY - (rect.top + rect.height / 2),
        clientX - (rect.left + rect.width / 2),
      ) *
        180) /
      Math.PI
    );
  };

  const stepBy = useCallback(
    (direction: 1 | -1) => {
      const next = modulo(selectedRef.current + direction, COUNT);
      selectedRef.current = next;
      setSelected(next);
      setRotation((current) => {
        const base = -next * STEP;
        return base + Math.round((current - base) / 360) * 360;
      });
      pulse();
    },
    [pulse],
  );

  const snap = (currentRotation: number) => {
    const index = modulo(Math.round(-currentRotation / STEP), COUNT);
    const base = -index * STEP;
    const target = base + Math.round((currentRotation - base) / 360) * 360;
    selectedRef.current = index;
    setSelected(index);
    setRotation(target);
    pulse();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('a')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const angle = angleFromCenter(event.clientX, event.clientY);
    drag.current = {
      active: true,
      lastAngle: angle,
      startRotation: rotation,
      accumulated: 0,
      moved: 0,
      currentRotation: rotation,
      pointerId: event.pointerId,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;

    const angle = angleFromCenter(event.clientX, event.clientY);
    let delta = angle - drag.current.lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    drag.current.accumulated += delta;
    drag.current.moved += Math.abs(delta);
    drag.current.lastAngle = angle;
    drag.current.currentRotation = drag.current.startRotation + drag.current.accumulated;
    setRotation(drag.current.currentRotation);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(drag.current.pointerId)) {
      event.currentTarget.releasePointerCapture(drag.current.pointerId);
    }
    if (drag.current.moved > 3) snap(drag.current.currentRotation);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    }
  };

  const previewIndex = dragging ? null : hovered ?? focused;
  const activeIndex = previewIndex ?? selected;

  return (
    <section className="section credentials" id="credentials" aria-labelledby="credentials-title">
      <div className="shell">
        <div className="credentials__head">
          <Reveal>
            <h2 className="credentials__title" id="credentials-title">
              <span className="section-index" aria-hidden="true">
                03
              </span>
              Credentials
            </h2>
            <p className="credentials__sub">
              Courses, certificates, and programmes.
            </p>
          </Reveal>

          <Reveal className="credentials__controls" delay={0.1}>
            <span className="mono-label">Drag to rotate</span>
            <button
              type="button"
              className="icon-button"
              onClick={() => stepBy(-1)}
              aria-label="Previous certificate"
            >
              ↺
            </button>
            <button
              type="button"
              className="icon-button"
              onClick={() => stepBy(1)}
              aria-label="Next certificate"
            >
              ↻
            </button>
          </Reveal>
        </div>

        <div className="credentials__grid">
          <Reveal className="radial-wrap" delay={0.08} amount={0.15}>
            <div
              ref={stageRef}
              className={`radial-stage ${dragging ? 'is-dragging' : ''} ${previewIndex !== null ? 'is-previewing' : ''}`}
              role="group"
              aria-roledescription="carousel"
              aria-label="Certificate circle. Drag to rotate, or use the left and right arrow keys."
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={handleKeyDown}
            >
              <div className="radial-rings" aria-hidden="true">
                <span className="radial-ticks" />
                <span className="radial-ring radial-ring--outer" />
                <span className="radial-ring radial-ring--mid" />
                <span className="radial-cross radial-cross--x" />
                <span className="radial-cross radial-cross--y" />
                <span key={`${pulseKey}-${previewIndex ?? ''}`} className="radial-snap" />
              </div>

              {CERTIFICATES.map((certificate, index) => {
                const angle = index * STEP + rotation;
                const previewSide = ['below', 'left', 'above', 'right'][modulo(Math.round(angle / 90), 4)];
                const isActive = index === activeIndex;
                const isPreviewing = index === previewIndex;

                return (
                  <div
                    key={certificate.id}
                    className={`radial-orbit ${isPreviewing ? 'is-previewing' : ''}`}
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <a
                      href={certificate.image}
                      draggable={false}
                      className={`radial-node ${isActive ? 'is-active' : ''}`}
                      data-preview-side={previewSide}
                      style={{ transform: `translate(-50%, -50%) rotate(${-angle}deg)` }}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'touch') setHovered(index);
                      }}
                      onPointerLeave={() => setHovered(null)}
                      onFocus={(event) => {
                        if (event.currentTarget.matches(':focus-visible')) setFocused(index);
                      }}
                      onBlur={() => setFocused(null)}
                      aria-label={`Open full certificate: ${certificate.title}`}
                      aria-current={index === selected ? 'true' : undefined}
                    >
                      {String(index + 1).padStart(2, '0')}
                      <span className="radial-node__preview" aria-hidden="true">
                        <img src={certificate.image} alt="" draggable={false} />
                        <span>{certificate.title}</span>
                        <span className="radial-node__preview-meta">{certificate.issuer} · {certificate.date}</span>
                      </span>
                    </a>
                  </div>
                );
              })}

              <div
                className={`radial-center ${dragging ? 'is-dragging' : ''}`}
                style={
                  { '--credential-progress': `${((activeIndex + 1) / COUNT) * 100}%` } as CSSProperties
                }
              >
                {previewIndex !== null && (
                  <span className="sr-only">Credential {activeIndex + 1} of {COUNT}</span>
                )}
                <span className="radial-center__count" aria-hidden="true">
                  <span className="radial-center__window">
                    <span
                      className="radial-center__digits"
                      style={{ transform: `translateY(${-activeIndex}em)` }}
                    >
                      {CERTIFICATES.map(({ id }, index) => (
                        <span key={id}>{String(index + 1).padStart(2, '0')}</span>
                      ))}
                    </span>
                  </span>
                  <span className="radial-center__total">/ {String(COUNT).padStart(2, '0')}</span>
                </span>
                <span className="radial-center__label mono-label">
                  {dragging ? 'Rotating' : 'Drag to rotate'}
                </span>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
