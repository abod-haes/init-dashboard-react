import type { AppRole } from '@/app/auth/access-control.types'
import { PERMISSIONS, type AppPermission } from '@/constants/permissions'

export const APP_ROUTES = {
  login: {
    key: 'login',
    path: '/login',
    protected: false,
    breadcrumbKeys: [],
  },
  root: {
    key: 'root',
    path: '/',
    protected: true,
    breadcrumbKeys: [PERMISSIONS.employees.view],
  },
  profile: {
    key: 'profile',
    path: '/profile',
    protected: true,
    breadcrumbKeys: [],
  },
  projects: {
    key: 'projects',
    path: '/projects',
    protected: true,
    breadcrumbKeys: [],
  },
  addProjects: {
    key: 'addProjects',
    path: '/projects/add',
    protected: true,
    breadcrumbKeys: [],
  },
  editProjects: {
    key: 'editProjects',
    path: '/projects/edit/:id',
    protected: true,
    breadcrumbKeys: [],
  },
  viewProjects: {
    key: 'viewProjects',
    path: '/projects/view/:id',
    protected: true,
    breadcrumbKeys: [],
  },
  notFound: {
    key: 'notFound',
    path: '/not-found',
    protected: true,
    breadcrumbKeys: [],
  },
} as const

export type AppRouteKey = keyof typeof APP_ROUTES
export type AppRoutes = (typeof APP_ROUTES)[AppRouteKey]['path']
export type AppRouteConfig = {
  key: AppRouteKey
  path: AppRoutes
  protected: boolean
  roles?: readonly AppRole[]
  permissions?: readonly AppPermission[]
  requireAllPermissions?: boolean
  breadcrumbKeys: readonly string[]
}
