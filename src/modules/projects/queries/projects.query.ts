import { queryOptions } from '@tanstack/react-query'

import { createCrudQueryKeys } from '@/shared/constants/crud-query-keys'
import { listProjects, getProjects } from '@/modules/projects/services/projects.services'

export const projectsQueryKeys = createCrudQueryKeys('projects')

export function projectsListQueryOptions() {
  return queryOptions({
    queryKey: projectsQueryKeys.list(),
    queryFn: listProjects,
  })
}

export function projectsDetailQueryOptions(identifier: string) {
  return queryOptions({
    queryKey: projectsQueryKeys.detail(identifier),
    queryFn: () => getProjects(identifier),
  })
}
