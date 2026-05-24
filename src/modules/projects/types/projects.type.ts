import { z } from 'zod'

export const ProjectsCreateSchema = z.object({
  section_id: z.coerce.number(),
  status: z.string().min(1, 'Required'),
  lat: z.coerce.number(),
  lng: z.coerce.number(),
  is_featured: z.boolean(),
  sort_order: z.coerce.number(),
  is_active: z.boolean(),
  translations: z.array(z.object({
  lang: z.string().min(1, 'Required'),
  title: z.string().min(1, 'Required'),
  short_description: z.string().min(1, 'Required'),
  location_name: z.string().min(1, 'Required'),
})),
})

export const ProjectsUpdateSchema = ProjectsCreateSchema.partial()

export type ProjectsCreatePayload = z.infer<typeof ProjectsCreateSchema>
export type ProjectsUpdatePayload = z.infer<typeof ProjectsUpdateSchema>

export type ProjectsEntity = {
  id: number
  section_id: number
  status: string
  lat: string
  lng: string
  is_featured: boolean
  sort_order: number
  is_active: boolean
  translations: {
    lang: string
    title: string
    short_description: string
    location_name: string
  }[]
  media: {
    id: number
    collection: string
    name: string
    file_name: string
    mime_type: string
    size: number
    url: string
    thumb_url: string
    custom_properties: {
      seeded: boolean
    }
    order_column: number
  }[]
  map_areas: {
    id: number
    project_id: number
    svg_element_id: string
    meta: {
      region: string
    }
    sort_order: number
    translations: {
      lang: string
      label: string
    }[]
    created_at: string
    updated_at: string
  }[]
  created_at: string
  updated_at: string
}
