/**
 * Device compatibility.
 * StreamKing IPTV works through player apps: you receive login details and
 * enter them in a player, so a device is supported when a compatible player
 * runs on it. Set `supported: false` to hide a device everywhere.
 */
export const devices = [
  {
    slug: 'firestick',
    name: 'Amazon Fire TV & Firestick',
    short: 'Firestick',
    seoName: 'Firestick & Fire TV',
    group: 'tv',
    icon: 'stick',
    store: 'Amazon Appstore',
    summary: 'The quickest route from a plain TV to StreamKing: plug in the stick, add a player from the Amazon Appstore and paste your [Xtream or M3U details](/blog/m3u-vs-xtream-codes/).',
    supported: true,
  },
  {
    slug: 'android-tv',
    name: 'Android TV & Google TV',
    short: 'Android TV',
    group: 'tv',
    icon: 'tv',
    store: 'Google Play Store',
    summary: 'Sony, TCL, Hisense and Philips TVs, Chromecast with Google TV and the NVIDIA Shield all install players from Google Play, the same store as [Android phones](/installation/android/).',
    supported: true,
  },
  {
    slug: 'samsung-tv',
    name: 'Samsung Smart TV',
    short: 'Samsung TV',
    group: 'tv',
    icon: 'tv',
    store: 'Samsung Apps (Smart Hub)',
    summary: 'Most Tizen sets need no extra hardware: choose a player in Samsung Apps and sign in. [LG owners](/installation/lg-tv/) follow a very similar route.',
    supported: true,
  },
  {
    slug: 'lg-tv',
    name: 'LG Smart TV',
    short: 'LG TV',
    group: 'tv',
    icon: 'tv',
    store: 'LG Content Store',
    summary: 'webOS televisions pick up a player from the LG Content Store and stream StreamKing straight to the panel, much like [Samsung TVs](/installation/samsung-tv/).',
    supported: true,
  },
  {
    slug: 'apple-tv',
    name: 'Apple TV',
    short: 'Apple TV',
    group: 'tv',
    icon: 'box',
    store: 'App Store',
    summary: 'A polished tvOS experience with a player from the App Store. Many of the same apps also run on [iPhone and iPad](/installation/iphone/).',
    supported: true,
  },
  {
    slug: 'mag',
    name: 'MAG set-top boxes',
    short: 'MAG box',
    seoName: 'MAG Box',
    group: 'tv',
    icon: 'box',
    store: null,
    summary: 'Nothing to install: send the box’s MAC address to support, then type the portal address into the system settings. The [login types article](/blog/m3u-vs-xtream-codes/) explains portals.',
    supported: true,
  },
  {
    slug: 'iphone',
    name: 'iPhone & iPad',
    short: 'iPhone & iPad',
    group: 'mobile',
    icon: 'phone',
    store: 'App Store',
    summary: 'Carry your channels on iOS and iPadOS for commutes and hotel rooms, then switch to [Apple TV](/installation/apple-tv/) when you get home.',
    supported: true,
  },
  {
    slug: 'android',
    name: 'Android phones & tablets',
    short: 'Android mobile',
    seoName: 'Android Phone & Tablet',
    group: 'mobile',
    icon: 'tablet',
    store: 'Google Play Store',
    summary: 'Samsung, Pixel, Xiaomi and other Android devices run the same players as [Android TV](/installation/android-tv/), so one login works on both.',
    supported: true,
  },
  {
    slug: 'windows',
    name: 'Windows PC',
    short: 'Windows',
    group: 'computer',
    icon: 'laptop',
    store: 'Microsoft Store',
    summary: 'Watch at your desk with a player from the Microsoft Store, or open your [M3U playlist](/blog/m3u-vs-xtream-codes/) in a desktop media player such as VLC.',
    supported: true,
  },
  {
    slug: 'mac',
    name: 'Mac',
    short: 'Mac',
    group: 'computer',
    icon: 'laptop',
    store: 'Mac App Store',
    summary: 'MacBook and iMac owners can use a native player from the Mac App Store or a playlist in VLC, just as on [Windows](/installation/windows/).',
    supported: true,
  },
];

export const deviceGroups = [
  { id: 'tv', label: 'TVs & streaming boxes' },
  { id: 'mobile', label: 'Phones & tablets' },
  { id: 'computer', label: 'Computers' },
];

export const supportedDevices = () => devices.filter((d) => d.supported);
