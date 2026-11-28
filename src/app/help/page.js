import Link from 'next/link';
import Icon from '@/components/Icon';
import HelpSearch from '@/components/HelpSearch';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { helpCategories } from '@/data/help';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | Help Center: Setup, Buffering & Login Help';
const description =
  'StreamKing IPTV Help Center: search answers on setup, Xtream and M3U logins, buffering, the TV guide, renewals and refunds, plus 24/7 human support on WhatsApp.';
const path = '/help/';

export const metadata = buildMetadata({ title, description, path });

export default function HelpPage() {
  const crumbs = [{ name: 'Help Center', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Help Center"
        title="How can StreamKing help you today?"
        lead="Search the StreamKing IPTV Help Center for answers on setup, logins, playback and billing. Can’t find it? A person answers on WhatsApp 24/7."
      >
        <HelpSearch />
      </PageHero>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead eyebrow="Browse by topic" title="Help topics" id="topics-title" />
          <div className="grid grid--3">
            {helpCategories.map((c) => (
              <Link key={c.id} href={`/help/${c.id}/`} className="card card--hover help-cat">
                <div className="icon-badge"><Icon name={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <ul className="help-cat__list">
                  {c.articles.slice(0, 3).map((a) => <li key={a.slug}>{a.title}</li>)}
                </ul>
                <span className="text-link">{c.articles.length} articles <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Device setup" title="Setup guides by device" id="guides-title">
            Step-by-step instructions for every supported device, from installing the player to your first channel.
          </SectionHead>
          <ul className="pill-links">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/installation/${g.slug}/`}><Icon name={g.device.icon} /> {g.device.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="help-more">
            <div>
              <h2 id="more-title">Still stuck?</h2>
              <p>
                Read the <Link href="/faq/">FAQ</Link>, browse the <Link href="/blog/">blog guides</Link>, or message the team with your device model and a photo of the screen. Including those details gets you the fastest fix.
              </p>
            </div>
            <div className="btn-row">
              <WhatsAppButton message={whatsappMessages.support}>Chat with support</WhatsAppButton>
              <Link href="/contact/" className="btn btn--secondary">Contact form</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
