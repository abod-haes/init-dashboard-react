import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { APP_ROUTES } from '@/app/router/route-object.type'
import { AppBreadcrumbs } from '@/app/layout/app-breadcrumbs.component'
import { ProjectsTable } from '@/modules/projects/components/projects.table.component'
import { useProjectsList, useProjectsCrudMutations } from '@/modules/projects/hooks/use-projects-crud.hook'
import type { ProjectsEntity } from '@/modules/projects/types/projects.type'
import { Button, PageHeader } from '@/shared/ui'

export default function ProjectsPage() {
  const { t } = useTranslation('projects')
  const navigate = useNavigate()
  const listQuery = useProjectsList()
  const { removeMutation } = useProjectsCrudMutations()

  return (
    <section className="space-y-6">
      <PageHeader
        breadcrumbs={<AppBreadcrumbs />}
        title={t('page.title')}
        description={t('page.description')}
        actions={<Button
            type="button"
            icon={<Plus className="size-4" />}
            onClick={() => navigate(APP_ROUTES.addProjects.path)}
          >
            {t('translation:common.actions.add')} {t('page.title')}
          </Button>}
      />

      <ProjectsTable
        rows={(listQuery.data ?? []) as ProjectsEntity[]}
        canView={true}
        canEdit={true}
        canDelete={true}
        onView={(row) => navigate(APP_ROUTES.viewProjects.path.replace(':id', String((row as Record<string, unknown>).id ?? row.id ?? '')))}
        onEdit={(row) => navigate(APP_ROUTES.editProjects.path.replace(':id', String((row as Record<string, unknown>).id ?? row.id ?? '')))}
        onDelete={(row) => removeMutation.mutate(String((row as Record<string, unknown>).id ?? row.id ?? ''))}
      />
    </section>
  )
}
