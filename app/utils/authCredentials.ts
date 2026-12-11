import type { User } from '~/types/entities'
import { readStoredValue, writeStoredValue } from '~/utils/storage'

const CREDENTIAL_STORAGE_KEY = 'campuscart.credentials.v1'

interface Pbkdf2CredentialRecord {
  version: 2
  algorithm: 'PBKDF2'
  hash: 'SHA-256'
  iterations: 600000
  outputLength: 32
  userId: number
  email: string
  salt: string
  derivedHash: string
}

interface LegacyCredentialRecord {
  version?: 1
  userId: number
  email: string
  passwordHash: string
}

type CredentialRecord = Pbkdf2CredentialRecord | LegacyCredentialRecord

interface CredentialRegistry {
  version?: 2
  credentials: CredentialRecord[]
  users: User[]
}

export const demoPasswords: Record<string, string> = {
  'mikaela.santos@example.edu': 'campus',
  'daniel.reyes@example.edu': 'campus',
  'admin@example.edu': 'campus123'
}

const demoPasswordsByUserId: Record<number, string> = {
  1: 'campus',
  2: 'campus',
  3: 'campus123'
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const PBKDF2_ITERATIONS = 600000
export const PBKDF2_OUTPUT_LENGTH = 32
export const PBKDF2_SALT_LENGTH = 16

function bytesToHex(bytes: Uint8Array) {
  return [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('')
}

function hexToBytes(hex: string) {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return null
  return Uint8Array.from(hex.match(/.{2}/g)?.map(pair => Number.parseInt(pair, 16)) ?? [])
}

export async function createPbkdf2Credential(userId: number, email: string, password: string): Promise<Pbkdf2CredentialRecord> {
  if (!import.meta.client || !globalThis.crypto?.subtle) {
    throw new Error('Secure browser password hashing is unavailable.')
  }
  const saltBytes = globalThis.crypto.getRandomValues(new Uint8Array(PBKDF2_SALT_LENGTH))
  const passwordBytes = new TextEncoder().encode(password)
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    passwordBytes,
    'PBKDF2',
    false,
    ['deriveBits']
  )
  const derived = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS
    },
    key,
    PBKDF2_OUTPUT_LENGTH * 8
  )
  return {
    version: 2,
    algorithm: 'PBKDF2',
    hash: 'SHA-256',
    iterations: PBKDF2_ITERATIONS,
    outputLength: PBKDF2_OUTPUT_LENGTH,
    userId,
    email: normalizeEmail(email),
    salt: bytesToHex(saltBytes),
    derivedHash: bytesToHex(new Uint8Array(derived))
  }
}

async function sha256Password(password: string) {
  if (!import.meta.client || !globalThis.crypto?.subtle) return null
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
  return bytesToHex(new Uint8Array(digest))
}

function hashesMatch(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let index = 0; index < a.length; index += 1) {
    mismatch |= (a[index] ?? 0) ^ (b[index] ?? 0)
  }
  return mismatch === 0
}

export async function verifyCredential(password: string, credential: CredentialRecord) {
  if (!import.meta.client || !globalThis.crypto?.subtle) return false
  if ('version' in credential && credential.version === 2) {
    const salt = hexToBytes(credential.salt)
    const expected = hexToBytes(credential.derivedHash)
    if (!salt || !expected) return false
    const passwordBytes = new TextEncoder().encode(password)
    const key = await globalThis.crypto.subtle.importKey(
      'raw',
      passwordBytes,
      'PBKDF2',
      false,
      ['deriveBits']
    )
    const derived = await globalThis.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        hash: credential.hash,
        salt,
        iterations: credential.iterations
      },
      key,
      credential.outputLength * 8
    )
    return hashesMatch(new Uint8Array(derived), expected)
  }
  const legacyHash = await sha256Password(password)
  return legacyHash !== null && legacyHash === credential.passwordHash
}

export function readCredentialRegistry() {
  const stored = readStoredValue(CREDENTIAL_STORAGE_KEY)
  if (!stored || typeof stored !== 'object') {
    return { credentials: [], users: [] } satisfies CredentialRegistry
  }
  const data = stored as Partial<CredentialRegistry>
  return {
    credentials: Array.isArray(data.credentials) ? data.credentials : [],
    users: Array.isArray(data.users) ? data.users : []
  } satisfies CredentialRegistry
}

export function writeCredentialRegistry(registry: CredentialRegistry) {
  writeStoredValue(CREDENTIAL_STORAGE_KEY, { version: 2, credentials: registry.credentials, users: registry.users })
}

export function verifySeedPassword(email: string, password: string, userId?: number) {
  return demoPasswords[normalizeEmail(email)] === password
    || (userId !== undefined && demoPasswordsByUserId[userId] === password)
}
