import { useState, useCallback, useEffect } from 'react'
import './index.css'

type Theme = 'dark' | 'light'
type Language = 'tr' | 'en'
type Page = 'list' | 'note' | 'settings' | 'loading' | 'error'

interface Note {
  id: string
  title: string
  content: string
  category: 'work' | 'personal' | 'shopping'
  createdAt: number
  updatedAt: number
}

const TRANSLATIONS = {
  tr: {
    appName: 'Not Defteri',
    list: 'Notlar',
    settings: 'Ayarlar',
    note: 'Not',
    loading: 'Yukleniyor',
    error: 'Hata',
    emptyState: 'Henuz not yok',
    emptyHint: 'Yeni bir not olusturmak icin yukaridaki simgeye tiklayin',
    newNote: 'Yeni Not',
    title: 'Baslik',
    content: 'Icerik',
    category: 'Kategori',
    work: 'Is',
    personal: 'Sahsi',
    shopping: 'Alisveris',
    save: 'Kaydet',
    delete: 'Sil',
    cancel: 'Iptal',
    confirm: 'Onayla',
    deleteNote: 'Notu Sil',
    deleteConfirm: 'Bu notu silmek istediginize emin misiniz?',
    appearance: 'Gorunum',
    language: 'Dil',
    theme: 'Tema',
    darkTheme: 'Koyu',
    lightTheme: 'Acik',
    exportData: 'Veri Disari Aktar',
    importData: 'Veri Iceri Aktar',
    exportSuccess: 'Veriler disari aktarildi',
    importSuccess: 'Veriler ice aktarildi',
    importError: 'Dosya okunamadı',
    dataManagement: 'Veri Yonetimi',
    clearAll: 'Tum Verileri Temizle',
    clearAllConfirm: 'Tum notlari silmek istediginize emin misiniz? Bu islem geri alinamaz.',
    savedAt: 'Kaydedildi',
    createdAt: 'Olusturuldu',
    wordCount: 'kelime',
    charCount: 'karakter',
  },
  en: {
    appName: 'Notebook',
    list: 'Notes',
    settings: 'Settings',
    note: 'Note',
    loading: 'Loading',
    error: 'Error',
    emptyState: 'No notes yet',
    emptyHint: 'Tap the icon above to create a new note',
    newNote: 'New Note',
    title: 'Title',
    content: 'Content',
    category: 'Category',
    work: 'Work',
    personal: 'Personal',
    shopping: 'Shopping',
    save: 'Save',
    delete: 'Delete',
    cancel: 'Cancel',
    confirm: 'Confirm',
    deleteNote: 'Delete Note',
    deleteConfirm: 'Are you sure you want to delete this note?',
    appearance: 'Appearance',
    language: 'Language',
    theme: 'Theme',
    darkTheme: 'Dark',
    lightTheme: 'Light',
    exportData: 'Export Data',
    importData: 'Import Data',
    exportSuccess: 'Data exported',
    importSuccess: 'Data imported',
    importError: 'Could not read file',
    dataManagement: 'Data Management',
    clearAll: 'Clear All Data',
    clearAllConfirm: 'Are you sure you want to delete all notes? This cannot be undone.',
    savedAt: 'Saved',
    createdAt: 'Created',
    wordCount: 'words',
    charCount: 'characters',
  },
} as const

function getThemeFromSystem(): Theme {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'dark'
}

function exportThemeData(theme: Theme, language: Language): string {
  const data = { theme, language, exportedAt: new Date().toISOString() }
  return JSON.stringify(data, null, 2)
}

function importThemeData(jsonString: string): { theme: Theme; language: Language } | null {
  try {
    const data = JSON.parse(jsonString)
    if (data.theme && data.language) {
      return { theme: data.theme as Theme, language: data.language as Language }
    }
    return null
  } catch {
    return null
  }
}

export { TRANSLATIONS, exportThemeData, importThemeData }
export type { Theme, Language, Note, Page }

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('list')
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('not-defteri-theme')
      return (saved as Theme) || getThemeFromSystem()
    } catch {
      return getThemeFromSystem()
    }
  })
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('not-defteri-language')
      return (saved as Language) || 'tr'
    } catch {
      return 'tr'
    }
  })
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem('not-defteri-notes')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null)
  const [noteForm, setNoteForm] = useState({ title: '', content: '', category: 'personal' as Note['category'] })
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  const t = TRANSLATIONS[language]

  const saveNotes = useCallback((items: Note[]) => {
    setNotes(items)
    try {
      localStorage.setItem('not-defteri-notes', JSON.stringify(items))
    } catch {
      // localStorage not available
    }
  }, [])

  const saveTheme = useCallback((newTheme: Theme) => {
    setTheme(newTheme)
    try {
      localStorage.setItem('not-defteri-theme', newTheme)
    } catch {
      // localStorage not available
    }
  }, [])

  const saveLanguage = useCallback((newLang: Language) => {
    setLanguage(newLang)
    try {
      localStorage.setItem('not-defteri-language', newLang)
    } catch {
      // localStorage not available
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
    document.documentElement.style.backgroundColor = 'var(--color-background)'
  }, [theme])

  const handleExport = useCallback(() => {
    const data = exportThemeData(theme, language)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `not-defteri-settings-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [theme, language])

  const handleImport = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const result = importThemeData(text)
      if (result) {
        saveTheme(result.theme)
        saveLanguage(result.language)
      }
    }
    reader.readAsText(file)
  }, [saveTheme, saveLanguage])

  const handleNewNote = () => {
    setNoteForm({ title: '', content: '', category: 'personal' })
    setActiveNoteId(null)
    setCurrentPage('note')
  }

  const handleEditNote = (note: Note) => {
    setNoteForm({ title: note.title, content: note.content, category: note.category })
    setActiveNoteId(note.id)
    setCurrentPage('note')
  }

  const handleSaveNote = () => {
    if (!noteForm.title.trim() && !noteForm.content.trim()) {
      setCurrentPage('list')
      return
    }

    const now = Date.now()
    if (activeNoteId) {
      setNotes(prev => prev.map(n => {
        if (n.id === activeNoteId) {
          return { ...n, title: noteForm.title, content: noteForm.content, category: noteForm.category, updatedAt: now }
        }
        return n
      }))
    } else {
      const newNote: Note = {
        id: crypto.randomUUID(),
        title: noteForm.title || t.newNote,
        content: noteForm.content,
        category: noteForm.category,
        createdAt: now,
        updatedAt: now,
      }
      setNotes(prev => [newNote, ...prev])
    }
    setCurrentPage('list')
  }

  const handleDeleteNote = (id: string) => {
    setDeleteConfirmId(id)
  }

  const confirmDeleteNote = () => {
    if (deleteConfirmId) {
      setNotes(prev => prev.filter(n => n.id !== deleteConfirmId))
      setDeleteConfirmId(null)
      setCurrentPage('list')
    }
  }

  const handleClearAll = () => {
    if (window.confirm(t.clearAllConfirm)) {
      saveNotes([])
    }
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  const getCategoryStyle = (category: Note['category']) => {
    switch (category) {
      case 'work': return 'bg-[var(--color-tertiary-container)] text-[var(--color-on-tertiary-container)]'
      case 'personal': return 'bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)]'
      case 'shopping': return 'bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]'
    }
  }

  const getCategoryLabel = (category: Note['category']) => {
    switch (category) {
      case 'work': return t.work
      case 'personal': return t.personal
      case 'shopping': return t.shopping
    }
  }

  // Pages
  const renderList = () => (
    <div className="flex flex-col min-h-screen">
      <div className="flex items-center justify-between p-6 border-b border-[var(--color-outline-variant)]/15">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)]">{t.list}</h1>
          <p className="text-sm text-[var(--color-on-surface-variant)] mt-1">{notes.length} {t.wordCount}</p>
        </div>
        <button
          className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] flex items-center justify-center text-xl font-bold shadow-lg active:scale-95 transition-transform"
          onClick={handleNewNote}
          aria-label={t.newNote}
        >
          +
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="text-6xl mb-4 opacity-30">📝</div>
          <p className="text-xl font-semibold text-[var(--color-on-surface)] mb-2">{t.emptyState}</p>
          <p className="text-sm text-[var(--color-on-surface-variant)]">{t.emptyHint}</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto">
          {notes.map(note => (
            <div
              key={note.id}
              className="p-6 border-b border-[var(--color-outline-variant)]/15 hover:bg-[var(--color-surface-container-high)]/30 transition-colors cursor-pointer active:scale-[0.99]"
              onClick={() => handleEditNote(note)}
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <h2 className="text-lg font-semibold text-[var(--color-on-surface)] truncate flex-1">{note.title || t.newNote}</h2>
                <button
                  className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-error)] p-1 rounded transition-colors"
                  onClick={(e) => { e.stopPropagation(); handleDeleteNote(note.id) }}
                  aria-label={t.delete}
                >
                  ×
                </button>
              </div>
              <p className="text-sm text-[var(--color-on-surface-variant)] line-clamp-2 mb-3">{note.content}</p>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${getCategoryStyle(note.category)}`}>
                  {getCategoryLabel(note.category)}
                </span>
                <span className="text-xs text-[var(--color-on-surface-variant)]">{formatDate(note.updatedAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderNoteForm = () => (
    <div className="flex flex-col min-h-screen">
      <div className="flex items-center justify-between p-6 border-b border-[var(--color-outline-variant)]/15">
        <button
          className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] text-lg font-medium px-3 py-1 rounded-lg hover:bg-[var(--color-surface-container-high)] transition-colors"
          onClick={() => setCurrentPage('list')}
        >
          {t.cancel}
        </button>
        <div className="flex items-center gap-2">
          <button
            className="px-5 py-2 rounded-full bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)] font-semibold text-sm hover:opacity-90 active:scale-95 transition-all"
            onClick={handleSaveNote}
          >
            {t.save}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">{t.title}</label>
          <input
            type="text"
            className="w-full bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] text-xl font-semibold px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-[var(--color-tertiary)]/30 transition-all placeholder:text-[var(--color-on-surface-variant)]/50"
            placeholder={t.newNote}
            value={noteForm.title}
            onChange={(e) => setNoteForm(prev => ({ ...prev, title: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">{t.content}</label>
          <textarea
            className="w-full bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)] min-h-[200px] px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-[var(--color-tertiary)]/30 transition-all resize-none placeholder:text-[var(--color-on-surface-variant)]/50"
            placeholder={t.content}
            value={noteForm.content}
            onChange={(e) => setNoteForm(prev => ({ ...prev, content: e.target.value }))}
          />
          <div className="text-xs text-[var(--color-on-surface-variant)] mt-2 text-right">
            {noteForm.content.split(/\s+/).filter(Boolean).length} {t.wordCount} · {noteForm.content.length} {t.charCount}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-3">{t.category}</label>
          <div className="flex gap-3">
            {(['work', 'personal', 'shopping'] as const).map(cat => (
              <button
                key={cat}
                className={`flex-1 py-3 rounded-xl font-semibold text-sm uppercase tracking-wider transition-all ${noteForm.category === cat ? getCategoryStyle(cat) : 'bg-[var(--color-surface-container-low)] text-[var(--color-on-surface-variant)]'}`}
                onClick={() => setNoteForm(prev => ({ ...prev, category: cat }))}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {activeNoteId && notes.find(n => n.id === activeNoteId) && (
          <div className="text-xs text-[var(--color-on-surface-variant)] space-y-1 pt-4 border-t border-[var(--color-outline-variant)]/15">
            <p>{t.createdAt}: {formatDate(notes.find(n => n.id === activeNoteId)!.createdAt)}</p>
            <p>{t.savedAt}: {formatDate(notes.find(n => n.id === activeNoteId)!.updatedAt)}</p>
          </div>
        )}
      </div>
    </div>
  )

  const renderSettings = () => (
    <div className="flex flex-col min-h-screen">
      <div className="p-6 border-b border-[var(--color-outline-variant)]/15">
        <h1 className="text-2xl font-bold text-[var(--color-on-surface)]">{t.settings}</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Appearance */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-4">{t.appearance}</h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-surface-container-low)] p-5 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-[var(--color-on-surface)]">{t.theme}</p>
                </div>
                <button
                  className="relative inline-flex items-center cursor-pointer group"
                  onClick={() => saveTheme(theme === 'dark' ? 'light' : 'dark')}
                >
                  <div className={`w-14 h-7 rounded-full transition-all ${theme === 'dark' ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-outline-variant)]'}`}></div>
                  <div className={`absolute left-1 top-1 w-5 h-5 rounded-full transition-all ${theme === 'dark' ? 'translate-x-7 bg-[var(--color-on-primary)]' : 'translate-x-0 bg-[var(--color-on-surface-variant)]'}`}></div>
                </button>
              </div>
              <div className="flex gap-3">
                <button
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${theme === 'dark' ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]' : 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]'}`}
                  onClick={() => saveTheme('dark')}
                >
                  {t.darkTheme}
                </button>
                <button
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${theme === 'light' ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]' : 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]'}`}
                  onClick={() => saveTheme('light')}
                >
                  {t.lightTheme}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Language */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-4">{t.language}</h2>
          <div className="bg-[var(--color-surface-container-low)] p-5 rounded-xl">
            <div className="flex gap-3">
              <button
                className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${language === 'tr' ? 'bg-[var(--color-tertiary)]/20 text-[var(--color-tertiary)]' : 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]'}`}
                onClick={() => saveLanguage('tr')}
              >
                Türkçe
              </button>
              <button
                className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${language === 'en' ? 'bg-[var(--color-tertiary)]/20 text-[var(--color-tertiary)]' : 'bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]'}`}
                onClick={() => saveLanguage('en')}
              >
                English
              </button>
            </div>
          </div>
        </section>

        {/* Data Management */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-4">{t.dataManagement}</h2>
          <div className="space-y-4">
            <div className="bg-[var(--color-surface-container-low)] p-5 rounded-xl space-y-4">
              <div className="flex gap-3">
                <button
                  className="flex-1 py-3 rounded-xl font-semibold text-sm bg-[var(--color-surface-container-high)] text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-highest)] transition-all active:scale-95"
                  onClick={handleExport}
                >
                  {t.exportData}
                </button>
                <label className="flex-1 py-3 rounded-xl font-semibold text-sm bg-[var(--color-surface-container-high)] text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-highest)] transition-all active:scale-95 text-center cursor-pointer">
                  {t.importData}
                  <input type="file" accept=".json" className="hidden" onChange={handleImport} />
                </label>
              </div>
            </div>

            <button
              className="w-full py-4 rounded-xl font-bold text-sm bg-[var(--color-error)]/10 text-[var(--color-error)] border border-[var(--color-error)]/20 hover:bg-[var(--color-error)]/20 transition-all active:scale-95"
              onClick={handleClearAll}
            >
              {t.clearAll}
            </button>
          </div>
        </section>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-on-surface)]">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[var(--color-surface)]/90 backdrop-blur-xl border-b border-[var(--color-outline-variant)]/15">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-[var(--color-primary)]">{t.appName}</span>
        </div>
        <nav className="flex items-center gap-2">
          <button
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${currentPage === 'list' ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container-high)]'}`}
            onClick={() => setCurrentPage('list')}
          >
            {t.list}
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${currentPage === 'settings' ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container-high)]'}`}
            onClick={() => setCurrentPage('settings')}
          >
            {t.settings}
          </button>
        </nav>
      </header>

      <main className="pt-16 min-h-screen">
        {currentPage === 'list' && renderList()}
        {currentPage === 'note' && renderNoteForm()}
        {currentPage === 'settings' && renderSettings()}
      </main>

      {/* Delete confirmation modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
          <div className="bg-[var(--color-surface-container-low)] rounded-2xl p-8 w-full max-w-sm">
            <h3 className="text-xl font-bold text-[var(--color-on-surface)] mb-2">{t.deleteNote}</h3>
            <p className="text-[var(--color-on-surface-variant)] mb-6">{t.deleteConfirm}</p>
            <div className="flex gap-3">
              <button
                className="flex-1 py-3 rounded-xl font-semibold text-sm bg-[var(--color-surface-container-high)] text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-highest)] transition-all active:scale-95"
                onClick={() => setDeleteConfirmId(null)}
              >
                {t.cancel}
              </button>
              <button
                className="flex-1 py-3 rounded-xl font-semibold text-sm bg-[var(--color-error)] text-[var(--color-on-error)] hover:opacity-90 transition-all active:scale-95"
                onClick={confirmDeleteNote}
              >
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
