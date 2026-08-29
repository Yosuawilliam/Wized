import { fetchApi } from './api';
import { Project } from '../types/project';

export const projectService = {
  getProjects: (category?: string): Promise<Project[]> => {
    const query = category && category !== 'ALL' ? `?category=${encodeURIComponent(category)}` : '';
    return fetchApi<Project[]>(`/projects${query}`);
  },

  getProjectById: (id: string): Promise<Project> => {
    return fetchApi<Project>(`/projects/${id}`);
  },

  createProject: (data: Omit<Project, '_id'>): Promise<Project> => {
    return fetchApi<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateProject: (id: string, data: Partial<Project>): Promise<Project> => {
    return fetchApi<Project>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteProject: (id: string): Promise<{ message: string }> => {
    return fetchApi<{ message: string }>(`/projects/${id}`, {
      method: 'DELETE',
    });
  },
};
