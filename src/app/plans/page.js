import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { pricingConfig, resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice, planFeatures } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | IPTV Plans from $35: 4K, TV Guide & 3 Screens';
const description =
  'StreamKing IPTV plans from $35: 50,000+ channels, 200,000+ movies & series, 4K & Full HD, TV guide, 1 to 3 screens, free trial, 24/7 help and a 5-day refund.';
const path = '/plans/';

export const metadata = buildMetadata({ title, description, path });

export default function PlansPage() {
  const crumbs = [{ name: 'Plans & pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#trial', n: '00', label: 'Free trial', sub: 'Free' },
    { href: '#finder', n: '01', label: 'Plan finder', sub: `From ${from}` },
    { href: '#all-plans', n: '02', label: 'All plans', sub: '1 to 3 screens' },
    { href: '#compare', n: '03', label: 'Compare', sub: 'Side by side' },
    { href: '#included', n: '04', label: 'In every plan', sub: 'No add-ons' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Plans & pricing"
        title="StreamKing IPTV plans: choose your screens, then your length"
        lead="Every StreamKing IPTV plan opens the same 50,000+ [live channels](/channels/) and 200,000+ movies and series, in 4K and Full HD, with the TV guide, [setup guides](/installation/) and 24/7 WhatsApp help. Pick 1, 2 or 3 screens and 3, 6 or 12 months. The longer the plan, the lower the monthly cost."
      >
        <nav className="jump" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section section--tight" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Not ready to choose? Test StreamKing for free</h2>
              <p>Tell us your device and the channels you care about, and the team sends trial access on WhatsApp. No card needed.</p>
            </div>
            <WhatsAppButton message={whatsappMessages.freeTrial} variant="gold">Request a free trial</WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="section section--finder" id="finder" aria-labelledby="finder-title">
        <div className="container">
          <SectionHead eyebrow="01 · Plan finder" title="Find your plan in two taps" center id="finder-title">
            Your choice is saved in the page address, so you can share it, and the WhatsApp button sends the exact plan and price to the team.
          </SectionHead>
          <PlanFinder syncUrl headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="02 · All plans" title="Every StreamKing plan for 1, 2 or 3 screens" center id="all-title">
            Switch the screen count to see each price. Two-screen plans include a 10% discount compared with two single plans.
          </SectionHead>
          <Pricing />
        </div>
      </section>

      <section className="section section--alt" id="compare" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="03 · Compare" title="Plans side by side" id="compare-title">
            The full detail of every plan for one, two or three [screens at once](/blog/how-many-iptv-screens/).
          </SectionHead>
          {pricingConfig.deviceOptions.map((n) => (
            <div key={n} style={{ marginBottom: 40 }}>
              <h3>Plans for {n} screen{n > 1 ? 's' : ''}</h3>
              <ComparisonTable devices={n} />
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="included" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="04 · In every plan" title="What every StreamKing plan includes" id="inc-title">
              No tiers, no channel packs to add later. Whichever length and screen count you choose, you get the same service.
            </SectionHead>
            <ul className="check-list check-list--big">
              {planFeatures().map((f) => (
                <li key={f.text}><Icon name="check" /> <span>{f.text}</span></li>
              ))}
              <li><Icon name="check" /> <span>Step-by-step <Link href="/installation/">setup guides</Link> for every device</span></li>
            </ul>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Selling to your own clients?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> uses credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" center id="pfaq-title" />
          <FaqAccordion items={pricingFaq} />
          <p className="center" style={{ marginTop: 24 }}>
            <Link href="/faq/" className="text-link">More answers in the FAQ <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Still deciding between plans?"
        text="Tell the team who watches and on which devices, and they will suggest the right plan. Or start with a [free trial](/free-trial/)."
        primary={null}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
