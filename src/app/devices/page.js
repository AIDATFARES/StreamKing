import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'StreamKing IPTV runs on Firestick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac with Xtream, M3U or MAG on 1 to 3 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="StreamKing IPTV on every screen in your home"
        lead="StreamKing IPTV plays inside player apps on televisions, streaming sticks, set-top boxes, phones, tablets and computers. Find your device to see which app store it uses, then open its [step-by-step guide](/installation/). One plan covers them all; your screen count decides how many play at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Device not listed? If it runs a player that accepts Xtream Codes or an M3U link, it will very likely work. <Link href="/contact/">Ask the team</Link> before ordering, or read{' '}
            <Link href="/blog/best-iptv-devices/">how to choose a device for IPTV</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Which device gives the best picture?"
        text="Tell the [StreamKing team](/contact/) what is connected to your TV and they will suggest the smoothest setup. Our [device buying guide](/blog/best-iptv-devices/) compares the options."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
