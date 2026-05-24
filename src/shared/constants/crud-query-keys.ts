export function createCrudQueryKeys(resource: string) {
  const all = [resource] as const

  return {
    all,
    list: () => [...all, 'list'] as const,
    detail: (identifier: string | number) =>
      [...all, 'detail', String(identifier)] as const,
  }
}
