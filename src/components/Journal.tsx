import Image from 'next/image';
import { JOURNAL } from '@/data';
import { GOTO } from '@/data/talks';
import { type Entry, repository } from '@/data/journal';
import { formatShipDate } from '@/data/ship-date';
import { Office } from './Office';
import { Onboarding } from './Onboarding';
import { Screenshot } from './Screenshot';

const years = [...new Set(JOURNAL.map((entry) => entry.date.slice(0, 4)))];
const categories = ['All', 'Projects', 'Work', 'Talks', 'Writing'] as const;

function Feature() {
  const image = GOTO.image;
  const watch = GOTO.links[0];
  return (
    <article className="feature">
      <a className="cover" href={watch.url}>
        <Image {...image} alt={image.alt} loading="eager" fetchPriority="high" />
      </a>
      <p className="eyebrow">GOTO Amsterdam · 2024</p>
      <h2>{GOTO.title}</h2>
      <p>
        How do you steer energy assets in real time? Sebastian Du Rand and I share how the
        architecture evolved.
      </p>
      <a className="watch" href={watch.url}>
        {watch.label} ↗
      </a>
    </article>
  );
}

function Note({ entry }: { entry: Entry }) {
  const { date, category, projects, image } = entry;
  const month = date.includes('-') ? formatShipDate(date).split(' ')[0] : '';
  return (
    <details data-category={category} data-project={projects?.length}>
      <summary>
        <time dateTime={date} aria-label={formatShipDate(date)}>
          {month}
        </time>
        <span>
          {entry.archived && <small>Archived </small>}
          {entry.title}
        </span>
      </summary>
      <div className="note">
        {entry.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {entry.steps && <p className="steps">{entry.steps.join(' → ')}</p>}
        {entry.diagram === 'office' && <Office />}
        {entry.diagram === 'onboarding' && <Onboarding />}
        {image && <Screenshot image={image} />}
        {projects?.map(({ repo, name, description }) => (
          <div key={name}>
            {repo ? (
              <a href={repository(repo)}>{description ? name : 'GitHub'} ↗</a>
            ) : (
              description && <strong>{name}</strong>
            )}
            {description && <p>{description}</p>}
          </div>
        ))}
        {entry.links?.map(({ label, url }) => (
          <a key={url} href={url}>
            {label} ↗
          </a>
        ))}
      </div>
    </details>
  );
}

export function Journal() {
  return (
    <div className="journal">
      <fieldset>
        <legend className="sr-only">Filter the journal</legend>
        {categories.map((category) => (
          <label key={category}>
            <input
              className="sr-only"
              name="category"
              type="radio"
              value={category}
              defaultChecked={category === 'All'}
            />
            {category}
          </label>
        ))}
      </fieldset>
      <Feature />
      {years.map((year) => (
        <section key={year} aria-labelledby={'year-' + year}>
          <h2 id={'year-' + year}>{year}</h2>
          {JOURNAL.filter((entry) => entry.date.startsWith(year)).map((entry) => (
            <Note key={entry.title} entry={entry} />
          ))}
        </section>
      ))}
    </div>
  );
}
