'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens } from '@/data/content';

const AUTO_MS = 5500;

/**
 * Featured-viewer gallery of real player screenshots: one large frame,
 * a thumbnail rail, filters, auto-advance (pauses on hover/focus/touch and
 * with reduced motion) and a full-size lightbox.
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [zoom, setZoom] = useState(false);
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const railRef = useRef(null);

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const current = items[Math.min(index, items.length - 1)];

  useEffect(() => setIndex(0), [filter]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = playing && !hold && !reduced && visible && !zoom && items.length > 1;
  useEffect(() => {
    if (!auto) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % items.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [auto, index, items.length]);

  // Keep the active thumbnail in view inside the rail (without scrolling the page).
  useEffect(() => {
    const rail = railRef.current;
    const active = rail?.querySelector('[aria-current="true"]');
    if (!rail || !active) return;
    const left = active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2;
    rail.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
  }, [index, filter, reduced]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);

  const step = (dir) => setIndex((i) => (i + dir + items.length) % items.length);

  return (
    <div
      className="gallery"
      ref={rootRef}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
      onTouchStart={() => setHold(true)}
    >
      <div className="gallery__bar">
        <div className="gallery__filters" role="group" aria-label="Filter screenshots">
          {screenFilters.map((f) => (
            <button key={f.id} type="button" className={`chip${filter === f.id ? ' chip--active' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="chip__count">{f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length}</span>
            </button>
          ))}
        </div>
        <div className="gallery__controls">
          {!reduced && (
            <button type="button" className="round-btn" onClick={() => setPlaying((v) => !v)} aria-pressed={!playing} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
              <Icon name={playing ? 'pause' : 'play-solid'} />
            </button>
          )}
          <button type="button" className="round-btn" onClick={() => step(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="round-btn" onClick={() => step(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
        </div>
      </div>

      <div className="gallery__stage">
        <button type="button" className="gallery__frame" onClick={() => setZoom(true)} aria-label={`Open full-size screenshot: ${current.title}`}>
          <Image key={current.id} src={current.image} alt={`StreamKing IPTV player screenshot: ${current.title}`} width={1280} height={720} sizes="(max-width: 1000px) 100vw, 760px" className="gallery__img" />
          <span className="gallery__tag"><span className="live-dot" aria-hidden="true" /> {current.tag}</span>
          <span className="gallery__zoom" aria-hidden="true"><Icon name="search" /> Full size</span>
          {auto && <span key={`${current.id}-p`} className="gallery__progress" style={{ '--ms': `${AUTO_MS}ms` }} aria-hidden="true" />}
        </button>
        <div className="gallery__caption" aria-live="polite">
          <span className="gallery__num">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
          <span className="gallery__real"><Icon name="check" /> Real player screenshot</span>
        </div>
      </div>

      <ul className="gallery__rail" ref={railRef} aria-label="Choose a screenshot">
        {items.map((s, i) => (
          <li key={s.id}>
            <button type="button" aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} aria-label={`Show screenshot ${i + 1}: ${s.title}`}>
              <Image src={s.image} alt="" width={320} height={180} sizes="160px" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current.title}
        onClose={() => setZoom(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setZoom(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      >
        {zoom && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`StreamKing IPTV player screenshot: ${current.title}`} width={1280} height={720} sizes="(max-width: 1280px) 94vw, 1200px" />
            <figcaption><strong>{current.title}</strong> — {current.text}</figcaption>
            <button type="button" className="lightbox__close" onClick={() => setZoom(false)} aria-label="Close preview"><Icon name="close" /></button>
            {items.length > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => step(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => step(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
