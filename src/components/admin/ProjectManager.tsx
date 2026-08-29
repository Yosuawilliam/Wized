import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit3, Save, X, Loader2 } from 'lucide-react';
import { projectService } from '../../services/projectService';
import { Project } from '../../types/project';

export const ProjectManager: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newProject, setNewProject] = useState({
    title: '',
    client: '',
    category: 'COMMERCIAL' as Project['category'],
    tags: 'PRODUCTION, POST-PRODUCTION',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: '',
    year: '2026',
    rekorMuri: false,
    order: 1,
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await projectService.getProjects('ALL');
      setProjects(data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await projectService.createProject({
        ...newProject,
        tags: newProject.tags.split(',').map((t) => t.trim()),
      });
      setShowAddForm(false);
      loadProjects();
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await projectService.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>PORTFOLIO MANAGEMENT</h3>
        <button onClick={() => setShowAddForm(!showAddForm)} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
          <Plus size={14} /> ADD NEW PROJECT
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleCreate}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--accent-gold)',
            borderRadius: '4px',
            padding: '1.5rem',
            marginBottom: '1.5rem',
          }}
        >
          <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', marginBottom: '1rem', fontWeight: 700 }}>
            CREATE NEW PORTFOLIO ENTRY (MONGODB)
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <input
              type="text"
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              required
              style={{ background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem' }}
            />
            <input
              type="text"
              placeholder="Client Name"
              value={newProject.client}
              onChange={(e) => setNewProject({ ...newProject, client: e.target.value })}
              required
              style={{ background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem' }}
            />
            <select
              value={newProject.category}
              onChange={(e) => setNewProject({ ...newProject, category: e.target.value as any })}
              style={{ background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem' }}
            >
              <option value="COMMERCIAL">COMMERCIAL</option>
              <option value="CONTENT">CONTENT</option>
              <option value="EVENT">EVENT</option>
              <option value="CORPORATE">CORPORATE</option>
              <option value="FILM">FILM</option>
              <option value="DOCUMENTARY">DOCUMENTARY</option>
              <option value="KOL">KOL</option>
            </select>
            <input
              type="text"
              placeholder="Tags (comma separated)"
              value={newProject.tags}
              onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
              style={{ background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem' }}
            />
            <input
              type="text"
              placeholder="Thumbnail Image URL"
              value={newProject.thumbnail}
              onChange={(e) => setNewProject({ ...newProject, thumbnail: e.target.value })}
              style={{ background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem' }}
            />
            <input
              type="text"
              placeholder="Video URL"
              value={newProject.videoUrl}
              onChange={(e) => setNewProject({ ...newProject, videoUrl: e.target.value })}
              style={{ background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem' }}
            />
          </div>
          <textarea
            placeholder="Project Description"
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            rows={3}
            style={{ width: '100%', background: '#09090b', border: '1px solid #333', color: '#fff', padding: '0.6rem', fontSize: '0.85rem', marginBottom: '1rem' }}
          />
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button type="button" onClick={() => setShowAddForm(false)} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>CANCEL</button>
            <button type="submit" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>SAVE TO MONGODB</button>
          </div>
        </form>
      )}

      {loading ? (
        <div style={{ padding: '2rem', color: '#6b7280' }}>Loading MongoDB projects...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {projects.map((p) => (
            <div
              key={p._id}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <img src={p.thumbnail} alt={p.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h5 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {p.title}
                </h5>
                <span style={{ fontSize: '0.65rem', color: 'var(--accent-gold)' }}>{p.category} | {p.client}</span>
              </div>
              <button
                onClick={() => handleDelete(p._id)}
                style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.4rem' }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
