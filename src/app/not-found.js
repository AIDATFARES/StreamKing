import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'StreamKing IPTV | Page Not Found (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="crown" /></span>4</p>
      <h1>This page has left the throne room</h1>
      <p className="lead">The link may be old or mistyped. These pages will get you back to watching.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">StreamKing IPTV home <Icon name="arrow" /></Link>
        <Link href="/plans/" className="btn btn--secondary">Plans &amp; pricing</Link>
        <Link href="/help/" className="btn btn--ghost">Help Center</Link>
      </div>
    </section>
  );
}
