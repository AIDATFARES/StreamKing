/**
 * StreamKing IPTV — central business configuration.
 *
 * Every commercial claim the website displays is read from this file (or from
 * ./pricing.js). Values set to `null` are UNCONFIRMED: the UI hides them
 * instead of inventing a value. Fill them in only with information that is
 * true for StreamKing IPTV.
 */

export const site = {
  name: 'StreamKing IPTV',
  shortName: 'StreamKing',
  /** Other ways people search for the brand (structured data, Google site name). */
  alternateNames: ['StreamKing', 'Stream King IPTV', 'StreamKing TV', 'streamkingtv.net'],
  /** Date the site content was last meaningfully updated — used as sitemap lastmod. */
  contentUpdated: '2026-11-28',
  /**
   * Search engine ownership verification. Paste ONLY the code (content="…" value):
   *  - google: Google Search Console → URL prefix → HTML tag
   *  - bing:   Bing Webmaster Tools → HTML Meta Tag (msvalidate.01)
   *  - yandex: Yandex Webmaster → Meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name — leave null until confirmed
  /** www is the canonical host (owner rule). Never mix with the apex domain. */
  url: 'https://www.streamkingtv.net',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Every channel worth watching, on every screen you own.',
  description:
    'StreamKing IPTV is a premium IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ movies and series in up to 4K, a built-in TV guide and 24/7 WhatsApp support.',
  ogImage: '/og/streamking-share.png',
  themeColor: '#050a18',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // only real profiles, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Business facts. `null` = not confirmed → not shown on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000, // confirmed (owner playbook)
  vodCount: 200000, // confirmed (owner playbook)
  serverUptime: '99.9%', // confirmed (owner playbook)
  maxQuality: '4K Ultra HD & Full HD', // confirmed (owner playbook)
  epgAvailable: true, // confirmed (owner playbook)
  catchUpAvailable: null,
  activationTime: null, // only if guaranteed operationally
  supportHours: '24/7', // confirmed (owner playbook)
  paymentMethods: [], // only methods actually accepted
  refundWindowDays: 5, // technical-issue refund window (owner playbook)
  freeTrial: true, // confirmed (owner playbook) — requested over WhatsApp
  jurisdiction: null, // governing law for the Terms
  servingRegions: ['USA', 'Canada', 'Europe'], // confirmed (owner playbook)
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello, I am interested in StreamKing IPTV. Could you provide more information about the available plans?',
  header: 'Hello StreamKing IPTV, I have a quick question about your service.',
  support: 'Hello StreamKing IPTV, I need some help with my setup.',
  help: (topic) => `Hello StreamKing IPTV, I read the help article "${topic}" and still need a hand.`,
  installation: (device) => `Hello StreamKing IPTV, can you help me set up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello, I am interested in the StreamKing IPTV ${planLabel} plan with ${devices} connection${devices > 1 ? 's' : ''}. Please provide more information.`,
  planPrice: (planLabel, devices, price) =>
    `Hello, I am interested in the StreamKing IPTV ${planLabel} plan with ${devices} connection${devices > 1 ? 's' : ''} (${price}). Please provide more information.`,
  channels: 'Hello StreamKing IPTV, can you check whether a few channels I watch are included?',
  category: (name) => `Hello StreamKing IPTV, I would like to know more about your ${name} channels.`,
  freeTrial: 'Hello StreamKing IPTV, I would like to request a free trial before choosing a plan.',
  reseller: (credits, price) =>
    credits
      ? `Hello StreamKing IPTV, I would like to buy the ${credits}-credit reseller package (${price}).`
      : 'Hello StreamKing IPTV, I would like details about your reseller program.',
  resellerDemo: 'Hello StreamKing IPTV, could I see a demo of the reseller panel before I buy credits?',
  footer: 'Hello StreamKing IPTV, I would like more information.',
};
