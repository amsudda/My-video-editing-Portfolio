import type { AdminProjectInput, Project, VideoCategory } from './types';
import { projects } from '@/data/projects';

export type { AdminProjectInput, Project, VideoCategory } from './types';

interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function fetchProjects(category: VideoCategory): Promise<Project[]> {
  return projects
    .filter((project) => project.category === category && project.isPublished)
    .sort((a, b) => (a.order - b.order) || a.createdAt.localeCompare(b.createdAt));
}

export async function fetchHealth(): Promise<HealthResponse> {
  return {
    status: 'ok',
    service: 'static',
    timestamp: new Date().toISOString(),
  };
}

export async function loginAdmin(password: string): Promise<string> {
  void password;
  throw new ApiError('Admin API is disabled in the static build.', 501);
}

export async function fetchAdminProjects(token: string): Promise<Project[]> {
  void token;
  throw new ApiError('Admin API is disabled in the static build.', 501);
}

export async function createAdminProject(token: string, payload: AdminProjectInput): Promise<Project> {
  void token;
  void payload;
  throw new ApiError('Admin API is disabled in the static build.', 501);
}

export async function updateAdminProject(token: string, id: string, payload: AdminProjectInput): Promise<Project> {
  void token;
  void id;
  void payload;
  throw new ApiError('Admin API is disabled in the static build.', 501);
}

export async function setAdminProjectPublished(token: string, id: string, isPublished: boolean): Promise<Project> {
  void token;
  void id;
  void isPublished;
  throw new ApiError('Admin API is disabled in the static build.', 501);
}

export async function deleteAdminProject(token: string, id: string): Promise<void> {
  void token;
  void id;
  throw new ApiError('Admin API is disabled in the static build.', 501);
}
