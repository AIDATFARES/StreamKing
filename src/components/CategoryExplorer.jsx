'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { categories, categoryTabs } from '@/data/content';
import { whatsappMessages } from '@/config/site';
import { whatsappUrl } from '@/lib/whatsapp';

/** Tabbed, swipeable carousel of content categories with arrows and a position counter. */
export default function CategoryExplorer({ headingLevel: H = 'h3' }) {
  const [tab, setTab] = useState('all');
  const [pos, setPos] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const trackRef = useRef(null);
  const items = tab === 'all' ? categories : categories.filter((c) => c.tab === tab);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.querySelector('.cat-card');
    if (!card) return;
    const w = card.offsetWidth + 18;
    setPos(Math.min(items.length - 1, Math.round(t.scrollLeft / w)));
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  }, [items.length]);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return undefined;
    t.scrollLeft = 0;
    setPos(0);
    update();
    t.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { t.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [tab, update]);

  const go = (dir) => {
    const t = trackRef.current;
    const card = t?.querySelector('.cat-card');
    if (!t || !card) return;
    t.scrollBy({ left: dir * (card.offsetWidth + 18), behavior: 'smooth' });
  };

  const atStart = pos <= 0;


  return (
    <div className="cats">
      <div className="cats__bar">
        <div className="cats__tabs" role="tablist" aria-label="Content categories">
          {categoryTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`cat-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="cat-panel"
              className={`chip${tab === t.id ? ' chip--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="cats__nav">
          <span className="cats__count" aria-hidden="true">
            {String(pos + 1).padStart(2, '0')} <i>/</i> {String(items.length).padStart(2, '0')}
          </span>
          <button type="button" className="round-btn" onClick={() => go(-1)} disabled={atStart} aria-label="Previous categories">
            <Icon name="arrow" style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button type="button" className="round-btn" onClick={() => go(1)} disabled={atEnd} aria-label="Next categories">
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <div id="cat-panel" role="tabpanel" aria-labelledby={`cat-tab-${tab}`}>
        <ul className="cats__track" ref={trackRef} key={tab}>
          {items.map((c, i) => (
            <li key={c.id} className={`cat-card cat-card--${c.tone}`} style={{ '--i': i }}>
              <span className="cat-card__icon"><Icon name={c.icon} /></span>
              <H className="cat-card__title">{c.title}</H>
              <p>{c.text}</p>
              <a className="cat-card__link" href={whatsappUrl(whatsappMessages.category(c.title.toLowerCase()))} target="_blank" rel="noopener noreferrer">
                Ask what is included <Icon name="arrow" />
                <span className="sr-only"> in {c.title} on WhatsApp (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
