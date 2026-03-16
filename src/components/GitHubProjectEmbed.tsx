import React from 'react';

interface GitHubProjectEmbedProps {
  projectUrl: string;
  height?: string;
  title?: string;
}

export default function GitHubProjectEmbed({
  projectUrl,
  height = '600px',
  title = 'GitHub Project Board',
}: GitHubProjectEmbedProps): JSX.Element {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ 
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: '8px',
        overflow: 'hidden',
      }}>
        <iframe
          src={projectUrl}
          width="100%"
          height={height}
          style={{ border: 'none' }}
          title={title}
          loading="lazy"
        />
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'center' }}>
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button button--primary"
        >
          Open in GitHub →
        </a>
      </div>
    </div>
  );
}
