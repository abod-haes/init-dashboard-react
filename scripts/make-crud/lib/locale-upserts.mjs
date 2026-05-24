import fs from 'node:fs'
import path from 'node:path'

export const upsertSidebarLocaleKey = (localeFile, key, value) => {
  if (!fs.existsSync(localeFile)) {
    fs.mkdirSync(path.dirname(localeFile), { recursive: true })
    fs.writeFileSync(localeFile, `${JSON.stringify({ items: {} }, null, 2)}\n`)
  }

  let parsed
  try {
    parsed = JSON.parse(fs.readFileSync(localeFile, 'utf8'))
  } catch {
    return
  }

  if (!parsed || typeof parsed !== 'object') {
    return
  }

  if (!parsed.items || typeof parsed.items !== 'object' || Array.isArray(parsed.items)) {
    parsed.items = {}
  }

  if (parsed.items[key]) {
    return
  }

  parsed.items[key] = value
  fs.writeFileSync(localeFile, `${JSON.stringify(parsed, null, 2)}\n`)
}

const parseJsonFile = (filePath, fallback) => {
  if (!fs.existsSync(filePath)) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true })
    fs.writeFileSync(filePath, `${JSON.stringify(fallback, null, 2)}\n`)
    return fallback
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    return parsed && typeof parsed === 'object' ? parsed : fallback
  } catch {
    return fallback
  }
}

const setNestedKey = (target, dottedKey, value) => {
  const segments = String(dottedKey ?? '')
    .split('.')
    .map((segment) => segment.trim())
    .filter(Boolean)

  if (!segments.length) {
    return
  }

  let cursor = target
  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index]
    const isLeaf = index === segments.length - 1

    if (isLeaf) {
      if (!(segment in cursor)) {
        cursor[segment] = value
      }
      return
    }

    const nextValue = cursor[segment]
    if (!nextValue || typeof nextValue !== 'object' || Array.isArray(nextValue)) {
      cursor[segment] = {}
    }

    cursor = cursor[segment]
  }
}

export const upsertTranslationKeysFile = ({ localeFile, keys }) => {
  const parsed = parseJsonFile(localeFile, {})

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return
  }

  for (const key of keys) {
    if (!key || typeof key !== 'string') {
      continue
    }

    setNestedKey(parsed, key, '')
  }

  fs.writeFileSync(localeFile, `${JSON.stringify(parsed, null, 2)}\n`)
}
