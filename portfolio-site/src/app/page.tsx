// Homepage: "atelier" (components/atelier), a premium studio site for businesses hiring someone to
// build their website. Copy and project data live in data/projects.ts; the shared SEO footer is
// rendered inside it.
import Atelier from '@/components/atelier/Atelier';
import '@/components/atelier/atelier.css';
import { SiteFooter } from '@/components/SiteFooter';
import { clients, products } from '@/data/projects';
import { CALENDLY_URL } from '@/data/inquiry';

const EMAIL = 'thomasosayi@gmail.com';

export default function Home() {
  return (
    <Atelier products={products} clients={clients} email={EMAIL} calendly={CALENDLY_URL}>
      <SiteFooter className="sitefoot-home" />
    </Atelier>
  );
}
