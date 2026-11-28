import { devices } from './devices';

/**
 * Setup guides — one per supported device.
 * Steps stay app-neutral: StreamKing support tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently works best on their hardware.
 */

const loginStep = {
  title: 'Enter your StreamKing login',
  body: 'Choose the [login type](/blog/m3u-vs-xtream-codes/) that matches the message from StreamKing: Xtream Codes (server URL, username and password) or an M3U playlist link. Type or paste every character exactly. Logins are case-sensitive, and an extra space at the end is the most common reason a sign-in is refused.',
};

const firstLoadStep = {
  title: 'Let the first sync finish',
  body: 'The first time you sign in, the player downloads the whole channel list and the TV guide. Give it a minute or two. Then open a category, start a channel and add the ones you watch most to favourites so they sit at the top next time.',
};

const sharedRequirements = [
  'An active StreamKing plan or free trial, and the login details the team sent you',
  'A stable internet connection (a network cable beats Wi-Fi for TVs)',
  'Room on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The player says the login is wrong',
    a: 'Retype the details by hand rather than pasting them. Check capital letters, the number 0 against the letter O, and the full server address including “http://” and the port. Still refused? Send a photo of the error from the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, use a cable if you can and pause other downloads. Make sure you are inside the screen limit of [your plan](/plans/). The [buffering guide](/blog/fix-iptv-buffering/) has the full checklist.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can take a few minutes after the first sign-in. If it stays blank, look for “Update EPG” or “Reload guide” in the player settings. The [Help Center](/help/troubleshooting/) lists more fixes.',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Firestick turns almost any television with an HDMI port into a StreamKing screen. You add one player from the Amazon Appstore, enter your [login details](/blog/m3u-vs-xtream-codes/) once, and every channel is waiting on the home screen from then on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition television signed in to Amazon'],
    steps: [
      { title: 'Open Find on the home screen', body: 'Move to Find, then Search. You can also hold the microphone button and say the name of the player the StreamKing team suggested.' },
      { title: 'Install the player', body: 'Select the app, choose Get or Download and wait for the install to finish, then press Open. Not sure which player to choose? [Ask the team](/contact/) first.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is slow or closes by itself', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player and choose Clear cache, then Force stop. Restart the stick from Settings → My Fire TV → Restart. Low storage is a frequent cause, so uninstall apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV power a long list of [devices](/devices/): Sony, TCL, Hisense and Philips televisions, Chromecast with Google TV and the NVIDIA Shield among them. All use Google Play, so StreamKing is only a few clicks away.',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Find the app store', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, open Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player the [Help Center](/help/getting-started/) or the team recommended, select Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on start-up', a: 'Open Settings → Apps, choose the player, clear its cache and storage, then restart from Settings → System → Restart. Sign in again afterwards.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have their own app store with several IPTV players. Some accept your StreamKing login directly on the TV; others show a device code that you register on the player’s website. The steps are almost the same on [LG televisions](/installation/lg-tv/).',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps', body: 'Press Home on the remote, go to Apps and use the search icon to look for the player the team named.' },
      { title: 'Install and launch it', body: 'Select Install, then Open. If the player shows a device ID or MAC address on its first screen, note it down.' },
      { title: 'Add your StreamKing playlist', body: 'If there is a sign-in form, enter your StreamKing details. If you only see a device ID, follow the instructions on screen to add the playlist on the player’s website, or send the ID to the [StreamKing team](/contact/) for help.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in Apps', a: 'Available apps vary with the TV’s model year and country. The team can suggest another player for your set. A [Firestick](/installation/firestick/) is also an inexpensive, dependable alternative.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG Smart TVs use webOS and the LG Content Store. Setting up StreamKing follows the [Samsung route](/installation/samsung-tv/): install a player, connect your playlist and start watching.',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the store', body: 'Press Home and choose Apps (called LG Content Store on older models). Search for the player the team recommended.' },
      { title: 'Install the player', body: 'Select Install, then Launch. If a device ID or MAC address appears, keep it handy.' },
      { title: 'Connect your StreamKing playlist', body: 'Type your StreamKing login into the player or, for players that work with a device ID, add the playlist on the player’s website as shown on screen. The [team](/contact/) can walk you through either.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast motion looks jerky', a: 'Switch off TruMotion (motion smoothing) in the picture settings and connect the TV with a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, StreamKing plays inside an App Store player and is controlled with the Siri Remote, which makes it one of the smoothest living-room setups. Other devices are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and go to Search.' },
      { title: 'Download the player', body: 'Find the player the team suggested, select Get, then open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings → System → Restart. If it still fails, delete and reinstall the app, then [tell the team](/contact/) if the problem continues.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes skip apps entirely. They load StreamKing from a portal that recognises the box by its MAC address. The team links your box to your plan and sends the [portal address](/blog/m3u-vs-xtream-codes/) you type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address printed on the sticker under the box (it starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to StreamKing [on WhatsApp](/contact/). The team registers it to your plan and replies with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “StreamKing”, type the portal URL exactly as received and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. StreamKing loads as the box starts up again.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears', a: 'Check that the MAC address you sent matches the sticker exactly and that the portal URL has no typos, then restart. The [login types article](/blog/m3u-vs-xtream-codes/) explains how portals work.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, StreamKing goes wherever your iPhone or iPad goes: the kitchen, the garden, a hotel room abroad. At home it pairs neatly with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent version of iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player the team suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: put it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the player, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Streams stop on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, so the [buffering guide](/blog/fix-iptv-buffering/) has data-saving tips.' },
    ],
  },
  android: {
    intro: 'Android phones and tablets have plenty of IPTV players on Google Play, so StreamKing fits in your pocket as long as you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player the team recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows computer, use a dedicated IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly identical steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player the team suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load your playlist', body: 'In an IPTV player, sign in as in the next step. In VLC, open Media → Open Network Stream, paste your [M3U link](/blog/m3u-vs-xtream-codes/) and press Play.' },
      loginStep,
      { title: 'Browse your channels', body: 'In VLC press Ctrl + L to see the full playlist. A dedicated IPTV player adds categories, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View → Playlist (Ctrl + L) to see every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'Mac owners can watch StreamKing in a native player from the Mac App Store, or open the playlist in VLC, just as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player the team recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load your playlist', body: 'In an IPTV player, enter your StreamKing login. In VLC, choose File → Open Network, paste your [M3U link](/blog/m3u-vs-xtream-codes/) and click Open.' },
      loginStep,
      { title: 'Browse your channels', body: 'In VLC open Window → Playlist to list every channel. Dedicated players add categories, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS will not open the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask the team](/contact/) if unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Player apps change often, so the [StreamKing team](/contact/) recommends one that currently runs well on your exact model. Ask on WhatsApp at any time.',
        },
        {
          q: `Can I use the same plan on ${d.short} and another device?`,
          a: 'Yes. Install the player on as many devices as you like. How many can stream at the same moment depends on the [screen count of your plan](/plans/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
