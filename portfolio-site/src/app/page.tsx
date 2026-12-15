// Homepage: "full resolution" (components/resolution). The page sits on one LED video wall; client
// work plays on it and sharpens as you scroll. Copy and project data live in data/projects.ts; the
// shared SEO footer is rendered inside it. The earlier "walk in" gallery homepage is kept in
// components/gallery (its exhibits are reused here) and on the revamp/walk-in branch.
import Resolution from '@/components/resolution/Resolution';
import '@/components/gallery/gallery.css';
import '@/components/resolution/resolution.css';
import { SiteFooter } from '@/components/SiteFooter';
import { clients, products } from '@/data/projects';
import { CALENDLY_URL } from '@/data/inquiry';

const EMAIL = 'thomasosayi@gmail.com';

export default function Home() {
  return (
    <Resolution products={products} clients={clients} email={EMAIL} calendly={CALENDLY_URL}>
      <SiteFooter className="sitefoot-home" />
    </Resolution>
  );
}
