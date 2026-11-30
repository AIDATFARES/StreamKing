import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { CardGrid, DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'StreamKing IPTV | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'StreamKing IPTV: 50,000+ live channels, 200,000+ movies & series in 4K and Full HD, TV guide, 1 to 3 screens, 99.9% uptime, free trial and 24/7 WhatsApp help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const minPack = resellerConfig.packages[0];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__copy hero-enter">
            <div className="hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Official StreamKing IPTV website'}
            </div>
            <h1 id="hero-title">
              <span className="gradient-text">StreamKing IPTV</span> – The Premier IPTV Provider for the USA, Canada, and Europe
            </h1>
            <p className="lead">
              Swap the cable bill for one login that works everywhere. StreamKing IPTV streams <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title library of movies and series in up to 4K, on servers with 99.9% uptime. Use the <Link href="/installation/firestick/">Firestick</Link>, Smart TV, phone or laptop you already own, choose 1, 2 or 3 screens, and follow a short <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row btn-row--center">
              <Link href="/plans/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} variant="gold" size="lg">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="hero__points">
              <li><Icon name="spark" /> Up to 4K Ultra HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp help</li>
            </ul>
          </div>

          <div className="hero__stage">
            <div className="tv">
              <div className="tv__screen">
                <Image
                  src="/images/screens/sk-canada-hockey-live.webp"
                  alt="StreamKing IPTV player showing a live hockey game, a list of sports channels with now-playing programmes and the day’s TV guide"
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 1000px) 100vw, 960px"
                />
              </div>
              <div className="tv__stand" aria-hidden="true" />
            </div>
            <div className="hero__float hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </div>
            <div className="hero__float hero__float--b" aria-hidden="true">
              <Icon name="crown" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </div>
          </div>
        </div>
      </section>

      {/* Plan finder */}
      <section className="section section--finder" id="find-plan" aria-labelledby="finder-title">
        <div className="container">
          <SectionHead eyebrow="Plan finder" title="Build your StreamKing plan in two taps" center id="finder-title">
            Choose how many screens play at once and how long you want to watch. The price, the monthly cost and a ready-to-send WhatsApp message update as you go. Prefer to see every option? Open the [plans page](/plans/).
          </SectionHead>
          <PlanFinder />
        </div>
      </section>

      {/* Highlights */}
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

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live TV and on-demand, sorted the way you browse" id="cats-title">
            Sport, film, news, kids and international channels each have their own home, so finding tonight’s match or a new series takes seconds. See the full overview on the [channels page](/channels/).
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Player gallery */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="Look inside StreamKing before you subscribe" center id="gallery-title">
            Genuine screenshots of the service in a player app: live sport with the guide, news and local stations, premium series channels and the on-demand library. All of it comes with one [StreamKing plan](/plans/).
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own TV?</p>
              <p>Check your <Link href="/devices/">device</Link>, read its <Link href="/installation/">setup guide</Link>, or ask whether a channel you love is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/plans/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="section section--glow" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans" title="One price, every channel, your choice of screens" center id="plans-title">
            Every plan includes the full [channel line-up](/channels/), the on-demand library, 4K and Full HD streams, the TV guide and [24/7 help](/help/). Longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From choosing a plan to pressing play" id="how-title">
            No engineer, no dish and no box to return. You need a [supported device](/devices/) and a home internet connection.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Household split */}
      <section className="section section--alt" aria-labelledby="home-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image
                src="/images/sections/sk-remote-channel-wall.webp"
                alt="A hand pointing a remote control at a wall of TV channels and films"
                width={1200}
                height={800}
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Built for real homes</span>
            <h2 id="home-title">The match, the cartoons and the late film, all at once</h2>
            <p className="lead">
              With a 2 or 3-screen plan, the game plays on the living-room TV while someone streams a series in the bedroom and the kids watch cartoons on a tablet, all from one StreamKing login.
            </p>
            <ul className="check-list">
              <li><Icon name="check" /> <span>Channels grouped by type and country, with a <Link href="/features/">built-in TV guide</Link></span></li>
              <li><Icon name="check" /> <span>4K picture where the channel and your connection allow it</span></li>
              <li><Icon name="check" /> <span>Log in with <Link href="/blog/m3u-vs-xtream-codes/">Xtream Codes, M3U or a MAG portal</Link></span></li>
              <li><Icon name="check" /> <span>Not sure how many screens? Read the <Link href="/blog/how-many-iptv-screens/">screen guide</Link></span></li>
            </ul>
            <div className="btn-row">
              <Link href="/features/" className="btn btn--secondary">Every feature <Icon name="arrow" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Run your own IPTV business with StreamKing credits</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your panel and set your own prices. One credit is one month of one connection. Packs start at {minPack.credits} credits for {formatMoney(minPack.price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Explore the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and manage client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {resellerConfig.packages[0].credits} to {resellerConfig.packages[resellerConfig.packages.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>Profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Direct WhatsApp line</strong> to the StreamKing team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens already in your home" id="devices-title">
            StreamKing runs on [Firestick](/installation/firestick/), [Android TV](/installation/android-tv/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, Apple TV, MAG boxes, phones, tablets and computers. Each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={8} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Guides that make IPTV simple" id="blog-title">
            Practical, long-form articles from the StreamKing team. Browse them all on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Quick answers" title="What people ask before joining StreamKing" center id="faq-title" />
          <FaqAccordion items={homeFaq} />
          <p className="center" style={{ marginTop: 28 }}>
            <Link href="/faq/" className="text-link">Read the full FAQ <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready to watch like royalty?"
        text="Pick a plan now, or [request a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/plans/', label: 'View StreamKing plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}

