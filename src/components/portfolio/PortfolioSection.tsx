import React, { useState, useEffect } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { CategoryFilter } from './CategoryFilter';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import { projectService } from '../../services/projectService';
import { Project } from '../../types/project';

interface PortfolioSectionProps {
  onOpenVideo: (url: string, title: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenVideo }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    loadProjects(activeCategory);
  }, [activeCategory]);

  const loadProjects = async (category: string) => {
    try {
      setLoading(true);
      const data = await projectService.getProjects(category);
      setProjects(data);
    } catch (error) {
      console.error('Failed to load portfolio projects:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="work"
      style={{
        padding: '7rem 0',
        background: '#09090b',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div className="container">
        {/* Header row with title & category filter */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3.5rem',
          }}
        >
          <div>
            <span className="section-label">SELECTED WORK</span>
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#ffffff',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              STORIES WE'RE <br />
              PROUD TO TELL.
            </h2>
          </div>

          <CategoryFilter
            activeCategory={activeCategory}
            onSelectCategory={(cat) => setActiveCategory(cat)}
          />
        </div>

        {/* Portfolio Projects Grid */}
        {loading ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6rem 0',
              color: 'var(--accent-gold)',
            }}
          >
            <Loader2 className="animate-spin" size={36} />
          </div>
        ) : projects.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '5rem 0',
              color: 'var(--text-muted)',
              border: '1px dashed rgba(255,255,255,0.1)',
              borderRadius: '4px',
            }}
          >
            <p>No projects found in this category.</p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.75rem',
              marginBottom: '3.5rem',
            }}
          >
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        )}

        {/* View All Work Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => setActiveCategory('ALL')}
            className="btn-secondary"
            style={{ padding: '1rem 2.5rem' }}
          >
            VIEW ALL WORK
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenVideo={onOpenVideo}
      />
    </section>
  );
};
