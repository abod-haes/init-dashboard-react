import { createElement } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

import type { AppRole } from '@/app/auth/access-control.types'
import type { AppPermission } from '@/constants/permissions'
import { AppShellLayout } from '@/app/layout/app-shell.layout'
import { RequireAuth } from '@/app/router/require-auth.guard'
import { APP_ROUTES, type AppRouteKey } from '@/app/router/route-object.type'
import LoginPage from '@/modules/auth/pages/login.page'
import { NotFoundPage } from '@/modules/not-found/pages/not-found.page'
import ProfilePage from '@/modules/profile/pages/profile.page'
import ProjectsPage from '@/modules/projects/pages/projects.page'
import ProjectsFormPage from '@/modules/projects/pages/form/projects.form.page'
import ProjectsViewPage from '@/modules/projects/pages/view/projects.view.page'

function withRouteAccess(
  routeKey: AppRouteKey,
  element: ReturnType<typeof createElement>
) {
  const route = APP_ROUTES[routeKey]
  const requiredRoles: readonly AppRole[] | undefined =
    'roles' in route && Array.isArray(route.roles)
      ? (route.roles as readonly AppRole[])
      : undefined
  const requiredPermissions: readonly AppPermission[] | undefined =
    'permissions' in route && Array.isArray(route.permissions)
      ? (route.permissions as readonly AppPermission[])
      : undefined
  const requireAllPermissions =
    'requireAllPermissions' in route ? Boolean(route.requireAllPermissions) : false

  if (!route.protected) {
    return element
  }

  return createElement(
    RequireAuth,
    { requiredRoles, requiredPermissions, requireAllPermissions },
    element
  )
}

export const appRouter = createBrowserRouter([
  {
    path: APP_ROUTES.login.path,
    element: createElement(LoginPage),
  },
  {
    path: APP_ROUTES.root.path,
    element: withRouteAccess('root', createElement(AppShellLayout)),
    children: [
      {
        index: true,
        element: createElement(Navigate, {
          to: APP_ROUTES.profile.path,
          replace: true,
        }),
      },
      {
        path: APP_ROUTES.profile.path,
        element: withRouteAccess('profile', createElement(ProfilePage)),
      },
      {
        path: APP_ROUTES.projects.path,
        element: withRouteAccess('projects', createElement(ProjectsPage)),
      },
      {
        path: APP_ROUTES.addProjects.path,
        element: withRouteAccess('addProjects', createElement(ProjectsFormPage)),
      },
      {
        path: APP_ROUTES.editProjects.path,
        element: withRouteAccess('editProjects', createElement(ProjectsFormPage)),
      },
      {
        path: APP_ROUTES.viewProjects.path,
        element: withRouteAccess('viewProjects', createElement(ProjectsViewPage)),
      },
    ],
  },
  {
    path: APP_ROUTES.notFound.path,
    element: createElement(NotFoundPage),
  },
  {
    path: '*',
    element: createElement(Navigate, {
      to: APP_ROUTES.notFound.path,
      replace: true,
    }),
  },
])
