/**
 * Help Center: categories and short articles.
 * Each category gets its own page (/help/<id>/); articles are sections with
 * anchors (#<slug>) so search results can link straight to them.
 * Body paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'StreamKing IPTV | Getting Started: Order, Login & First Setup',
    metaDescription: 'StreamKing IPTV getting-started help: order your plan, receive Xtream, M3U or MAG details, install a player and watch 50,000+ channels in 4K the same day.',
    intro: 'Everything you need for day one with StreamKing: from choosing a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick your screens and length in the [plan finder](/plans/), or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and the available payment methods, and activates your line. Nothing is charged on this website.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'What you receive after ordering',
        body: [
          'You get one of three login types: an **Xtream Codes** login (server URL, username and password), an **M3U playlist** link, or a **MAG portal** address for MAG boxes.',
          'Most modern players prefer Xtream Codes because it loads categories, the TV guide and the movie library in one go. The [comparison article](/blog/m3u-vs-xtream-codes/) explains the differences in detail.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'StreamKing works inside third-party player apps. Which one is best depends on your device, so the team recommends a player that currently runs well on your model.',
          'Once installed, follow the [setup guide for your device](/installation/). You can install the player on several devices; your plan decides how many stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as sent. Logins are case-sensitive and a trailing space will cause an error. The first load downloads the channel list and the guide, which can take a minute or two.',
          'After that, mark your regular channels as favourites so they appear at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Use the [free trial form](/free-trial/) to tell the team your device, player and the channels you care about. The form opens WhatsApp with your answers.',
          'The team sends trial details in the chat. Nothing is charged, and you can pick a plan afterwards if you are happy.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'StreamKing IPTV | Troubleshooting: Buffering, Login & EPG Fixes',
    metaDescription: 'StreamKing IPTV troubleshooting: quick fixes for buffering, login errors, an empty TV guide and channels that will not play, plus 24/7 WhatsApp support.',
    intro: 'Quick fixes for the problems people meet most often. If none of them work, the team is on WhatsApp around the clock.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and your router, then try a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Check you are not above your plan’s screen limit: a forgotten phone or bedroom TV can still be streaming. The [buffering guide](/blog/fix-iptv-buffering/) covers every step in depth.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player says my login is invalid',
        body: [
          'Retype the details by hand. Watch for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error continues, send a photo of the message to the [team](/contact/). They can check the line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often needs a few minutes after the first sign-in. Find “Update EPG” or “Reload guide” in the player’s settings and run it once.',
          'Some players only load the guide with an Xtream Codes login. If you use an M3U link, ask the team whether switching would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel is not playing',
        body: [
          'Try two or three other channels. If they work, the problem is with that single channel, so send its exact name and category to the team.',
          'If nothing plays, restart the player and the router, then follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player app keeps closing',
        body: [
          'Clear the app’s cache from the device settings, restart the device and make sure there is free storage. On a Firestick, low storage is the usual culprit.',
          'If it still crashes, reinstall the player or ask the team for an alternative that suits your model.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing & account',
    seoTitle: 'StreamKing IPTV | Billing Help: Renewals, Upgrades & Refunds',
    metaDescription: 'StreamKing IPTV billing help: how renewals, screen upgrades and the 5-day refund window work. Plans from $35 with 1 to 3 screens and no auto-charging.',
    intro: 'Answers about renewing, upgrading, refunds and keeping your account safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans do not renew by themselves, because no card is stored on this website. Message the team before your plan ends and choose your next length in the chat or the [plan finder](/plans/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding screens',
        body: [
          'Need another screen? Send your current plan details to the [team](/contact/) and they will explain the upgrade options available for your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical problem stops you watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login safe',
        body: [
          'Your login is for your household only. Do not post it online or share it outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the Help Center search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
