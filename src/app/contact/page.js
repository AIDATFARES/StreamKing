import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | Contact: 24/7 WhatsApp, Trials & Setup Help';
const description =
  'StreamKing IPTV contact: reach a person on WhatsApp 24/7 for a free trial, channel checks, setup help on any device, plan advice or the reseller program.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'When we reply', text: `A person answers ${facts.supportHours || 'as soon as possible'}, weekends and holidays included.` },
  { icon: 'search', title: 'Faster answers', text: 'Many fixes are already in the Help Center and the FAQ.', href: '/help/', cta: 'Search the Help Center' },
  { icon: 'doc', title: 'What to include', text: 'Your device model, the player app and a photo of any error. It saves a round of messages.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Talk to the StreamKing IPTV team"
        lead="WhatsApp is the fastest way to reach StreamKing IPTV, at any hour. Ask about [plans](/plans/), check a channel, request a [free trial](/free-trial/) or get help with [setup](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Chat on WhatsApp</h2>
              <p>Skip the form and start a conversation straight away.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
