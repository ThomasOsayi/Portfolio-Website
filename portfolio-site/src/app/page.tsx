// Homepage: "the reel" (components/reel), a director's showreel. Copy and project data live in
// data/projects.ts; the shared SEO footer is rendered inside it.
import Reel from '@/components/reel/Reel';
import '@/components/reel/reel.css';
import { SiteFooter } from '@/components/SiteFooter';
import { clients, experience, products, ringWords } from '@/data/projects';
import { CALENDLY_URL } from '@/data/inquiry';

const EMAIL = 'thomasosayi@gmail.com';

export default function Home() {
  return (
    <Reel products={products} clients={clients} experience={experience} ringWords={ringWords} email={EMAIL} calendly={CALENDLY_URL}>
      <SiteFooter className="sitefoot-home" />
    </Reel>
  );
}
