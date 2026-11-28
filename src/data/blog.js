import { countWords, readingMinutes } from '@/lib/article';
import howManyScreens from './posts/how-many-iptv-screens';
import fixBuffering from './posts/fix-iptv-buffering';
import m3uVsXtream from './posts/m3u-vs-xtream-codes';
import bestDevices from './posts/best-iptv-devices';

/**
 * Blog articles. Each lives in ./posts/<slug>.js, written in the light
 * Markdown-style format parsed by lib/article.js.
 * If a slug ever changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [howManyScreens, fixBuffering, m3uVsXtream, bestDevices].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
