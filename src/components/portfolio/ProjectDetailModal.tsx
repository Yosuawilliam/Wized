import React from 'react';
import { X, Play, Calendar, Tag, User } from 'lucide-react';
import { Project } from '../../types/project';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenVideo: (url: string, title: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenVideo,
}) => {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '850px',
          background: '#0c0c0e',
          borderRadius: '4px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          overflow: 'hidden',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner with video trigger */}
        <div style={{ position: 'relative', height: '350px', overflow: 'hidden' }}>
          <img
            src={project.thumbnail}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, #0c0c0e 0%, rgba(12,12,14,0.4) 60%, rgba(12,12,14,0.7) 100%)',
            }}
          />

          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              background: 'rgba(9,9,11,0.7)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
            }}
          >
            <X size={18} />
          </button>

          <button
            onClick={() => onOpenVideo(project.videoUrl, project.title)}
            className="btn-primary"
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: '1.5rem',
              zIndex: 5,
            }}
          >
            <Play size={16} fill="#000" />
            WATCH PROJECT VIDEO
          </button>
        </div>

        {/* Content Details */}
        <div style={{ padding: '2rem 2.5rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span className="badge-gold">{project.category}</span>
            {project.rekorMuri && <span className="badge-gold">REKOR MURI 2026</span>}
          </div>

          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: '#fff',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
              lineHeight: 1.15,
            }}
          >
            {project.title}
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.5rem',
              padding: '1.25rem',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '4px',
              border: '1px solid rgba(255,255,255,0.08)',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span style={{ fontSize: '0.7rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <User size={12} /> CLIENT
              </span>
              <p style={{ fontWeight: 700, color: '#fff', marginTop: '0.2rem' }}>{project.client}</p>
            </div>
            <div>
              <span style={{ fontSize: '0.7rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Calendar size={12} /> YEAR
              </span>
              <p style={{ fontWeight: 700, color: '#fff', marginTop: '0.2rem' }}>{project.year}</p>
            </div>
            <div>
              <span style={{ fontSize: '0.7rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Tag size={12} /> SERVICES
              </span>
              <p style={{ fontWeight: 700, color: '#fff', marginTop: '0.2rem' }}>
                {project.tags.join(', ')}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: '#9ca3af', marginBottom: '0.5rem' }}>
              PROJECT OVERVIEW
            </h4>
            <p style={{ color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.7 }}>
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
