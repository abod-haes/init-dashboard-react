import type { ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export type TableRowActionItem<TRow> = {
  label: string
  icon?: ReactNode
  onClick: (row: TRow) => void
  disabled?: boolean
  variant?: 'default' | 'destructive'
  key?: string
}

type TableRowActionsMenuProps<TRow> = {
  row: TRow
  actions: TableRowActionItem<TRow>[]
  triggerAriaLabel: string
}

export function TableRowActionsMenu<TRow>({
  row,
  actions,
  triggerAriaLabel,
}: TableRowActionsMenuProps<TRow>) {
  const { i18n } = useTranslation()
  const contentAlign = i18n.dir() === 'rtl' ? 'start' : 'end'

  const hasActions = actions.length > 0

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          className="text-muted-foreground hover:text-foreground"
          aria-label={triggerAriaLabel}
          disabled={!hasActions}
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </DropdownMenuTrigger>

      {hasActions ? (
        <DropdownMenuContent align={contentAlign} sideOffset={8} className="w-48 min-w-48 rounded-lg border border-border/90 bg-card p-1">
          {actions.map((action, index) => (
            <DropdownMenuItem
              key={action.key ?? `row-action-${index}`}
              disabled={action.disabled}
              variant={action.variant ?? 'default'}
              className="h-9 gap-2 rounded-lg px-2.5 text-sm"
              onSelect={() => action.onClick(row)}
            >
              {action.icon ? <span className="text-muted-foreground [&_svg]:size-4">{action.icon}</span> : null}
              <span className="flex-1 text-start">{action.label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      ) : null}
    </DropdownMenu>
  )
}
