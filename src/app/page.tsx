import { SiteHeader } from '@/components/SiteHeader';
import { WorkList } from '@/components/WorkList';
import { MediaList } from '@/components/MediaList';
import { SocialLinks } from '@/components/SocialLinks';
import { WORK } from '@/data';
import { HEADLINE, SITE_DESCRIPTION } from '@/data/intro';

const SITE_URL = 'https://wezzcoetzee.com';

export default function Home() {
  const personData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Wesley Coetzee',
    jobTitle: ['Tech Lead', 'Principal Software Engineer'],
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/avatar.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Auckland',
      addressCountry: 'NZ',
    },
    sameAs: [
      'https://www.linkedin.com/in/wesleycoetzee/',
      'https://github.com/wezzcoetzee',
      'https://medium.com/@wezzcoetzee',
      'https://x.com/wezzcoetzee',
      'https://stackoverflow.com/users/5658060/wesley-coetzee',
    ],
    knowsAbout: [
      'AI Agents',
      'Model Context Protocol',
      'Distributed Systems',
      'Event-Driven Architecture',
      'Technical Leadership',
      'Blockchain Infrastructure',
      'Smart Contract Security',
      'Blockchain Development',
      'Full Stack Development',
    ],
    mainEntityOfPage: { '@type': 'WebPage', '@id': SITE_URL },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Software Engineer',
      occupationalCategory: '15-1252.00',
      workExample: WORK.map((item) => ({
        '@type': 'CreativeWork',
        name: item.title,
        url: item.url,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />

      <div className="mx-auto w-full max-w-3xl px-6 py-10 md:py-14">
        <div className="fade-in">
          <SiteHeader />
        </div>

        <main id="main-content">
          <div className="fade-in mt-10 [animation-delay:80ms] md:mt-14">
            <h1>{HEADLINE}</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              I’m a tech lead at Idexx with a background in distributed systems and blockchain
              infrastructure.
            </p>
            <p className="mt-3 text-lg text-muted-foreground">
              I have a habit of turning minor inconveniences into side projects.
            </p>
          </div>

          <div className="divider fade-in my-10 [animation-delay:160ms] md:my-12" />

          <div className="fade-in grid grid-cols-1 items-start gap-x-10 gap-y-12 [animation-delay:160ms] md:grid-cols-2">
            <WorkList />
            <MediaList />
          </div>
        </main>

        <div className="divider fade-in my-10 [animation-delay:240ms] md:my-12" />

        <footer className="fade-in [animation-delay:240ms]">
          <SocialLinks />
        </footer>
      </div>
    </>
  );
}
