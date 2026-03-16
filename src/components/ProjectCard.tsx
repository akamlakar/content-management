import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';

interface ProjectCardProps {
  title: string;
  description: string;
  status: 'active' | 'beta' | 'planning' | 'archived';
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  docsUrl: string;
  icon?: string;
}

const statusConfig = {
  active: { label: 'Active', color: 'success' },
  beta: { label: 'Beta', color: 'info' },
  planning: { label: 'Planning', color: 'warning' },
  archived: { label: 'Archived', color: 'secondary' },
};

export default function ProjectCard({
  title,
  description,
  status,
  techStack,
  githubUrl,
  liveUrl,
  docsUrl,
  icon = '📦',
}: ProjectCardProps): JSX.Element {
  const statusInfo = statusConfig[status];

  return (
    <div className="card margin-bottom--lg">
      <div className="card__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '2rem' }}>{icon}</span>
          <h3 style={{ margin: 0 }}>{title}</h3>
        </div>
        <span className={clsx('badge', `badge--${statusInfo.color}`)}>
          {statusInfo.label}
        </span>
      </div>
      <div className="card__body">
        <p>{description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
          {techStack.map((tech, idx) => (
            <span key={idx} className="badge badge--secondary">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="card__footer">
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link className="button button--primary button--sm" to={docsUrl}>
            📚 Documentation
          </Link>
          {githubUrl && (
            <Link
              className="button button--secondary button--sm"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              💻 GitHub
            </Link>
          )}
          {liveUrl && (
            <Link
              className="button button--secondary button--sm"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              🚀 Live Demo
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
