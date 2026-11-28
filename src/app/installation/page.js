import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | IPTV Setup Guides: Xtream, M3U & MAG Portal';
const description =
  'StreamKing IPTV setup guides for 10 devices: Firestick, Smart TVs, Apple TV, MAG, phones and PCs. Xtream, M3U and portal steps, EPG tips and 24/7 WhatsApp help.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Install StreamKing IPTV on any device"
        lead="Choose the device you watch on and follow its short guide, from installing a player to your first live channel. Most setups are done in a few minutes. If your screen looks different, the StreamKing team can guide you live on WhatsApp, day or night, and the [Help Center](/help/) covers common errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} short steps · {gd.device.store ? gd.device.store : 'Portal setup, no app'}</p>
                        <span className="text-link">Start this guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Checklist" title="Before you start, have these ready" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your StreamKing login</h3>
              <p>The team sends it when your plan or trial is active: an <Link href="/blog/m3u-vs-xtream-codes/">Xtream Codes login, an M3U link</Link> or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Steady internet</h3>
              <p>
                Plan on about 10 Mbps per HD screen and 25 Mbps or more for 4K. A network cable is steadier than Wi-Fi, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> explains.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>The team recommends a player that suits your hardware when you <Link href="/order/">place your order</Link> or request a <Link href="/free-trial/">free trial</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer a guided setup?"
        text="Send your device model through the [contact page](/contact/) and a StreamKing team member will walk you through every screen."
        primary={{ href: '/plans/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Set it up with us"
      />
    </>
  );
}
