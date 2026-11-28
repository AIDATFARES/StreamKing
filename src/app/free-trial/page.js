import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | Free IPTV Trial: Test 4K Channels First';
const description =
  'StreamKing IPTV free trial: test live channels, the TV guide and 4K picture on your own device before paying. No card needed, request it on WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in the form', text: 'Your device, player app and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it on WhatsApp', text: 'The form opens WhatsApp with your answers written out. Press send.' },
  { icon: 'play', title: 'Watch and judge', text: 'The team replies with trial details. Test the picture on your own TV and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try StreamKing IPTV free before you choose a plan"
        lead="The best test is your own TV, your own internet and the channels you actually watch. StreamKing IPTV gives you a free trial on request: no card, no commitment. Afterwards, pick a [plan](/plans/) only if you are happy."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">How it works</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Before you test, read the <Link href="/installation/">setup guide</Link> for your device and check your <Link href="/blog/fix-iptv-buffering/">internet speed</Link>.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2 id="tfaq-title" className="center">Free trial questions</h2>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
