// Homepage: "walk in" (components/gallery). You start outside a white gallery room, walk in as you
// scroll, and the rest of the site happens on its walls. Copy and project data live in
// data/projects.ts; the shared SEO footer is rendered inside it.
import Gallery from '@/components/gallery/Gallery';
import '@/components/gallery/gallery.css';
import { SiteFooter } from '@/components/SiteFooter';
import { clients, products } from '@/data/projects';
import { CALENDLY_URL } from '@/data/inquiry';

const EMAIL = 'thomasosayi@gmail.com';

export default function Home() {
  return (
    <Gallery products={products} clients={clients} email={EMAIL} calendly={CALENDLY_URL}>
      <SiteFooter className="sitefoot-home" />
    </Gallery>
  );
}
