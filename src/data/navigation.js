/**
 * Site navigation. `children` turns a header item into a dropdown on desktop
 * (a labelled group inside the mobile menu).
 */
export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/plans/', label: 'Plans' },
  { href: '/channels/', label: 'Channels' },
  { href: '/features/', label: 'Features' },
  { href: '/installation/', label: 'Setup Guides' },
  { href: '/reseller/', label: 'Reseller' },
  {
    label: 'Help',
    href: '/help/',
    children: [
      { href: '/help/', label: 'Help Center', text: 'Searchable answers and fixes' },
      { href: '/faq/', label: 'FAQ', text: 'Quick answers before you buy' },
      { href: '/devices/', label: 'Supported devices', text: 'TVs, sticks, phones and PCs' },
      { href: '/blog/', label: 'Blog', text: 'Long guides and explainers' },
      { href: '/contact/', label: 'Contact', text: 'Talk to the team 24/7' },
    ],
  },
];

/** Extra links shown only in the mobile menu. */
export const mobileExtraNav = [
  { href: '/free-trial/', label: 'Free trial' },
  { href: '/about/', label: 'About' },
];

export const footerNav = [
  {
    title: 'Product',
    links: [
      { href: '/plans/', label: 'Plans & pricing' },
      { href: '/free-trial/', label: 'Free trial' },
      { href: '/channels/', label: 'Channels' },
      { href: '/features/', label: 'Features' },
      { href: '/devices/', label: 'Supported devices' },
      { href: '/reseller/', label: 'Reseller program' },
      { href: '/order/', label: 'Order online' },
    ],
  },
  {
    title: 'Setup',
    links: [
      { href: '/installation/firestick/', label: 'Firestick & Fire TV' },
      { href: '/installation/android-tv/', label: 'Android TV' },
      { href: '/installation/samsung-tv/', label: 'Samsung TV' },
      { href: '/installation/lg-tv/', label: 'LG TV' },
      { href: '/installation/apple-tv/', label: 'Apple TV' },
      { href: '/installation/mag/', label: 'MAG box' },
      { href: '/installation/', label: 'All setup guides' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/help/', label: 'Help Center' },
      { href: '/faq/', label: 'FAQ' },
      { href: '/contact/', label: 'Contact us' },
      { href: '/blog/', label: 'Blog' },
      { href: '/about/', label: 'About StreamKing' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms-of-service/', label: 'Terms of Service' },
      { href: '/privacy-policy/', label: 'Privacy Policy' },
      { href: '/refund-policy/', label: 'Refund Policy' },
      { href: '/dmca/', label: 'DMCA & Copyright' },
    ],
  },
];
