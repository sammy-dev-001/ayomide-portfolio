import { useState } from 'react';
import { ProjectPreview } from './ProjectPreviews';

/**
 * Renders a project's reference image, falling back to the schematic
 * ProjectPreview if no image is configured or the asset fails to load.
 */
export default function ProjectMedia({ project, className = '', imageClassName = '', priority = false }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(project?.image) && !failed;

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {showImage ? (
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} preview`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imageClassName}`}
        />
      ) : (
        <ProjectPreview projectId={project?.id} />
      )}
    </div>
  );
}
