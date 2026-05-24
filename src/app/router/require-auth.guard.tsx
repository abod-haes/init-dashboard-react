import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import type { AppRole } from '@/app/auth/access-control.types'
import type { AppPermission } from '@/constants/permissions'
import { ENABLE_ACCESS_CONTROL } from '@/app/auth/access-control.config'
import { useAuth } from '@/app/providers/auth.provider'
import { APP_ROUTES } from '@/app/router/route-object.type'

type RequireAuthProps = {
  children?: ReactNode
  requiredRoles?: readonly AppRole[]
  requiredPermissions?: readonly AppPermission[]
  requireAllPermissions?: boolean
}

export function RequireAuth({
  children,
  requiredRoles,
  requiredPermissions,
  requireAllPermissions = false,
}: RequireAuthProps) {
  const { hasAnyPermission, hasAnyRole, isAuthenticated, permissions, roles } = useAuth()
  const location = useLocation()
  const fromPath = `${location.pathname}${location.search}${location.hash}`

  if (!ENABLE_ACCESS_CONTROL) {
    return <>{children}</>
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        replace
        to={APP_ROUTES.login.path}
        state={{ from: fromPath }}
      />
    )
  }

  if (!hasAnyRole(requiredRoles)) {
    return (
      <Navigate
        replace
        to={APP_ROUTES.notFound.path}
        state={{ from: location.pathname, requiredRoles, roles }}
      />
    )
  }

  if (!hasAnyPermission(requiredPermissions, requireAllPermissions)) {
    return (
      <Navigate
        replace
        to={APP_ROUTES.notFound.path}
        state={{
          from: location.pathname,
          requiredPermissions,
          requireAllPermissions,
          permissions,
        }}
      />
    )
  }

  return <>{children}</>
}
