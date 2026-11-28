export const faqCategories = [
  {
    id: 'basics',
    title: 'StreamKing basics',
    items: [
      { q: 'What is StreamKing IPTV?', a: 'StreamKing IPTV is a subscription that delivers live TV channels and an on-demand library of movies and series over your internet connection instead of a cable or satellite line. You receive login details, add them to a player app on your TV, stick, phone or computer, and the whole line-up appears. The [setup guides](/installation/) cover every device.' },
      { q: 'How many channels and titles are included?', a: 'Every plan includes 50,000+ live channels and 200,000+ movies and series on demand, grouped by type and country. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need cable, a dish or a set-top box?', a: 'No. Everything arrives through your home internet. A [supported device](/devices/), a player app and your StreamKing login are all you need.' },
      { q: 'Can I test the service before paying?', a: 'Yes. Fill in the [free trial form](/free-trial/) and the team sends trial details on WhatsApp, so you can check the picture on your own TV and connection.' },
      { q: 'Which countries is StreamKing built for?', a: 'The service is designed for viewers in the USA, Canada and Europe, with channels from every region. Watching from somewhere else? [Ask the team](/contact/) and they will tell you honestly whether it suits you.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans & screens',
    items: [
      { q: 'Which plan lengths can I choose?', a: '3, 6 or 12 months, each for 1, 2 or 3 screens at once. Every price is on the [plans page](/plans/), and the plan finder shows the monthly equivalent.' },
      { q: 'What does “screen” or “connection” mean?', a: 'It is how many devices can stream at the very same moment. You can install the player on as many devices as you like; only that number can play together. The [screen guide](/blog/how-many-iptv-screens/) helps you choose.' },
      { q: 'Is there a discount for two screens?', a: 'Yes. Two-screen plans cost 10% less than two separate one-screen plans of the same length, so a couple or small household saves by sharing one subscription.' },
      { q: 'Can I add screens or extend later?', a: 'Usually yes. [Message the team](/contact/) with your current plan and they will explain your upgrade or renewal options.' },
      { q: 'Does my plan renew automatically?', a: 'No card is stored on this website, so nothing is charged automatically. You renew through WhatsApp when you are ready.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices & apps',
    items: [
      { q: 'Which devices work with StreamKing?', a: 'Firestick and Fire TV, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone, iPad, Android phones and tablets, Windows PCs and Macs. See the [device list](/devices/).' },
      { q: 'Which player app should I use?', a: 'It depends on your device. The team suggests one that works well on your model when your login is sent, and each [setup guide](/installation/) explains the install.' },
      { q: 'Can I watch away from home?', a: 'Yes. Your login works on any internet connection, including on a phone or laptop while travelling, within your plan’s screen limit.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup & login',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends your Xtream Codes details, M3U link or MAG portal on WhatsApp. The [login types article](/blog/m3u-vs-xtream-codes/) explains the difference.' },
      { q: 'Is setup difficult?', a: 'Not at all. Install a player, paste your details and wait for the first sync. Each [device guide](/installation/) takes a few minutes, and the team can guide you live.' },
      { q: 'Does it include a TV guide?', a: 'Yes. An electronic programme guide (EPG) is included and loads into players that support it, showing what is on now and next.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment & refunds',
    items: [
      { q: 'How do I pay?', a: 'Use the [plan finder or order form](/order/) to send your choice on WhatsApp. The team confirms the available payment methods and activation in the chat. No payment is taken on this website.' },
      { q: 'Is there a refund policy?', a: 'Yes. If a technical problem stops you watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. Read the [refund policy](/refund-policy/) for details.' },
    ],
  },
  {
    id: 'help',
    title: 'Problems & support',
    items: [
      { q: 'What internet speed do I need?', a: 'As a guide, around 10 Mbps for HD and 25 Mbps or more for 4K, per screen. A wired connection is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes deeper.' },
      { q: 'A channel is not working. What should I do?', a: 'Try another channel to check your connection, restart the player, then [send the channel name to the team](/contact/). The [Help Center](/help/troubleshooting/) has more fixes.' },
      { q: 'When can I reach support?', a: 'Around the clock. A person answers WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You do not pay anything or share card details to test StreamKing. The team sends trial login details on WhatsApp.' },
  { q: 'What can I test during the trial?', a: 'The live channels, the TV guide and the picture quality on your own device and internet connection. Tell the team which channels matter most to you in the form.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like what you saw, pick a [plan](/plans/) and the team activates it for you.' },
  { q: 'Can I request a trial for a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address from the sticker under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is a credit?', a: 'One credit equals one month of service for one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Do I set my own prices?', a: 'Yes. You decide what to charge your clients. The [profit calculator](/reseller/#calculator) gives a quick estimate.' },
  { q: 'How do I get my panel?', a: 'Choose a credit pack and send the request on WhatsApp. The team confirms payment and gives you access to your reseller panel in the chat.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team will show you how creating and renewing lines works.' },
  { q: 'Do my clients get support?', a: 'You are your clients’ first contact. StreamKing supports you, the reseller, on WhatsApp 24/7, and the public [setup guides](/installation/) are free for anyone to read.' },
];
