'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;

/**
 * Accessible segmented control (radiogroup with arrow-key support).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan finder: pick screens and length, see one live result with the price,
 * the monthly equivalent and a WhatsApp button carrying the exact selection.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const planTitle = `${duration.label} · ${screensLabel(devices)}`;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="finder">
      <div className="finder__controls">
        <div className="finder__group">
          <p className="finder__label" id="finder-screens"><span>1</span> How many screens at once?</p>
          <Segmented
            name="screens"
            label="Number of simultaneous screens"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n), sub: n === 1 ? 'Solo viewer' : n === 2 ? 'Couple' : 'Whole home' }))}
          />
        </div>
        <div className="finder__group">
          <p className="finder__label"><span>2</span> How long?</p>
          <Segmented
            name="duration"
            label="Subscription length"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Try it out' : 'Popular') }))}
          />
        </div>
        <ul className="finder__includes">
          {planFeatures().slice(0, 5).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="finder__result" aria-live="polite">
        <div key={pulse} className="finder__result-inner">
          <span className="finder__kicker"><Icon name="crown" /> Your plan</span>
          <H className="finder__title">{planTitle}</H>
          <div className="finder__price">
            {discount && <s className="finder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="finder__amount">{formatted ?? 'On request'}</span>
            <span className="finder__once">one payment</span>
          </div>
          {perMonth && <p className="finder__permonth">Works out at <strong>{perMonth}</strong> a month for {screensLabel(devices)}</p>}
          <div className="finder__tags">
            {discount && <span className="tag tag--gold">10% multi-screen discount · save {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">Save {saving.pct}% vs the {saving.baseMonths}-month plan</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--gold">{pricingConfig.badges[durationId]}</span>}
          </div>
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Get this plan on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={`/order/?plan=${durationId}&devices=${devices}`} className="btn btn--secondary btn--block">
            Use the order form <Icon name="arrow" />
          </Link>
          <p className="finder__note">No card details on this site. The team confirms payment and activation with you in the chat.</p>
        </div>
      </div>
    </div>
  );
}

function PlanCard({ duration, devices, highlighted, badge, features, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  return (
    <article className={`plan${highlighted ? ' plan--king' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      {badge && <span className="plan__badge"><Icon name="crown" /> {badge}</span>}
      <div className="plan__top">
        <span className="plan__brand">StreamKing IPTV</span>
        <H className="plan__name">{duration.label}</H>
        <span className="plan__screens"><Icon name={devices > 1 ? 'screens' : 'tv'} /> {screensLabel(devices)} at the same time</span>
      </div>
      <div className="plan__price">
        {discount && <s className="plan__was">{formatMoney(discount.compareAt)}</s>}
        <span className="plan__amount">{formatted ?? 'On request'}</span>
        {perMonth && <span className="plan__pm">{perMonth} / month</span>}
        {discount && <span className="tag tag--gold">10% off · save {formatMoney(discount.saved)}</span>}
        {!discount && saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
      </div>
      <ul className="plan__list">
        <li><Icon name="check" /> {duration.months} months of full access</li>
        {features.map((f) => (
          <li key={f.text}><Icon name="check" /> {f.text}</li>
        ))}
      </ul>
      <div className="plan__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Buy {duration.label}<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan__order">
          Or use the order form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Plan cards with a screens switch. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
  const features = planFeatures();
  useUrlSync(syncUrl, devices, setDevices);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 150);
  };

  return (
    <div>
      <div className="plans-switch">
        <Segmented
          name="plan-screens"
          label="Show plans for"
          value={devices}
          onChange={change}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Showing plans for {screensLabel(devices)}.</p>
      <div className={`plans${switching ? ' is-switching' : ''}`}>
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            features={features}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
    </div>
  );
}
