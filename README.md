# StreamKing IPTV website

Official website for **StreamKing IPTV**: https://www.streamkingtv.net/ (www is the canonical host).

- **Stack:** Next.js 16 (App Router) · React 19 · JavaScript/JSX only
- **Node:** ≥ 20.9

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run assets     # rebuild the logo, icons, favicon and social share image
```

## Where things live

| File | What it controls |
|---|---|
| `src/config/site.js` | Brand, domain, WhatsApp number, confirmed facts, prefilled WhatsApp messages, search-console verification codes |
| `src/config/pricing.js` | Plan prices (3/6/12 months × 1/2/3 screens), badges, reseller credit packs |
| `src/data/content.js` | Homepage categories, highlights, steps and the player screenshot gallery |
| `src/data/faq.js`, `help.js`, `guides.js`, `devices.js`, `legal.js` | FAQ, Help Center articles, setup guides, device list and legal pages |
| `src/data/posts/*.js` | Blog articles (Markdown-style, parsed by `src/lib/article.js`) |
| `src/styles/*.css` | Design tokens, base styles, components and page sections |

Values left as `null` in `facts` are unconfirmed and stay hidden. Only genuine, consented reviews go in `reviews`. Set `legalReviewed = true` in `src/data/legal.js` once the policies have been checked and the bracketed placeholders filled in.

The WhatsApp number is only used inside `wa.me` links and is never printed on the page.
