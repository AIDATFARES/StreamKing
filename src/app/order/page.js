import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StreamKing IPTV | Order IPTV: Pick Plan, Screens & Device';
const description =
  'StreamKing IPTV order form: choose 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 4K, TV guide and 24/7 help in every plan.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Plans & pricing', path: '/plans/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your StreamKing IPTV plan"
        lead="Choose your plan, screens and device, and StreamKing IPTV turns it into a WhatsApp message. A team member confirms the price, payment and activation in the same chat. Want to compare first? See [every plan](/plans/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
