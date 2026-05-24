import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { projectsListQueryOptions, projectsDetailQueryOptions, projectsQueryKeys } from '@/modules/projects/queries/projects.query'
import { createProjects, updateProjects, removeProjects } from '@/modules/projects/services/projects.services'
import type { ProjectsCreatePayload, ProjectsUpdatePayload } from '@/modules/projects/types/projects.type'

export function useProjectsList() {
  return useQuery(projectsListQueryOptions())
}

export function useProjectsById(identifier: string, enabled = true) {
  return useQuery({
    ...projectsDetailQueryOptions(identifier),
    enabled: Boolean(identifier) && enabled,
  })
}

export function useProjectsCrudMutations() {
  const queryClient = useQueryClient()

  const invalidate = () =>
    queryClient.invalidateQueries({
      queryKey: projectsQueryKeys.all,
    })

  const createMutation = useMutation({
    mutationFn: (payload: ProjectsCreatePayload) => createProjects(payload),
    onSuccess: invalidate,
  })

  const updateMutation = useMutation({
    mutationFn: (payload: { identifier: string | number; data: ProjectsUpdatePayload }) =>
      updateProjects(payload.identifier, payload.data),
    onSuccess: invalidate,
  })

  const removeMutation = useMutation({
    mutationFn: (id: string | number) => removeProjects(id),
    onSuccess: invalidate,
  })

  return {
    createMutation,
    updateMutation,
    removeMutation,
  }
}
