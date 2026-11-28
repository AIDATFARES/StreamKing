import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs, highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | 50,000+ Live Channels in 4K & Full HD';
const description =
  'StreamKing IPTV channels: 50,000+ live channels and 200,000+ movies & series in 4K and Full HD. Sport, news, kids and world TV with a full TV guide. Free trial.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="50,000+ live channels and a 200,000+ title library"
        lead="StreamKing IPTV organises its line-up by type and by country, so live sport, 24-hour news, kids TV and international packages are each one click away. Every [plan](/plans/) includes all of it, in 4K or Full HD, with the TV guide."
      >
        <ul className="hero-stats">
          {highlights.map((h) => (
            <li key={h.label}><strong>{h.value}</strong> {h.label}</li>
          ))}
        </ul>
      </PageHero>

      <section className="section" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five sections, one login" id="groups-title">
            Channel names and packages change over time, so we describe the line-up by section rather than publish a list that would go out of date. Want to check a specific channel? [Ask the team](/contact/) or request a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`cat-card cat-card--${c.tone} cat-card--flat`}>
                      <span className="cat-card__icon"><Icon name={c.icon} /></span>
                      <h4 className="cat-card__title">{c.title}</h4>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="See the channels in the player" center id="gallery-title">
            These screenshots were taken in a player app with a StreamKing login: live sport with the guide, news and local stations, premium series channels and the movie library.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Pick a <Link href="/plans/">plan</Link>, or check your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/plans/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container">
          <SectionHead eyebrow="Picture & guide" title="What to expect from the picture" id="quality-title" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="spark" /></div>
              <h3>4K and Full HD</h3>
              <p>Many channels and titles stream in 4K; the rest in Full HD. Your connection and device set the ceiling, so see the <Link href="/blog/fix-iptv-buffering/">speed guide</Link>.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="epg" /></div>
              <h3>Electronic TV guide</h3>
              <p>The guide shows what is on now and next. It loads into players that support EPG, and works best with an <Link href="/blog/m3u-vs-xtream-codes/">Xtream Codes login</Link>.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="shield" /></div>
              <h3>99.9% server uptime</h3>
              <p>The infrastructure is built for evenings and big events. If a single channel misbehaves, the <Link href="/help/troubleshooting/">troubleshooting help</Link> shows what to do.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Your favourite channel, on your terms"
        text="Not sure your must-watch channel is included? Ask before you buy, or test it during a [free trial](/free-trial/)."
        primary={{ href: '/plans/', label: 'See StreamKing plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
