import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'

import { APP_ROUTES } from '@/app/router/route-object.type'
import { AppBreadcrumbs } from '@/app/layout/app-breadcrumbs.component'
import { useProjectsById } from '@/modules/projects/hooks/use-projects-crud.hook'
import { Button, Card, CardContent, PageHeader } from '@/shared/ui'

export default function ProjectsViewPage() {
  const { t } = useTranslation('projects')
  const { id } = useParams()
  const detailQuery = useProjectsById(id ?? '', Boolean(id))

  return (
    <section className="space-y-6">
      <PageHeader breadcrumbs={<AppBreadcrumbs />} title={t('view.title')} />

      <Card className="rounded-2xl border border-border bg-card shadow-sm">
        <CardContent className="space-y-4">
          <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs">
            {JSON.stringify(detailQuery.data ?? {}, null, 2)}
          </pre>

          <Button asChild variant="outline">
            <Link to={APP_ROUTES.projects.path}>{t('translation:common.actions.back')} {t('page.title')}</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}
