import Image from 'next/image';
import { GOTO } from '@/data/talks';
import { Journal } from '@/components/Journal';
import { Tokengochi } from '@/components/Tokengochi';
import { ThemeToggle } from '@/components/ThemeToggle';
import { JOURNAL } from '@/data';
import { repository } from '@/data/journal';
import { CV, LEAD, INTRO, CURRENTLY, SITE_DESCRIPTION } from '@/data/intro';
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
      workExample: JOURNAL.flatMap((entry) => entry.projects ?? []).map((item) => ({
        '@type': 'CreativeWork',
        name: item.name,
        url: item.repo ? repository(item.repo) : undefined,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />
      <div className="sheet" id="top">
        <header>
          <div className="masthead">
            <span>Tech lead at IDEXX · Auckland, NZ</span>
            <a href={CV}>CV ↗</a>
          </div>
          <h1>
            <span>Wesley</span> <span>Coetzee</span>
          </h1>
          <p className="lead">{LEAD}</p>
          <p>{INTRO}</p>
          <Tokengochi />
          <figure>
            <div className="cover">
              <Image {...GOTO.image} alt={GOTO.image.alt} loading="eager" fetchPriority="high" />
            </div>
            <figcaption>
              GOTO Amsterdam · 2024
              <a href="#talk">About the talk ↓</a>
            </figcaption>
          </figure>
          <div className="currently">
            <p className="eyebrow">Currently</p>
            <p>{CURRENTLY}</p>
          </div>
        </header>
        <main id="main-content">
          <Journal />
        </main>
        <footer>
          <a href="https://github.com/wezzcoetzee">GitHub ↗</a>
          <a href="https://medium.com/@wezzcoetzee">Medium ↗</a>
          <a href="https://www.linkedin.com/in/wesleycoetzee/">LinkedIn ↗</a>
          <a href="#top">Top ↑</a>
          <ThemeToggle />
        </footer>
      </div>
    </>
  );
}
