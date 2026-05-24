export const CRUD_RELATION_ENDPOINTS = {
} as const

export type CrudRelationResource = keyof typeof CRUD_RELATION_ENDPOINTS

export function getCrudRelationEndpoint(resource: string, fieldPath: string): string {
  const resourceMap = (CRUD_RELATION_ENDPOINTS as Record<string, Record<string, string> | undefined>)[resource]
  if (!resourceMap) {
    return ''
  }

  const endpoint = resourceMap[fieldPath]
  return typeof endpoint === 'string' ? endpoint : ''
}
