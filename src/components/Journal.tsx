import { JOURNAL } from '@/data';
import { GOTO } from '@/data/talks';
import { type Entry, repository } from '@/data/journal';
import { formatShipDate } from '@/data/ship-date';
import { Office } from './Office';
import { Onboarding } from './Onboarding';
import { Screenshot } from './Screenshot';

const years = [...new Set(JOURNAL.map((entry) => entry.date.slice(0, 4)))];
const categories = ['All', 'Projects', 'Work', 'Talks', 'Writing'] as const;

function Highlights() {
  const recent = JOURNAL.filter((entry) => entry.category === 'Projects' && entry.summary).slice(
    0,
    4
  );
  const year = recent[0]?.date.slice(0, 4);
  const watch = GOTO.links[0];
  return (
    <>
      {recent.length > 0 && (
        <section className="recent" aria-labelledby="recent">
          <h2 id="recent">
            Recent projects{' '}
            {recent.every((entry) => entry.date.slice(0, 4) === year) && <span>{year}</span>}
          </h2>
          {recent.map((entry) => (
            <Note key={entry.title} entry={entry} />
          ))}
        </section>
      )}
      <article className="feature" id="talk">
        <p className="eyebrow">GOTO Amsterdam · 2024</p>
        <h2>{GOTO.title}</h2>
        <p>
          How do you keep a power plant running when parts of the system fail? Sebastian Du Rand and
          I walk through the architecture we built.
        </p>
        <a className="watch" href={watch.url}>
          {watch.label} ↗
        </a>
      </article>
    </>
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
          {entry.summary && <span className="description">{entry.summary}</span>}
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
      <Highlights />
      <details className="archive">
        <summary>Full journal</summary>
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
        {years.map((year) => (
          <section key={year} aria-labelledby={'year-' + year}>
            <h2 id={'year-' + year}>{year}</h2>
            {JOURNAL.filter((entry) => entry.date.startsWith(year)).map((entry) => (
              <Note key={entry.title} entry={entry} />
            ))}
          </section>
        ))}
      </details>
    </div>
  );
}
