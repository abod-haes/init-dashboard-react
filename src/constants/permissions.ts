function buildCrudPermissions<const TSection extends string>(section: TSection) {
  const view = `${section}.global.view` as const

  return {
    // List screens depend on view permission from backend.
    list: view,
    view,
    create: `${section}.global.create` as const,
    update: `${section}.global.update` as const,
    delete: `${section}.global.delete` as const,
  }
}

const EMPLOYEES_PERMISSIONS = buildCrudPermissions('users')


export const PERMISSIONS = {
  employees: EMPLOYEES_PERMISSIONS,

} as const

type LeafPermissionValue<T> = T extends string
  ? T
  : T extends Record<string, unknown>
    ? { [K in keyof T]: LeafPermissionValue<T[K]> }[keyof T]
    : never

export type KnownAppPermission = LeafPermissionValue<typeof PERMISSIONS>
export type AppPermission = KnownAppPermission | (string & {})

function collectStringValues(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value]
  }

  if (!value || typeof value !== 'object') {
    return []
  }

  return Object.values(value as Record<string, unknown>).flatMap((entry) =>
    collectStringValues(entry)
  )
}

export const KNOWN_PERMISSIONS = collectStringValues(PERMISSIONS) as readonly KnownAppPermission[]
