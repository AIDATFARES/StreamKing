import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | IPTV Blog: Setup Guides, 4K & Buffering Fixes';
const description =
  'StreamKing IPTV blog: in-depth guides to choosing screens, fixing buffering, picking a device and understanding M3U, Xtream Codes, MAG portals and the TV guide.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="The StreamKing IPTV blog"
        lead="In-depth, practical guides from the StreamKing IPTV team: how many screens you really need, which device to buy, how logins work and how to keep the picture smooth. Short answers live in the [Help Center](/help/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="Got a topic you want covered?" text="Send your question to the StreamKing team through the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
