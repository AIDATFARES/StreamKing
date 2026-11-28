'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Crown-and-play mark (same drawing as public/brand/streamking-mark.svg). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="sk-logo__mark">
      <defs>
        <linearGradient id="sk-mark-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6bff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="sk-mark-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#f7c948" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#sk-mark-g)" />
      <path className="sk-logo__crown" d="M15 25 19 13l8 7 5-10 5 10 8-7 4 12Z" fill="url(#sk-mark-c)" stroke="#050a18" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="15" y="27" width="34" height="25" rx="6" fill="#050a18" fillOpacity="0.9" />
      <path d="M28 33.5v12l10-6Z" fill="#f4f7ff" />
    </svg>
  );
}

/** StreamKing IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="sk-logo" aria-label="StreamKing IPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="sk-logo__text">
        <span className="sk-logo__name">Stream<b>King</b></span>
        <span className="sk-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
