import { httpClient } from '@/core/api/http.services'
import { API_ENDPOINTS } from '@/shared/constants/api-endpoints'
import type { ProjectsEntity, ProjectsCreatePayload, ProjectsUpdatePayload } from '@/modules/projects/types/projects.type'

function unwrapList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) {
    return payload as T[]
  }

  if (payload && typeof payload === 'object' && 'data' in payload) {
    const nested = (payload as { data: unknown }).data
    if (Array.isArray(nested)) {
      return nested as T[]
    }
  }

  return []
}

function unwrapItem<T>(payload: unknown): T {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as { data: T }).data
  }

  return payload as T
}

export async function listProjects(): Promise<ProjectsEntity[]> {
  const response = await httpClient.get<unknown>(API_ENDPOINTS.projects.list)
  return unwrapList<ProjectsEntity>(response.data)
}

export async function getProjects(identifier: string | number): Promise<ProjectsEntity> {
  const response = await httpClient.get<unknown>(API_ENDPOINTS.projects.detail.replace(':id', String(identifier)))
  return unwrapItem<ProjectsEntity>(response.data)
}

export async function createProjects(payload: ProjectsCreatePayload): Promise<ProjectsEntity> {
  const response = await httpClient.post<unknown>(API_ENDPOINTS.projects.create, payload)
  return unwrapItem<ProjectsEntity>(response.data)
}

export async function updateProjects(identifier: string | number, payload: ProjectsUpdatePayload): Promise<ProjectsEntity> {
  const response = await httpClient.patch<unknown>(API_ENDPOINTS.projects.update.replace(':id', String(identifier)), payload)
  return unwrapItem<ProjectsEntity>(response.data)
}

export async function removeProjects(identifier: string | number): Promise<void> {
  await httpClient.delete(API_ENDPOINTS.projects.remove.replace(':id', String(identifier)))
}
