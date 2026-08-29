import React from 'react';
import { Play } from 'lucide-react';
import { Project } from '../../types/project';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(project)}
      style={{
        position: 'relative',
        borderRadius: '4px',
        overflow: 'hidden',
        background: '#121216',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        flexDirection: 'column',
        height: '380px',
      }}
      className="project-card"
    >
      {/* Background Image Container */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${project.thumbnail})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.5s ease',
        }}
        className="card-image"
      />

      {/* Dark Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(9, 9, 11, 0.95) 0%, rgba(9, 9, 11, 0.35) 60%, rgba(9, 9, 11, 0.2) 100%)',
          zIndex: 1,
        }}
      />

      {/* Top badges */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <span
          style={{
            fontSize: '0.65rem',
            fontWeight: 800,
            letterSpacing: '0.15em',
            background: 'rgba(9, 9, 11, 0.75)',
            backdropFilter: 'blur(6px)',
            color: '#ffffff',
            padding: '0.25rem 0.6rem',
            borderRadius: '2px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            textTransform: 'uppercase',
          }}
        >
          {project.category}
        </span>

        {project.rekorMuri && (
          <span className="badge-gold">
            REKOR MURI 2026
          </span>
        )}
      </div>

      {/* Play Icon (Center hover overlay) */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 2,
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'rgba(9, 9, 11, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
        }}
        className="play-button"
      >
        <Play size={18} fill="#fff" color="#fff" style={{ marginLeft: '2px' }} />
      </div>

      {/* Bottom Content Area */}
      <div
        style={{
          marginTop: 'auto',
          position: 'relative',
          zIndex: 2,
          padding: '1.5rem',
        }}
      >
        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            color: '#ffffff',
            marginBottom: '0.4rem',
            lineHeight: 1.2,
            textTransform: 'uppercase',
            letterSpacing: '-0.01em',
          }}
        >
          {project.title}
        </h3>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              {tag} {idx < project.tags.length - 1 ? '/' : ''}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .project-card:hover {
          border-color: rgba(255, 255, 255, 0.35);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.8);
        }
        .project-card:hover .card-image {
          transform: scale(1.06);
        }
        .project-card:hover .play-button {
          background: var(--accent-gold);
          border-color: var(--accent-gold);
          transform: translate(-50%, -50%) scale(1.15);
        }
        .project-card:hover .play-button svg {
          fill: #000;
          color: #000;
        }
      `}</style>
    </div>
  );
};
