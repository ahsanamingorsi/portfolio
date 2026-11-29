import type { Project } from '../../data/types';
import { Logo } from '../ui/Logo';

/**
 * Placeholder for projects without a screenshot. It is plainly a placeholder,
 * never a mock-up of an interface.
 */
export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="pvisual" role="img" aria-label={`${project.title}: screenshot not added yet`}>
      <span className="pvisual__mark" aria-hidden="true"><Logo height={180} /></span>
      <span className="pvisual__title" aria-hidden="true">{project.title}</span>
      <span className="pvisual__note" aria-hidden="true">Screenshot not added yet</span>
    </div>
  );
}
