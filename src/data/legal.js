import { site, facts } from '@/config/site';

/**
 * Legal pages — drafts that match how this website really works (no accounts,
 * no cookies, no on-site payment; forms open WhatsApp). Placeholders mark
 * information that has not been supplied yet. The owner, ideally with a
 * lawyer, should review them; while `legalReviewed` is false each page shows
 * a "pending review" note.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-11-28';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“StreamKing IPTV”, “we”, “us”)` : 'StreamKing IPTV (“StreamKing IPTV”, “we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be added by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'StreamKing IPTV | Terms of Service: Plans, Screens & Fair Use',
    metaDescription: 'StreamKing IPTV terms of service: how ordering and activation work, screen limits, personal use, refunds and support, in plain English before you subscribe.',
    description: 'The rules that apply when you use this website and subscribe to a StreamKing IPTV plan.',
    sections: [
      { h: '1. About these terms', p: [`These terms apply to your use of ${domain} and to any subscription you obtain from ${operator}. By placing an order you accept them.`, `Operator details: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['StreamKing IPTV provides access to an internet television service. After your order is confirmed, we send login details for use in a compatible player app made by a third party. We do not develop, sell or control those apps.', 'The channel line-up and on-demand library change over time. If a particular channel matters to you, check with [the team](/contact/) before buying or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by messaging us on WhatsApp, directly or through the [plan finder](/plans/) and [order form](/order/), which only prepare that message. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team confirms the available payment methods in the chat when you order.'] },
      { h: '4. Screens and personal use', p: ['Each plan includes a fixed number of screens that may stream at the same time. You may install the player on more devices, but only that number can play together.', 'Your login is for your own household. Sharing it outside your home, reselling it or publishing it is not permitted, and lines that are shared or resold may be suspended. Reselling is only allowed through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You must not use the service unlawfully, attempt to disrupt it, record or redistribute streams, or try to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refunds are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running smoothly, but viewing also depends on factors outside our control, such as your internet connection, your device and third-party apps. Uninterrupted access cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['To the extent permitted by law, StreamKing IPTV is not liable for indirect or consequential losses arising from use of the service. Nothing in these terms limits rights you have under consumer protection law.'] },
      { h: '10. Changes', p: ['We may update these terms. The date at the top of this page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'StreamKing IPTV | Privacy Policy: What We Collect & Why',
    metaDescription: 'StreamKing IPTV privacy policy: no accounts or tracking cookies, forms that open WhatsApp, what we keep for your subscription and how to use your rights.',
    description: 'What this website and the StreamKing IPTV team collect, why, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal information when you visit ${domain} or contact us. Operator details: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts on this website, and form entries are not stored on our servers. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing is sent until you press send in WhatsApp.', 'Our hosting provider may process standard technical data, such as IP address, browser type and pages requested, to deliver the site securely.'] },
      { h: '3. Cookies and storage', p: ['We do not use advertising or analytics cookies. The site stores one small session flag in your browser to remember that you closed the WhatsApp tip. If this changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp, we see your number, profile name and messages, and use them to reply, process your order and support you. WhatsApp is operated by WhatsApp LLC / Meta, whose privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To provide your subscription we keep what is necessary: your contact number, plan, start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept only as long as needed to provide the service and meet legal obligations, then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal information. It is shared only with providers needed to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To access, correct or delete your information, message us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, you may have further rights under local law.`] },
      { h: '9. Updates', p: ['This policy may change. The date at the top shows the latest version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'StreamKing IPTV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'StreamKing IPTV refund policy: if a technical fault appears within 5 days of purchase and support cannot fix it, you can request a refund. Steps here.',
    description: 'When a StreamKing IPTV subscription can be refunded, and how to request it.',
    sections: [
      { h: '1. Try before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or channels before paying. A [free trial](/free-trial/) is available on request, which avoids most problems.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution window'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot resolve it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund may not apply', p: ['Refunds cover faults on our side that support cannot fix. They may not apply when the cause is an internet connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service has been working normally.'] },
      { h: '4. Let us help first', p: ['Most issues, such as [login errors](/help/troubleshooting/#login-error), choosing a player and [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please give the team the chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds are returned through the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Statutory rights', p: ['This policy does not affect any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'StreamKing IPTV | DMCA & Copyright Policy',
    metaDescription: 'StreamKing IPTV DMCA and copyright policy: how rights holders submit a notice, what to include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise copyright concerns with StreamKing IPTV, and how counter-notices work.',
    sections: [
      { h: '1. Our approach', p: ['StreamKing IPTV respects the rights of content owners and expects customers to do the same. Every copyright notice is reviewed, and valid notices are acted on, which may include removing or disabling access to material.'] },
      { h: '2. How to send a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or their authorised agent', 'Identification of the copyrighted work you believe is infringed', 'Identification of the material or channel concerned, with enough detail for us to locate it', 'Your name, postal address, telephone number and email address', 'A statement that you believe in good faith the use is not authorised by the rights holder, its agent or the law', 'A statement that the information is accurate and, under penalty of perjury, that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, the material concerned, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['Subscriptions of users who repeatedly infringe copyright may be suspended or terminated.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and are used only to describe [compatibility](/devices/). Their mention does not imply endorsement.'] },
    ],
  },
};
