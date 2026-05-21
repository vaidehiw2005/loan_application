const STORAGE_SECRET = 'loan-app-auto-save-key-v1'
const SALT = new TextEncoder().encode('loan-app-salt-v1')

const getKeyMaterial = async (): Promise<CryptoKey> => {
  return window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(STORAGE_SECRET),
    { name: 'PBKDF2' },
    false,
    ['deriveKey'],
  )
}

const getCryptoKey = async (): Promise<CryptoKey> => {
  const keyMaterial = await getKeyMaterial()
  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: SALT,
      iterations: 200_000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

export const encryptPayload = async (payload: unknown): Promise<string> => {
  const key = await getCryptoKey()
  const iv = window.crypto.getRandomValues(new Uint8Array(12))
  const data = new TextEncoder().encode(JSON.stringify(payload))
  const encrypted = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    data,
  )
  const buffer = new Uint8Array(encrypted)
  const serialized = new Uint8Array(iv.byteLength + buffer.byteLength)
  serialized.set(iv, 0)
  serialized.set(buffer, iv.byteLength)
  return btoa(String.fromCharCode(...serialized))
}

export const decryptPayload = async <T>(payload: string): Promise<T> => {
  const key = await getCryptoKey()
  const raw = Uint8Array.from(atob(payload), (c) => c.charCodeAt(0))
  const iv = raw.slice(0, 12)
  const data = raw.slice(12)
  const decrypted = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    data,
  )
  const text = new TextDecoder().decode(decrypted)
  return JSON.parse(text) as T
}
