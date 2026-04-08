import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { TopNav } from './components/TopNav'
import { NoteCard } from './components/NoteCard'
import { NoteEditor } from './components/NoteEditor'
import { NoteDetail } from './components/NoteDetail'
import { Settings } from './components/Settings'
import { useNotesStore, type Note, type Category } from './store/notesStore'
import './index.css'

type View = 'list' | 'editor' | 'detail' | 'settings'

const categoryTabs: { label: string; value: Category | 'all' }[] = [
  { label: 'İş', value: 'is' },
  { label: 'Kişisel', value: 'kisisel' },
  { label: 'Alışveriş', value: 'alisveris' },
  { label: 'Tümü', value: 'all' },
]

function EmptyState({ onCreateNote }: { onCreateNote: () => void }) {
  return (
    <main className="ml-64 pt-16 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Ambient glows */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'color-mix(in srgb, var(--color-tertiary) 5%, transparent)', filter: 'blur(120px)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'color-mix(in srgb, var(--color-primary) 5%, transparent)', filter: 'blur(100px)' }}
      />

      <div className="relative z-10 max-w-2xl w-full px-8 text-center flex flex-col items-center">
        {/* Icon */}
        <div className="relative mb-12">
          <div
            className="w-48 h-48 rounded-[2rem] flex items-center justify-center transform -rotate-3 shadow-2xl relative overflow-hidden"
            style={{ backgroundColor: 'var(--color-surface-container-low)', rotate: '-3deg' }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-tertiary/10 to-transparent" />
            <span
              className="material-symbols-outlined text-[84px] text-tertiary/20 absolute -bottom-4 -right-4"
              style={{ transform: 'rotate(12deg)', fontVariationSettings: "'FILL' 1" }}
            >article</span>
            <span
              className="material-symbols-outlined text-[96px] text-primary"
              style={{ transform: 'rotate(6deg)', fontVariationSettings: "'FILL' 0, 'wght' 200" }}
            >edit_square</span>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-4 mb-10">
          <h2 className="font-headline text-5xl font-extrabold tracking-tight" style={{ color: 'var(--color-on-surface)' }}>
            Zihniniz <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Sessizleşsin.</span>
          </h2>
          <p className="font-body text-on-surface-variant text-lg max-w-md mx-auto leading-relaxed" style={{ color: 'var(--color-on-surface-variant)' }}>
            Arşiviniz henüz boş. İlk notunuzu ekleyerek dijital kütüphanenizi oluşturmaya hemen başlayın.
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={onCreateNote}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all duration-300 active:scale-95 cursor-pointer"
            style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
          >
            <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">add_circle</span>
            İlk Notunuzu Ekleyin
          </button>
        </div>
      </div>
    </main>
  )
}

function NoteList({
  notes,
  activeCategory,
  onCategoryChange,
  onNoteClick,
  onDeleteNote,
  onNewNote,
}: {
  notes: Note[]
  activeCategory: Category | 'all'
  onCategoryChange: (cat: Category | 'all') => void
  onNoteClick: (note: Note) => void
  onDeleteNote: (id: string) => void
  onNewNote: () => void
}) {
  const totalNotes = notes.length

  return (
    <>
      <main className="ml-64 pt-24 px-8 pb-12 min-h-screen">
        <header className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-headline text-5xl font-extrabold tracking-tight mb-2" style={{ color: 'var(--color-primary-fixed)' }}>
              Arşiv
            </h2>
            <p className="font-label" style={{ color: 'var(--color-on-surface-variant)' }}>
              {totalNotes > 0 ? `Bugün ${totalNotes} aktif notun var.` : 'Henüz not yok.'}
            </p>
          </div>
          <div className="flex gap-2">
            {categoryTabs.map(tab => (
              <button
                key={tab.value}
                onClick={() => onCategoryChange(tab.value)}
                className="px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer"
                style={{
                  backgroundColor: activeCategory === tab.value
                    ? tab.value === 'is'
                      ? 'var(--color-tertiary-container)'
                      : tab.value === 'kisisel'
                        ? 'var(--color-secondary-container)'
                        : tab.value === 'alisveris'
                          ? 'var(--color-primary-container)'
                          : 'var(--color-tertiary-container)'
                    : 'var(--color-surface-container-low)',
                  color: activeCategory === tab.value
                    ? tab.value === 'is'
                      ? 'var(--color-on-tertiary-container)'
                      : tab.value === 'kisisel'
                        ? 'var(--color-on-secondary-container)'
                        : tab.value === 'alisveris'
                          ? 'var(--color-on-primary-container)'
                          : 'var(--color-on-tertiary-container)'
                    : 'var(--color-on-surface-variant)',
                  border: '1px solid color-mix(in srgb, var(--color-outline-variant) 30%, transparent)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <EmptyState onCreateNote={onNewNote} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onClick={() => onNoteClick(note)}
                onDelete={() => onDeleteNote(note.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* FAB */}
      <button
        onClick={onNewNote}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 cursor-pointer"
        style={{ backgroundColor: 'var(--color-tertiary)', color: 'var(--color-on-tertiary)', boxShadow: '0 8px 32px -4px color-mix(in srgb, var(--color-tertiary) 20%, transparent)' }}
        aria-label="Yeni not oluştur"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </>
  )
}

function App() {
  const {
    filteredNotes,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    addNote,
    updateNote,
    deleteNote,
  } = useNotesStore()

  const [view, setView] = useState<View>('list')
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [isDark, setIsDark] = useState(true)

  const handleNewNote = () => {
    setEditingNote(null)
    setView('editor')
  }

  const handleNoteClick = (note: Note) => {
    setEditingNote(note)
    setView('editor')
  }

  const handleSave = (title: string, content: string, category: Category) => {
    if (editingNote) {
      updateNote(editingNote.id, title, content, category)
    } else {
      addNote(title, content, category)
    }
    setView('list')
    setEditingNote(null)
  }

  const handleCancel = () => {
    setView('list')
    setEditingNote(null)
  }

  const handleBack = () => {
    setView('list')
    setEditingNote(null)
  }

  const handleDeleteNote = (id: string) => {
    deleteNote(id)
  }

  const handleSettings = () => {
    setView('settings')
  }

  const handleSettingsBack = () => {
    setView('list')
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {view !== 'editor' && (
        <>
          <Sidebar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onNewNote={handleNewNote}
            onSettings={handleSettings}
          />
          <TopNav
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isDark={isDark}
          />
        </>
      )}

      {view === 'list' && (
        <NoteList
          notes={filteredNotes}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onNoteClick={handleNoteClick}
          onDeleteNote={handleDeleteNote}
          onNewNote={handleNewNote}
        />
      )}

      {view === 'editor' && (
        <div className="flex min-h-screen pt-16">
          <NoteEditor
            note={editingNote}
            onSave={handleSave}
            onCancel={handleCancel}
            onBack={handleBack}
          />
        </div>
      )}

      {view === 'detail' && (
        <NoteDetail onBack={handleBack} />
      )}

      {view === 'settings' && (
        <main className="ml-64 pt-16 min-h-screen overflow-y-auto">
          <Settings
            onBack={handleSettingsBack}
            isDark={isDark}
            onThemeChange={setIsDark}
          />
        </main>
      )}
    </div>
  )
}

export default App
