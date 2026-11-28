import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | About Us: Premium 4K IPTV, People-First Help';
const description =
  'StreamKing IPTV is a premium 4K IPTV service for the USA, Canada & Europe: 50,000+ channels, 200,000+ movies & series, a free trial and 24/7 human help.';
const path = '/about/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in writing', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with the full picture.' },
  { icon: 'devices', title: 'No box to rent', text: 'StreamKing runs on the [devices you already own](/devices/), from a Firestick to a MacBook.' },
  { icon: 'guide', title: 'One device per guide', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'People answer', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About StreamKing IPTV"
        lead="StreamKing IPTV (also written Stream King IPTV) is a [premium IPTV service](/features/) for people who want live TV, sport and films on their own terms: no cable contract, no dish and no technical background required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/sk-global-screens.webp" alt="Dozens of TV screens showing films and channels arranged around a globe" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              StreamKing delivers live channels and an on-demand library over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already have</Link>, enter the login we send, and the line-up appears, sorted by category and country.
            </p>
            <h2>Why we started</h2>
            <p>
              Homes stopped watching one TV at a time years ago. The match is on in the living room, a series on a tablet and the news on a phone, often all at once. StreamKing is built around that: <Link href="/plans/">plans you can understand at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you pay, and help that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="band" aria-label="StreamKing IPTV in numbers">
        <div className="container">
          <ul className="band__list">
            {highlights.map((h) => (
              <li key={h.label}>
                <Icon name={h.icon} />
                <span className="band__value">{h.value}</span>
                <span className="band__label">{h.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four rules we run StreamKing by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>For viewers on both sides of the Atlantic</h2>
          <p>
            StreamKing is designed for the USA, Canada and Europe, with national and local channels from those markets alongside packages from every other region. Wondering about a specific channel? See the <Link href="/channels/">channels page</Link> or send us your list.
          </p>
          <h2>For entrepreneurs, too</h2>
          <p>
            The <Link href="/reseller/">reseller program</Link> lets independent sellers offer StreamKing to their own clients with a panel and credit packs, at prices they set themselves.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            StreamKing publishes a <Link href="/dmca/">copyright policy</Link> and responds to valid notices from content owners.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/plans/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions for the StreamKing team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
