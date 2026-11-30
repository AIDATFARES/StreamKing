import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'StreamKing IPTV features: 4K & Full HD, 50,000+ channels, 200,000+ movies & series, TV guide, Xtream, M3U & MAG logins, up to 3 screens and 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'A live line-up organised like a TV, not a spreadsheet',
    text: 'Channels are grouped by type and by country, each with a logo and the programme on air. Jump between sport, news and entertainment with the remote, and keep favourites at the top.',
    points: ['50,000+ live channels', 'Now-and-next in the TV guide', 'Favourites and recent channels in most players'],
    image: '/images/screens/sk-us-news-guide.webp',
    alt: 'StreamKing IPTV news category with channel logos, current programmes and progress bars next to the live picture',
  },
  {
    eyebrow: 'On demand',
    title: 'A 200,000+ title library for nights without a match',
    text: 'Movies and series sit in their own sections with posters and ratings. Series are sorted by season and episode, and most players remember where you stopped.',
    points: ['Movies and full series seasons', 'Posters, ratings and descriptions', 'Resume where you left off in most players'],
    image: '/images/screens/sk-movie-library.webp',
    alt: 'StreamKing IPTV movie library sorted by date added, with posters in a grid',
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything you get with StreamKing IPTV"
        lead="StreamKing IPTV combines live TV, an on-demand library, a TV guide and flexible logins in one subscription. Here is what each feature means in daily use, before you look at the [plans](/plans/)."
      />
      <section className="section" aria-labelledby="overview-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="What every StreamKing plan includes" id="overview-title" />
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--screen">
                <Image src={d.image} alt={d.alt} width={1280} height={720} sizes="(max-width: 900px) 100vw, 580px" />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Logins" title="Three ways to connect, one subscription" id="login-title">
            The team sends the login type that suits your device. The [comparison article](/blog/m3u-vs-xtream-codes/) explains each one in depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>Server address, username and password. Loads categories, the TV guide and the library in one go. Best for most modern players.</p></div>
            <div className="card"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single link that works in almost any player, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>For MAG set-top boxes, linked to the box’s MAC address. See the <Link href="/installation/mag/">MAG guide</Link>.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See the features on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plan finder."
        primary={{ href: '/plans/', label: 'Find my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
