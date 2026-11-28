/** Marketing content blocks. Every statement must stay true for StreamKing IPTV. */

/**
 * Content categories (homepage explorer + /channels/).
 * No per-category channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & live TV' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'football', tab: 'sport', icon: 'trophy', tone: 'blue', title: 'Football & soccer', text: 'League nights, cup ties and weekend kick-offs from Europe and the Americas, with the fixture shown in the TV guide.' },
  { id: 'us-sports', tab: 'sport', icon: 'trophy', tone: 'cyan', title: 'North American sports', text: 'Hockey, basketball, baseball and gridiron networks, plus the regional sports channels fans in the USA and Canada look for.' },
  { id: 'events', tab: 'sport', icon: 'bolt', tone: 'gold', title: 'Fight nights & big events', text: 'Combat sport, motorsport and one-off events grouped in their own section so they are easy to find on the night.' },
  { id: 'movies', tab: 'screen', icon: 'film', tone: 'blue', title: 'Movies on demand', text: 'Part of a 200,000+ title library: recent releases, classics and box sets, with posters, ratings and a resume point.' },
  { id: 'series', tab: 'screen', icon: 'play', tone: 'cyan', title: 'Series & box sets', text: 'Full seasons sorted by show, so you can start at episode one or pick up exactly where you stopped.' },
  { id: '4k', tab: 'screen', icon: 'spark', tone: 'gold', title: '4K Ultra HD corner', text: 'A dedicated block of 4K channels and titles for big TVs, with Full HD versions for slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'blue', title: '24-hour news', text: 'National and international news channels running around the clock, from business bulletins to breaking stories.' },
  { id: 'locals', tab: 'live', icon: 'tv', tone: 'cyan', title: 'Local & network TV', text: 'Network channels and local stations grouped by city and region, each with what is on now and next.' },
  { id: 'entertainment', tab: 'live', icon: 'music', tone: 'gold', title: 'Entertainment & lifestyle', text: 'Reality, cooking, travel, music and documentary channels for the evenings when there is no match on.' },
  { id: 'kids', tab: 'family', icon: 'kids', tone: 'blue', title: 'Cartoons & kids TV', text: 'Animation and children’s channels in their own categories, easy to lock away from the adult sections in most players.' },
  { id: 'family', tab: 'family', icon: 'users', tone: 'cyan', title: 'Family movie night', text: 'Animated films and feel-good picks in the on-demand library, ready for the weekend sofa session.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'gold', title: 'Channels from every region', text: 'Packages from Europe, the Americas, Africa, Asia and the Middle East, so expats and bilingual homes keep their home TV.' },
];

/** Headline numbers (only confirmed facts — see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
];

export const features = [
  { icon: 'spark', title: '4K where it counts', text: 'Hundreds of channels and titles stream in 4K Ultra HD, the rest in Full HD. The final picture depends on the source, your device and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real TV guide', text: 'See what is on now, next and tonight. The [electronic programme guide](/blog/m3u-vs-xtream-codes/) loads into your player automatically.' },
  { icon: 'devices', title: 'Your devices, not ours', text: 'Use any [supported device](/devices/): Firestick, Android TV, Samsung, LG, Apple TV, MAG, phones, tablets and computers.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Choose an Xtream Codes login, an M3U playlist link or a MAG portal. Our [comparison article](/blog/m3u-vs-xtream-codes/) explains which suits you.' },
  { icon: 'grid', title: 'Tidy categories', text: 'Sport, news, film, kids and international channels are grouped by type and country, so the [line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Pick how many devices stream at the same time. The [screen guide](/blog/how-many-iptv-screens/) helps you size it for your home.' },
  { icon: 'chat', title: 'People, not tickets', text: 'Message the [support team](/help/) on WhatsApp at any hour and a person answers setup, account and playback questions.' },
  { icon: 'gift', title: 'Test it for free', text: 'Not sure yet? [Request a free trial](/free-trial/) and check the picture on your own TV and internet first.' },
];

/** Short promises under the plan finder / pricing. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'Fill in the [trial form](/free-trial/) and test StreamKing on your own screen before you pay.' },
  { icon: 'plans', title: 'Clear, fixed prices', text: '[3, 6 and 12-month plans](/plans/) with the price, length and screen count shown up front. No contract.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault that support cannot fix stops you watching, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'USA, Canada & Europe', text: 'Built for viewers on both sides of the Atlantic, with channels from every region.' },
];

export const steps = [
  { n: 1, title: 'Pick screens and length', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months in the [plan finder](/plans/). Unsure? Start with a [free trial](/free-trial/).', href: '/plans/', cta: 'Open the plan finder' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your selection arrives in a prefilled message. The team confirms payment and sends your [Xtream, M3U or MAG details](/blog/m3u-vs-xtream-codes/).', href: '/order/', cta: 'See the order form' },
  { n: 3, title: 'Install and press play', text: 'Follow the [guide for your device](/installation/), paste your login and the channels load. Stuck? Help is a message away.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots supplied by the owner.
 * Captions describe only what is visible.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Movies & series' },
  { id: 'kids', label: 'Kids' },
];

const S = (name) => `/images/screens/${name}.webp`;

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Live hockey', image: S('sk-canada-hockey-live'), title: 'Live hockey with a full-day guide', text: 'A sport category open on a live hockey game, with every sports channel on the left and the day’s schedule along the bottom.' },
  { id: 'football-live', cat: 'sport', tag: 'Football', image: S('sk-football-live-hd'), title: 'League football, live in HD', text: 'A football match playing live, beside a long list of sports channels for football, golf, racing, tennis and more.' },
  { id: 'basketball', cat: 'sport', tag: 'Basketball', image: S('sk-basketball-package'), title: 'A basketball package with every game', text: 'A dedicated basketball category with a channel per game, here a summer league match with the live score on screen.' },
  { id: 'college-football', cat: 'sport', tag: 'Gridiron', image: S('sk-college-football-live'), title: 'College football with now-playing info', text: 'A live college football game, with each network in the category showing the matchup and kick-off time.' },
  { id: 'baseball-live', cat: 'sport', tag: 'Baseball', image: S('sk-baseball-live'), title: 'Baseball, one channel per game', text: 'A baseball package listing every game by matchup and start time, with a game about to start in the player.' },
  { id: 'gridiron-replays', cat: 'sport', tag: 'Replays', image: S('sk-gridiron-replays'), title: 'Full-game replays of the gridiron season', text: 'A replay category for American football, so a game you missed is still there to watch in full.' },
  { id: 'baseball-package', cat: 'sport', tag: 'Baseball', image: S('sk-baseball-package'), title: 'The baseball package between games', text: 'The baseball category with its game channels and a pitcher on screen while the next game is scheduled.' },
  { id: 'european-football', cat: 'sport', tag: 'Euro football', image: S('sk-european-football-replay'), title: 'European club football replays', text: 'A replay category for European club competitions, with a full match playing and the score in the corner.' },
  { id: 'football-replay', cat: 'sport', tag: 'Football', image: S('sk-football-replay-hd'), title: 'Big-match replays in HD', text: 'Another European football replay, with the match list down the side so you can pick any game.' },
  { id: 'motorsport', cat: 'sport', tag: 'Motorsport', image: S('sk-motorsport-paddock'), title: 'Formula 1 and MotoGP coverage', text: 'A motorsport category with F1 channels in several languages and a paddock interview playing live.' },
  { id: 'sports-studio', cat: 'sport', tag: 'Sports TV', image: S('sk-sports-studio'), title: 'Sports networks channel by channel', text: 'A premium sports category listing each numbered channel, with a studio analysis show on screen.' },
  { id: 'news', cat: 'live', tag: 'News', image: S('sk-us-news-guide'), title: 'News networks with now-and-next', text: 'A news category listing dozens of channels, each with the programme on air and a progress bar, beside the live picture.' },
  { id: 'news-network', cat: 'live', tag: 'Breaking news', image: S('sk-news-network-live'), title: '24-hour news, live', text: 'A news network category with business and world news channels and a live news broadcast playing.' },
  { id: 'international-news', cat: 'live', tag: 'World news', image: S('sk-international-news'), title: 'International news and general TV', text: 'A general entertainment category with news bulletins playing live and the schedule for each channel.' },
  { id: 'local-news', cat: 'live', tag: 'Local TV', image: S('sk-local-news-live'), title: 'Local stations with their own news', text: 'Local network stations listed city by city, with a midday news bulletin covering a breaking story.' },
  { id: 'european-uhd', cat: 'live', tag: 'Europe 4K', image: S('sk-european-uhd-channels'), title: 'European channels in UHD', text: 'A European UHD category with national channels in 4K, each with its current programme and time.' },
  { id: 'series-network', cat: 'live', tag: 'Premium TV', image: S('sk-premium-series-network'), title: 'Premium series channels', text: 'A premium-network category streaming a drama series, with the long category list showing networks from several countries.' },
  { id: 'drama', cat: 'live', tag: 'Drama', image: S('sk-drama-network'), title: 'Network drama in the evening', text: 'A network channel playing a drama series, inside a category of news and entertainment stations.' },
  { id: 'abc', cat: 'live', tag: 'Local TV', image: S('sk-abc-locals-morning'), title: 'Local stations by city', text: 'Local network stations listed city by city, with the morning show playing and the guide timeline underneath.' },
  { id: 'cbs', cat: 'live', tag: 'Local TV', image: S('sk-cbs-locals-travel'), title: 'Regional affiliates and their schedules', text: 'Another network’s regional affiliates, here on a Saturday-morning travel show, with upcoming programmes in the guide.' },
  { id: 'movie-collection', cat: 'vod', tag: 'Movies', image: S('sk-movie-collection'), title: 'Streaming-service movie collections', text: 'Thousands of films grouped by streaming service and genre, sorted by date added, with posters and ratings.' },
  { id: '4k-series', cat: 'vod', tag: 'Series in 4K', image: S('sk-4k-series-grid'), title: 'Series collections in 4K', text: 'A 4K series category with dozens of shows, each with poster, rating and year, beside the full list of series collections.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('sk-anime-series'), title: 'A full anime library', text: 'An English anime category with hundreds of shows, from classics to new releases.' },
  { id: 'family-series', cat: 'vod', tag: 'Family series', image: S('sk-family-series'), title: 'Family and animated series', text: 'A family series collection with live-action and animated shows sorted by date added.' },
  { id: 'movie-playing', cat: 'vod', tag: 'Now playing', image: S('sk-movie-now-playing'), title: 'A film in the built-in player', text: 'An action film playing in the player, with the movie categories on the left and a progress bar to resume later.' },
  { id: 'library', cat: 'vod', tag: 'On demand', image: S('sk-movie-library'), title: 'The movie library', text: 'On-demand movies sorted by date added, with posters and collections down the side.' },
  { id: 'europe', cat: 'vod', tag: 'Europe', image: S('sk-european-movies'), title: 'European film collections', text: 'Film collections in a grid view, from new releases to themed sets, in a European section of the library.' },
  { id: 'movie-channels', cat: 'vod', tag: 'Movie channels', image: S('sk-premium-movie-channels'), title: 'Movie channels in a classic layout', text: 'A second player style: categories on the left, movie channels in the middle and the selected film playing on the right.' },
  { id: 'kids', cat: 'kids', tag: 'Kids', image: S('sk-kids-cartoon-channels'), title: 'Cartoon and kids channels', text: 'A kids category with animation channels and the programme information for the cartoon on screen.' },
  { id: 'kids-movie', cat: 'kids', tag: 'Kids movies', image: S('sk-kids-movie-playing'), title: 'Animated films for children', text: 'An animated family film playing from a kids movie category, with the progress bar to pick up later.' },
];

