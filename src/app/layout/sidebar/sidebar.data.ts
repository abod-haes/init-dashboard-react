import { Folder } from 'lucide-react'

import type { SidebarItem } from '@/app/layout/sidebar/sidebar.types'
import { APP_ROUTES } from '@/app/router/route-object.type'

export const primarySidebarItems: SidebarItem[] = [
  {
    id: 'projects',
    labelKey: 'sidebar.items.projects',
    to: APP_ROUTES.projects.path,
    icon: Folder,
    end: true,
    activeMatch: {
      include: [APP_ROUTES.projects.path + '/add', APP_ROUTES.projects.path + '/view/:id', APP_ROUTES.projects.path + '/edit/:id'],
    },
  },
]

export const secondarySidebarItems: SidebarItem[] = []
