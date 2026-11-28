import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'StreamKing IPTV on Firestick: install a player from the Amazon Appstore, paste your login and stream 50,000+ channels in up to 4K. Clear steps and 24/7 help.',
  'android-tv': 'StreamKing IPTV on Android TV & Google TV: get a player from Google Play, sign in and enjoy live TV and 200,000+ movies on the big screen. Simple steps.',
  'samsung-tv': 'StreamKing IPTV on Samsung Smart TV, no extra box: add a player from Samsung Apps, link your playlist and watch in 4K with the TV guide. Easy guide.',
  'lg-tv': 'StreamKing IPTV on LG Smart TV: install a webOS player, connect your playlist and watch live sport, news and films without a box. Fixes included.',
  'apple-tv': 'StreamKing IPTV on Apple TV: download a player from the App Store, sign in with the Siri Remote and stream live channels and 4K films. Simple steps.',
  mag: 'StreamKing IPTV on MAG Box: send your MAC address, enter the portal URL, restart and your channels load with the TV guide. Error fixes and 24/7 help.',
  iphone: 'StreamKing IPTV on iPhone & iPad: install a player, sign in and take live TV and series anywhere, with AirPlay to the TV. Easy steps and 24/7 help.',
  android: 'StreamKing IPTV on Android phones & tablets: install a player from Google Play, sign in and watch live TV and films on the go, or cast to your TV.',
  windows: 'StreamKing IPTV on Windows PC: watch live TV and 4K films with a Microsoft Store player or VLC and your M3U link. Install steps and quick fixes.',
  mac: 'StreamKing IPTV on Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ channels and a 200,000+ title library. Simple steps.',
};

const guideTitle = (name) => {
  const long = `StreamKing IPTV | How to Install IPTV on ${name} – Easy Guide`;
  return long.length <= 65 ? long : `StreamKing IPTV | Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `StreamKing IPTV guide for ${g.device.seoName || g.device.name}: install a player, add your login and start watching, with 24/7 help on WhatsApp.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Help me set this up
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you begin</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Install StreamKing on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If something goes wrong on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Common {g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send the team your device model and a photo of the screen, or search the <Link href="/help/">Help Center</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy pages</p>
              <ul>
                <li><Link href="/devices/">All supported devices</Link></li>
                <li><Link href="/plans/">Plans &amp; pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/blog/m3u-vs-xtream-codes/">M3U vs Xtream Codes</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Pick a [StreamKing plan](/plans/) or [request a free trial](/free-trial/). Your login arrives on WhatsApp as soon as it is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Ask us anything"
      />
    </>
  );
}
