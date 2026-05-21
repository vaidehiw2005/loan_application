import { decryptPayload, encryptPayload } from './crypto'

const STORAGE_KEY = 'loan-application-auto-save'
const TTL_MS = 1000 * 60 * 60 * 72

export interface PersistedPayload<T> {
  savedAt: number
  ttl: number
  payload: T
}

export const saveApplicationState = async <T>(data: T): Promise<void> => {
  const record: PersistedPayload<T> = {
    savedAt: Date.now(),
    ttl: TTL_MS,
    payload: data,
  }
  const encrypted = await encryptPayload(record)
  window.localStorage.setItem(STORAGE_KEY, encrypted)
}

export const loadApplicationState = async <T>(): Promise<PersistedPayload<T> | null> => {
  const encrypted = window.localStorage.getItem(STORAGE_KEY)
  if (!encrypted) return null

  try {
    const record = await decryptPayload<PersistedPayload<T>>(encrypted)
    if (Date.now() - record.savedAt > record.ttl) {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return record
  } catch {
    window.localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export const clearSavedApplicationState = (): void => {
  window.localStorage.removeItem(STORAGE_KEY)
}
