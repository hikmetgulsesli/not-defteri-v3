import { useState, useEffect, useCallback } from 'react'

export type Category = 'is' | 'kisisel' | 'alisveris'

export interface Note {
  id: string
  title: string
  content: string
  category: Category
  createdAt: string
  updatedAt: string
}

const STORAGE_KEY = 'not-defteri-v3-notes'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function loadFromStorage(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveToStorage(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch {
    // Storage full or unavailable
  }
}

export function useNotesStore() {
  const [notes, setNotes] = useState<Note[]>(() => loadFromStorage())
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    saveToStorage(notes)
  }, [notes])

  const addNote = useCallback((title: string, content: string, category: Category): Note => {
    const now = new Date().toISOString()
    const note: Note = {
      id: generateId(),
      title,
      content,
      category,
      createdAt: now,
      updatedAt: now,
    }
    setNotes(prev => [note, ...prev])
    return note
  }, [])

  const updateNote = useCallback((id: string, title: string, content: string, category: Category): void => {
    setNotes(prev =>
      prev.map(n =>
        n.id === id
          ? { ...n, title, content, category, updatedAt: new Date().toISOString() }
          : n
      )
    )
  }, [])

  const deleteNote = useCallback((id: string): void => {
    setNotes(prev => prev.filter(n => n.id !== id))
  }, [])

  const filteredNotes = notes.filter(note => {
    const matchCategory = activeCategory === 'all' || note.category === activeCategory
    const matchSearch =
      !searchQuery ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  return {
    notes,
    filteredNotes,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    addNote,
    updateNote,
    deleteNote,
  }
}

export function exportNotes(): string {
  const notes = loadFromStorage()
  return JSON.stringify({ notes, exportedAt: new Date().toISOString() }, null, 2)
}

export function importNotesFromJson(jsonString: string): Note[] {
  try {
    const data = JSON.parse(jsonString)
    const importedNotes: Note[] = Array.isArray(data) ? data : data.notes || []
    const valid: Note[] = importedNotes.filter(
      (n: unknown): n is Note =>
        n !== null &&
        typeof (n as Note).id === 'string' &&
        typeof (n as Note).title === 'string' &&
        typeof (n as Note).content === 'string' &&
        typeof (n as Note).category === 'string'
    )
    saveToStorage(valid)
    return valid
  } catch {
    return []
  }
}

export function clearAllNotes(): void {
  saveToStorage([])
}
