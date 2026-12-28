import { useState } from 'react';

import { Doodle } from 'src/components/Doodle/Doodle';
import { type ProjectKind, projectKindLabels, projects } from 'src/data/projects';

import styles from './Projects.module.scss';

type Filter = ProjectKind | 'all';

const filters: { count: number; label: string; value: Filter }[] = [
  { count: projects.length, label: 'All', value: 'all' },
  ...(Object.keys(projectKindLabels) as ProjectKind[]).map((kind) => ({
    count: projects.filter((project) => project.kind === kind).length,
    label: projectKindLabels[kind],
    value: kind,
  })),
];

const PenCircle = () => (
  <svg aria-hidden="true" className={styles.circle} preserveAspectRatio="none" viewBox="0 0 100 40">
    <path
      d="M58 4C24 0 2 9 3 21s25 17 53 16 42-9 41-19S66 1 34 6"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export const Projects = () => {
  const [filter, setFilter] = useState<Filter>('all');

  const visibleProjects = projects.filter(({ kind }) => filter === 'all' || kind === filter);

  return (
    <section aria-labelledby="projects-title" className={styles.projects}>
      <header className={styles.header}>
        <h2 id="projects-title">Projects</h2>
        <div aria-label="Filter projects" className={styles.filters} role="group">
          {filters.map(({ count, label, value }) => (
            <button
              aria-pressed={filter === value}
              key={value}
              onClick={() => setFilter(value)}
              type="button"
            >
              {label} ({count}){filter === value && <PenCircle />}
            </button>
          ))}
        </div>
      </header>

      <ul>
        {visibleProjects.map(({ description, doodle, id, links, name }) => (
          <li className={styles.entry} key={id}>
            <div className={styles.margin}>
              <Doodle name={doodle} />
            </div>
            <div className={styles.story}>
              <h3>
                <a href={links[0].href} rel="noopener noreferrer" target="_blank">
                  {name}
                </a>
              </h3>
              <p>
                <span className={styles.description}>{description}</span>
              </p>
              <ul className={styles.links}>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} rel="noopener noreferrer" target="_blank">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
