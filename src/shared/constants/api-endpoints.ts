export const API_ENDPOINTS = {
  projects: {
    list: '/api/v1/admin/projects',
    detail: '/api/v1/admin/projects/:id',
    create: '/api/v1/admin/projects',
    update: '/api/v1/admin/projects/:id',
    remove: '/api/v1/admin/projects/:id',
  },
} as const
