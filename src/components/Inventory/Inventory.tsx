import { type KeyboardEvent, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { ItemArt } from 'src/components/ItemArt/ItemArt';
import { type Project, type ProjectKind, projectKindLabels, projects } from 'src/data/projects';

import { ExaminePanel } from './ExaminePanel';
import styles from './Inventory.module.scss';

type Filter = ProjectKind | 'all';

const filters: { count: number; label: string; value: Filter }[] = [
  { count: projects.length, label: 'All', value: 'all' },
  ...(Object.keys(projectKindLabels) as ProjectKind[]).map((kind) => ({
    count: projects.filter((project) => project.kind === kind).length,
    label: projectKindLabels[kind],
    value: kind,
  })),
];

const cases = projects.map((project, index) => ({
  caseNumber: String(index + 1).padStart(2, '0'),
  project,
}));

export const Inventory = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedId, setSelectedId] = useState(projects[0]?.id);
  const [isExamining, setIsExamining] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const visibleCases = cases.filter(({ project }) => filter === 'all' || project.kind === filter);
  const selectedCase = cases.find(({ project }) => project.id === selectedId);

  const examine = (id: Project['id'], trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    flushSync(() => {
      setSelectedId(id);
      setIsExamining(true);
    });
    panelRef.current?.focus({ preventScroll: true });
  };

  const stopExamining = () => {
    setIsExamining(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && isExamining) stopExamining();
  };

  return (
    <section
      aria-labelledby="inventory-title"
      className={styles.inventory}
      onKeyDown={handleKeyDown}
    >
      <header className={styles.header}>
        <h2 id="inventory-title">Attaché case</h2>
        <div aria-label="Filter projects" className={styles.filters} role="group">
          {filters.map(({ count, label, value }) => (
            <button
              aria-pressed={filter === value}
              key={value}
              onClick={() => setFilter(value)}
              type="button"
            >
              {label} <span>{count}</span>
            </button>
          ))}
        </div>
      </header>

      <div className={styles.case}>
        <ul className={styles.grid}>
          {visibleCases.map(({ project }) => (
            <li
              key={project.id}
              style={{
                '--columns': project.item.columns,
                '--rows': project.item.rows,
              }}
            >
              <button
                aria-current={project.id === selectedId}
                className={styles.slot}
                onClick={(event) => examine(project.id, event.currentTarget)}
                type="button"
              >
                <ItemArt className={styles.art} name={project.item.name} />
                <span className={styles.name}>{project.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {selectedCase && (
        <ExaminePanel
          {...selectedCase}
          isOpen={isExamining}
          onClose={stopExamining}
          ref={panelRef}
        />
      )}
    </section>
  );
};
