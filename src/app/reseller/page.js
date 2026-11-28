import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | IPTV Reseller Panel: Credits from $399';
const description =
  'StreamKing IPTV reseller program: credit packs from $399, your own panel and your own prices. Sell 50,000+ channels in 4K with 24/7 WhatsApp reseller support.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a new client in a few clicks, choose the length and screen count, and send the login.' },
  { icon: 'clock', title: 'Renew and extend', text: 'Top up existing clients before they expire so their channels never stop.' },
  { icon: 'doc', title: 'All login types', text: 'Give clients Xtream Codes, an M3U link or a MAG portal, whichever their device needs.' },
  { icon: 'coins', title: 'Live credit balance', text: 'See your remaining credits and what each new line will use before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Offer prospects a short test before they pay, the same way StreamKing does.' },
  { icon: 'chat', title: 'A direct line to us', text: 'Resellers reach the StreamKing team on WhatsApp 24/7 for anything the panel cannot answer.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel in action and ask your questions before spending anything.' },
  { title: 'Choose a credit pack', text: 'Pick a pack below and send the request on WhatsApp.' },
  { title: 'Get your panel access', text: 'The team confirms payment and sends your reseller login.' },
  { title: 'Create your first client', text: 'Add a line, send the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell StreamKing IPTV under your own prices"
        lead="The StreamKing IPTV reseller program gives you a panel and a balance of credits. You create client lines, renew them and decide what to charge. The same 50,000+ channels, 4K streams and [setup guides](/installation/) your clients would get from us, sold by you."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Credits in, client lines out" id="how-title">
            {resellerConfig.creditMeaning}. You spend credits when you create or renew a line, so your cost is always clear before you sell.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits used per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Choose your starting balance" id="packs-title">
            Bigger packs lower your cost per credit. Every pack is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="All reseller credit packs" style={{ marginTop: 32 }}>
            <table className="compare-table">
              <caption>All credit packs</caption>
              <thead>
                <tr>
                  <th scope="col">Pack</th>
                  <th scope="col">Price</th>
                  <th scope="col">Per credit</th>
                  <th scope="col">Order</th>
                </tr>
              </thead>
              <tbody>
                {packs.map((p) => (
                  <tr key={p.credits}>
                    <th scope="row">{p.credits} credits</th>
                    <td>{formatMoney(p.price)}</td>
                    <td>{formatMoney(Math.round((p.price / p.credits) * 100) / 100)}</td>
                    <td>
                      <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                        Buy on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your monthly margin" id="calc-title">
            Enter how many one-screen clients you expect and what you plan to charge. The result updates as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the reseller panel lets you do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps to your first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can follow the public <Link href="/installation/">setup guides</Link> and <Link href="/help/">Help Center</Link>. Retail customers can compare <Link href="/plans/">standard plans</Link> instead.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from new resellers" center id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start your StreamKing reseller business"
        text="Ask for a demo or buy your first credit pack on WhatsApp. The team replies around the clock."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
