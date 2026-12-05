// Homepage: the "studio" redesign (components/studio). Copy and project data still live in
// data/projects.ts; the shared SEO footer is rendered inside it.
import Studio from '@/components/studio/Studio';
import '@/components/studio/studio.css';
import { SiteFooter } from '@/components/SiteFooter';
import { clients, experience, products, ringWords } from '@/data/projects';
import { CALENDLY_URL } from '@/data/inquiry';

const EMAIL = 'thomasosayi@gmail.com';

export default function Home() {
  return (
    <Studio products={products} clients={clients} experience={experience} ringWords={ringWords} email={EMAIL} calendly={CALENDLY_URL}>
      <SiteFooter className="sitefoot-home" />
    </Studio>
  );
}
