import type { Ref } from 'react';
import { FiExternalLink, FiX } from 'react-icons/fi';

import { ItemArt } from 'src/components/ItemArt/ItemArt';
import { type Project, projectKindLabels } from 'src/data/projects';

import styles from './ExaminePanel.module.scss';

interface ExaminePanelProps {
  caseNumber: string;
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  ref: Ref<HTMLElement>;
}

export const ExaminePanel = ({ caseNumber, isOpen, onClose, project, ref }: ExaminePanelProps) => (
  <aside
    aria-labelledby="examine-title"
    className={styles.panel}
    data-open={isOpen}
    ref={ref}
    tabIndex={-1}
  >
    <button aria-label="Close" className={styles.close} onClick={onClose} type="button">
      <FiX aria-hidden />
    </button>
    <div className={styles.stage}>
      <ItemArt className={styles.art} key={project.id} name={project.item.name} />
    </div>
    <div className={styles.details}>
      <p className={styles.meta}>
        Case {caseNumber}, {projectKindLabels[project.kind].toLowerCase()}
      </p>
      <h3 id="examine-title">{project.name}</h3>
      <p>{project.description}</p>
    </div>
    <ul className={styles.links}>
      {project.links.map(({ href, label }) => (
        <li key={href}>
          <a href={href} rel="noopener noreferrer" target="_blank">
            {label}
            <FiExternalLink aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  </aside>
);
