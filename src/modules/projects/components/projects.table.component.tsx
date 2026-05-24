import { Eye, Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { ProjectsEntity } from '@/modules/projects/types/projects.type'
import { toDateLabel } from '@/shared/lib/data-value.helpers'
import { formatUiDisplayValue } from '@/shared/lib/display-format.helpers'
import { Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui'

const columns = [
  { key: 'section_id', labelKey: 'table.columns.sectionId', isDate: false },
  { key: 'status', labelKey: 'table.columns.status', isDate: false },
  { key: 'lat', labelKey: 'table.columns.lat', isDate: false },
  { key: 'lng', labelKey: 'table.columns.lng', isDate: false },
  { key: 'is_featured', labelKey: 'table.columns.isFeatured', isDate: false },
  { key: 'sort_order', labelKey: 'table.columns.sortOrder', isDate: false },
  { key: 'is_active', labelKey: 'table.columns.isActive', isDate: false },
  { key: 'translations', labelKey: 'table.columns.translations', isDate: false },
  { key: 'media', labelKey: 'table.columns.media', isDate: false },
  { key: 'map_areas', labelKey: 'table.columns.mapAreas', isDate: false },
  { key: 'created_at', labelKey: 'table.columns.createdAt', isDate: true },
  { key: 'updated_at', labelKey: 'table.columns.updatedAt', isDate: true },
]

type ProjectsTableProps = {
  rows: ProjectsEntity[]
  canView?: boolean
  canEdit?: boolean
  canDelete?: boolean
  onView?: (row: ProjectsEntity) => void
  onEdit?: (row: ProjectsEntity) => void
  onDelete?: (row: ProjectsEntity) => void
}

function renderCellValue(row: ProjectsEntity, column: (typeof columns)[number], locale: string): string {
  const rawValue = (row as Record<string, unknown>)[column.key]

  if (column.isDate) {
    return toDateLabel(rawValue, { locale, includeTime: true })
  }

  if (Array.isArray(rawValue) || (rawValue && typeof rawValue === 'object')) {
    return formatUiDisplayValue(JSON.stringify(rawValue))
  }

  return formatUiDisplayValue(rawValue)
}

export function ProjectsTable({
  rows,
  canView = true,
  canEdit = true,
  canDelete = true,
  onView,
  onEdit,
  onDelete,
}: ProjectsTableProps) {
  const { t, i18n } = useTranslation('projects')
  const hasActions = canView || canEdit || canDelete

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.key}>{t(column.labelKey)}</TableHead>
          ))}
          {hasActions ? <TableHead className="w-40 text-right">{t('translation:common.table.actions')}</TableHead> : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={String(row.id)}>
            {columns.map((column) => (
              <TableCell key={column.key}>{renderCellValue(row, column, i18n.language)}</TableCell>
            ))}
            {hasActions ? (
              <TableCell className="text-right">
                <div className="inline-flex items-center gap-1">
                  {canView ? (
                    <Button type="button" variant="ghost" size="icon-sm" onClick={() => onView?.(row)}>
                      <Eye className="size-4" />
                    </Button>
                  ) : null}
                  {canEdit ? (
                    <Button type="button" variant="ghost" size="icon-sm" onClick={() => onEdit?.(row)}>
                      <Pencil className="size-4" />
                    </Button>
                  ) : null}
                  {canDelete ? (
                    <Button type="button" variant="ghost" size="icon-sm" onClick={() => onDelete?.(row)}>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  ) : null}
                </div>
              </TableCell>
            ) : null}
          </TableRow>
        ))}
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={columns.length + (hasActions ? 1 : 0)} className="text-center text-sm text-muted-foreground">
              {t('translation:common.table.empty')}
            </TableCell>
          </TableRow>
        ) : null}
      </TableBody>
    </Table>
  )
}
