import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">StreamKing IPTV</Link> brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ films and series to the TVs, sticks, phones and computers you already own, with <Link href="/plans/">plans from $35</Link> and <Link href="/help/">human help</Link> around the clock.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          <div className="footer-cta">
            <p className="heading-style">Questions before you subscribe?</p>
            <p>Message the team on WhatsApp. A person replies, day or night.</p>
            <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
          </div>
        </div>
        <div className="footer-grid">
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} StreamKing IPTV. All rights reserved.</p>
          <p>Device, app and channel names belong to their owners and appear only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
