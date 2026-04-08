import { describe, it, expect, beforeEach, vi } from 'vitest'
import { exportNotes, importNotesFromJson, clearAllNotes } from './notesStore'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    removeItem: vi.fn((key: string) => { delete store[key] }),
    clear: vi.fn(() => { store = {} }),
  }
})()

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock })

const STORAGE_KEY = 'not-defteri-v3-notes'

describe('exportNotes', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('exports notes as JSON with exportedAt timestamp', () => {
    const note = {
      id: 'test-1',
      title: 'Dışa Aktarılacak',
      content: 'İçerik',
      category: 'is' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify([note]))

    const exported = exportNotes()
    const parsed = JSON.parse(exported)

    expect(parsed.notes).toHaveLength(1)
    expect(parsed.notes[0].title).toBe('Dışa Aktarılacak')
    expect(parsed.exportedAt).toBeTruthy()
  })

  it('returns empty array when no notes exist', () => {
    const exported = exportNotes()
    const parsed = JSON.parse(exported)

    expect(parsed.notes).toHaveLength(0)
  })
})

describe('importNotesFromJson', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('imports valid notes array and saves to storage', () => {
    const json = JSON.stringify([
      { id: 'imported-1', title: 'İçe Aktarılan', content: 'İçerik', category: 'is', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ])

    const imported = importNotesFromJson(json)

    expect(imported).toHaveLength(1)
    expect(imported[0].title).toBe('İçe Aktarılan')
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  it('returns empty array for invalid JSON', () => {
    const imported = importNotesFromJson('not valid json at all')
    expect(imported).toEqual([])
  })

  it('returns empty array when notes is not an array', () => {
    const imported = importNotesFromJson(JSON.stringify({ data: 'not an array' }))
    expect(imported).toEqual([])
  })

  it('filters out notes without id', () => {
    const json = JSON.stringify([
      { id: 'valid-1', title: 'Geçerli', content: 'İçerik', category: 'is', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { title: 'No id', content: 'İçerik', category: 'is' }, // missing id
      { title: 'No content', id: 'no-content', category: 'kisisel' }, // missing content
    ])

    const imported = importNotesFromJson(json)

    expect(imported).toHaveLength(1)
    expect(imported[0].id).toBe('valid-1')
  })

  it('accepts raw array format (exported JSON)', () => {
    const notes = [
      { id: 'note-1', title: 'Not 1', content: 'İçerik 1', category: 'is' as const, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'note-2', title: 'Not 2', content: 'İçerik 2', category: 'kisisel' as const, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    ]

    const imported = importNotesFromJson(JSON.stringify(notes))

    expect(imported).toHaveLength(2)
  })
})

describe('clearAllNotes', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('clears notes from localStorage', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: 'test', title: 'Test', content: 'Test', category: 'is' as const, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }]))

    clearAllNotes()

    expect(localStorageMock.setItem).toHaveBeenCalledWith(STORAGE_KEY, '[]')
  })
})
