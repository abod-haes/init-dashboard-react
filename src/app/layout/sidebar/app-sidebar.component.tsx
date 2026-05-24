import type { ComponentPropsWithoutRef } from 'react'
import { useCallback, useMemo } from 'react'
import { useLocation } from 'react-router-dom'

import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { ENABLE_ACCESS_CONTROL } from '@/app/auth/access-control.config'
import { SidebarBrand } from '@/app/layout/sidebar/sidebar-brand.component'
import {
  primarySidebarItems,
  secondarySidebarItems,
} from '@/app/layout/sidebar/sidebar.data'
import { useAuth } from '@/app/providers/auth.provider'
import { SidebarNavItem } from '@/app/layout/sidebar/sidebar-nav-item.component'
import {
  isSidebarGroupItem,
  type SidebarItem,
  type SidebarLinkItem,
} from '@/app/layout/sidebar/sidebar.types'
import { SidebarUserCard } from '@/app/layout/sidebar/sidebar-user-card.component'

type AppSidebarProps = ComponentPropsWithoutRef<'aside'> & {
  onNavigate?: () => void
}

export function AppSidebar({ onNavigate, className, ...props }: AppSidebarProps) {
  const location = useLocation()
  const { hasAnyPermission, hasAnyRole } = useAuth()

  const isAllowedLinkItem = useCallback(
    (item: SidebarLinkItem) =>
      hasAnyRole(item.roles) &&
      hasAnyPermission(item.permissions, item.requireAllPermissions),
    [hasAnyPermission, hasAnyRole]
  )

  const filterAllowedItems = useCallback(
    (items: SidebarItem[]): SidebarItem[] =>
      items
        .map((item) => {
          if (!isSidebarGroupItem(item)) {
            return isAllowedLinkItem(item) ? item : null
          }

          const isGroupAllowed =
            hasAnyRole(item.roles) &&
            hasAnyPermission(item.permissions, item.requireAllPermissions)
          if (!isGroupAllowed) {
            return null
          }

          const allowedChildren = item.children.filter(isAllowedLinkItem)
          if (!allowedChildren.length) {
            return null
          }

          return {
            ...item,
            children: allowedChildren,
          }
        })
        .filter((item): item is SidebarItem => Boolean(item)),
    [hasAnyPermission, hasAnyRole, isAllowedLinkItem]
  )

  const allowedPrimaryItems = useMemo(
    () => {
      if (!ENABLE_ACCESS_CONTROL) {
        return primarySidebarItems
      }

      return filterAllowedItems(primarySidebarItems)
    },
    [filterAllowedItems]
  )
  const allowedSecondaryItems = useMemo(
    () => {
      if (!ENABLE_ACCESS_CONTROL) {
        return secondarySidebarItems
      }

      return filterAllowedItems(secondarySidebarItems)
    },
    [filterAllowedItems]
  )

  return (
    <aside
      {...props}
      className={cn(
        'flex h-full w-72 flex-col border-e border-border/80 bg-card p-4',
        className
      )}
    >
      <SidebarBrand />

      <div className="overflow-auto">
        <nav className="space-y-1.5 pt-3">
          {allowedPrimaryItems.map((item) => (
            <SidebarNavItem
              key={isSidebarGroupItem(item) ? `${item.id}:${location.pathname}` : item.id}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </nav>
  
        <Separator className="my-4 bg-border" />
  
        <nav className="space-y-1.5">
          {allowedSecondaryItems.map((item) => (
            <SidebarNavItem
              key={isSidebarGroupItem(item) ? `${item.id}:${location.pathname}` : item.id}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </nav>
      </div>

      <div className="mt-auto pt-4">
        <SidebarUserCard />
      </div>
    </aside>
  )
}
