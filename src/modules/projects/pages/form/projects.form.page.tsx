import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'

import { APP_ROUTES } from '@/app/router/route-object.type'
import { AppBreadcrumbs } from '@/app/layout/app-breadcrumbs.component'
import { useProjectsCrudMutations, useProjectsById } from '@/modules/projects/hooks/use-projects-crud.hook'
import type { ProjectsCreatePayload } from '@/modules/projects/types/projects.type'
import {
  ProjectsCreateSchema,
  hasProjectsValidationErrors,
  validateProjectsPayload,
  type ProjectsFormErrors,
} from '@/modules/projects/validations/projects.validation'
import { Button, PageHeader, FormField, Input, FormToggleRow } from '@/shared/ui'

const initialState: ProjectsCreatePayload = {
  section_id: 0,
  status: '',
  lat: 0,
  lng: 0,
  is_featured: false,
  sort_order: 0,
  is_active: false,
  translations: [],
}

function getValueAtPath(target: unknown, path: string): unknown {
  const segments = path.split('.').filter(Boolean)

  let cursor: unknown = target
  for (const segment of segments) {
    if (!cursor || typeof cursor !== 'object') {
      return undefined
    }

    cursor = (cursor as Record<string, unknown>)[segment]
  }

  return cursor
}

function setValueAtPath<T extends Record<string, unknown>>(target: T, path: string, value: unknown): T {
  const segments = path.split('.').filter(Boolean)

  if (!segments.length) {
    return target
  }

  const clone = { ...target }
  let cursor: Record<string, unknown> = clone

  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index]
    const isLeaf = index === segments.length - 1

    if (isLeaf) {
      cursor[segment] = value
      break
    }

    const nextValue = cursor[segment]
    const nextObject =
      nextValue && typeof nextValue === 'object' && !Array.isArray(nextValue)
        ? { ...(nextValue as Record<string, unknown>) }
        : {}

    cursor[segment] = nextObject
    cursor = nextObject
  }

  return clone as T
}

function toCreatePayload(value: unknown): ProjectsCreatePayload {
  const merged =
    value && typeof value === 'object'
      ? { ...initialState, ...(value as Record<string, unknown>) }
      : initialState

  const parsed = ProjectsCreateSchema.safeParse(merged)
  return parsed.success ? parsed.data : initialState
}

export default function ProjectsFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation('projects')

  const isEdit = useMemo(() => Boolean(id), [id])
  const detailQuery = useProjectsById(id ?? '', isEdit)
  const { createMutation, updateMutation, } = useProjectsCrudMutations()

  const [draft, setDraft] = useState<Partial<ProjectsCreatePayload>>({})
  const [errors, setErrors] = useState<ProjectsFormErrors>({})

  const baseForm = useMemo<ProjectsCreatePayload>(
    () => toCreatePayload(detailQuery.data),
    [detailQuery.data]
  )

  const form = useMemo<ProjectsCreatePayload>(
    () => ({ ...baseForm, ...draft }),
    [baseForm, draft]
  )

  const handleSubmit = async () => {
    const nextErrors = validateProjectsPayload(form)
    setErrors(nextErrors)

    if (hasProjectsValidationErrors(nextErrors)) {
      return
    }

    if (isEdit && id) {
      await updateMutation.mutateAsync({ identifier: id, data: form })
    } else {
      await createMutation.mutateAsync(form)
    }

    navigate(APP_ROUTES.projects.path)
  }

  return (
    <section className="space-y-6">
      <PageHeader
        breadcrumbs={<AppBreadcrumbs />}
        title={(isEdit ? t('translation:common.actions.edit') : t('translation:common.actions.add')) + ' ' + t('page.title')}
        description={isEdit ? t('translation:common.form.updateDescription') : t('translation:common.form.createDescription')}
      />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField htmlFor="projects-section_id" label={`${t('form.fields.sectionId')} *`} error={errors['section_id']}>
          <Input
            id="projects-section_id"
            type="number"
            value={String((getValueAtPath(form, 'section_id') as number | undefined) ?? '')}
            onChange={(event) =>
              setDraft((previous) =>
                setValueAtPath(previous as Record<string, unknown>, 'section_id', event.target.value === '' ? 0 : Number(event.target.value)) as Partial<ProjectsCreatePayload>
              )
            }
          />
        </FormField>

        <FormField htmlFor="projects-status" label={`${t('form.fields.status')} *`} error={errors['status']}>
          <Input
            id="projects-status"
            type="text"
            value={String((getValueAtPath(form, 'status') as string | undefined) ?? '')}
            onChange={(event) =>
              setDraft((previous) =>
                setValueAtPath(previous as Record<string, unknown>, 'status', event.target.value) as Partial<ProjectsCreatePayload>
              )
            }
          />
        </FormField>

        <FormField htmlFor="projects-lat" label={`${t('form.fields.lat')} *`} error={errors['lat']}>
          <Input
            id="projects-lat"
            type="number"
            value={String((getValueAtPath(form, 'lat') as number | undefined) ?? '')}
            onChange={(event) =>
              setDraft((previous) =>
                setValueAtPath(previous as Record<string, unknown>, 'lat', event.target.value === '' ? 0 : Number(event.target.value)) as Partial<ProjectsCreatePayload>
              )
            }
          />
        </FormField>

        <FormField htmlFor="projects-lng" label={`${t('form.fields.lng')} *`} error={errors['lng']}>
          <Input
            id="projects-lng"
            type="number"
            value={String((getValueAtPath(form, 'lng') as number | undefined) ?? '')}
            onChange={(event) =>
              setDraft((previous) =>
                setValueAtPath(previous as Record<string, unknown>, 'lng', event.target.value === '' ? 0 : Number(event.target.value)) as Partial<ProjectsCreatePayload>
              )
            }
          />
        </FormField>

        <FormToggleRow
          label={`${t('form.fields.isFeatured')} *`}
          checked={Boolean(getValueAtPath(form, 'is_featured'))}
          onCheckedChange={(checked) =>
            setDraft((previous) =>
              setValueAtPath(previous as Record<string, unknown>, 'is_featured', checked) as Partial<ProjectsCreatePayload>
            )
          }
        />

        <FormField htmlFor="projects-sort_order" label={`${t('form.fields.sortOrder')} *`} error={errors['sort_order']}>
          <Input
            id="projects-sort_order"
            type="number"
            value={String((getValueAtPath(form, 'sort_order') as number | undefined) ?? '')}
            onChange={(event) =>
              setDraft((previous) =>
                setValueAtPath(previous as Record<string, unknown>, 'sort_order', event.target.value === '' ? 0 : Number(event.target.value)) as Partial<ProjectsCreatePayload>
              )
            }
          />
        </FormField>

        <FormToggleRow
          label={`${t('form.fields.isActive')} *`}
          checked={Boolean(getValueAtPath(form, 'is_active'))}
          onCheckedChange={(checked) =>
            setDraft((previous) =>
              setValueAtPath(previous as Record<string, unknown>, 'is_active', checked) as Partial<ProjectsCreatePayload>
            )
          }
        />
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(APP_ROUTES.projects.path)}>
            {t('translation:common.actions.cancel')}
          </Button>
          <Button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={isEdit ? false : false}
          >
            {isEdit ? t('translation:common.actions.update') : t('translation:common.actions.create')}
          </Button>
        </div>
      </div>
    </section>
  )
}
