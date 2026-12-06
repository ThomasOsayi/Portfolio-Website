// Homepage: "the screening room" (components/screening). The work is shown the way a gallery shows a
// film, for businesses hiring someone to build their website. Copy and project data live in
// data/projects.ts; the shared SEO footer is rendered inside it.
import Screening from '@/components/screening/Screening';
import '@/components/screening/screening.css';
import { SiteFooter } from '@/components/SiteFooter';
import { clients, products } from '@/data/projects';
import { CALENDLY_URL } from '@/data/inquiry';

const EMAIL = 'thomasosayi@gmail.com';

export default function Home() {
  return (
    <Screening products={products} clients={clients} email={EMAIL} calendly={CALENDLY_URL}>
      <SiteFooter className="sitefoot-home" />
    </Screening>
  );
}
