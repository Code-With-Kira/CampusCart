interface StoredRecord {
  version: number
  value: unknown
}

const STORAGE_VERSION = 1

export function readStoredValue(key: string): unknown {
  if (!import.meta.client) return null

  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StoredRecord>
    if (parsed.version !== STORAGE_VERSION) return null
    return parsed.value
  } catch {
    window.localStorage.removeItem(key)
    return null
  }
}

export function writeStoredValue(key: string, value: unknown): void {
  if (!import.meta.client) return

  try {
    const record: StoredRecord = { version: STORAGE_VERSION, value }
    window.localStorage.setItem(key, JSON.stringify(record))
  } catch {
    // Persistence is optional in the frontend demonstration.
  }
}

export function removeStoredValue(key: string): void {
  if (!import.meta.client) return
  window.localStorage.removeItem(key)
}
