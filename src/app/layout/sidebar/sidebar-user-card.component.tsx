import { ChevronUp, LogOut, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '@/app/providers/auth.provider'
import { APP_ROUTES } from '@/app/router/route-object.type'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

function getInitials(name: string): string {
  const parts = name
    .split(' ')
    .map((part) => part.trim())
    .filter(Boolean)

  if (!parts.length) {
    return 'U'
  }

  const [first = '', second = ''] = parts
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase()
}

export function SidebarUserCard() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)

  const displayName = user?.name?.trim() || t('sidebar.user.guestName')
  const displayRole = user?.role?.trim() || t('sidebar.user.guestRole')
  const userInitials = getInitials(displayName)

  const handleLogout = () => {
    logout()
    navigate(APP_ROUTES.login.path, { replace: true })
  }

  const handleOpenProfile = () => {
    navigate(APP_ROUTES.profile.path)
  }

  return (
    <div className="border-t border-border bg-card px-3 pt-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="sidebar-user-row flex w-full items-center gap-3 rounded-lg px-2 py-2 text-start transition-colors hover:bg-muted/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/15"
            aria-label={t('sidebar.user.menuAriaLabel')}
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-[0.72rem] font-bold text-foreground">
              {userInitials}
            </div>

            <div className="min-w-0 flex-1 text-start">
              <p className="truncate font-[var(--font-sans)] text-[0.84rem] font-bold text-foreground">
                {displayName}
              </p>
              <p className="truncate pt-0.5 text-[0.72rem] font-medium text-muted-foreground">
                {displayRole}
              </p>
            </div>

            <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" side="top" className="min-w-48">
          <DropdownMenuItem
            onClick={handleOpenProfile}
            className="cursor-pointer"
          >
            <UserRound className="size-4" />
            {t('sidebar.user.profile')}
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onSelect={(event) => {
              event.preventDefault()
              setIsLogoutDialogOpen(true)
            }}
            className="cursor-pointer"
          >
            <LogOut className="size-4" />
            {t('sidebar.user.logout')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        type="destructive"
        open={isLogoutDialogOpen}
        onOpenChange={setIsLogoutDialogOpen}
        title={t('sidebar.user.logoutConfirm.title')}
        description={t('sidebar.user.logoutConfirm.description')}
        confirmLabel={t('sidebar.user.logoutConfirm.confirm')}
        confirmingLabel={t('sidebar.user.logoutConfirm.confirming')}
        cancelLabel={t('sidebar.user.logoutConfirm.cancel')}
        onConfirm={handleLogout}
      />
    </div>
  )
}
