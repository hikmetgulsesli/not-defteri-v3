import type { Note } from '../store/notesStore'

interface NoteCardProps {
  note: Note
  onClick: () => void
  onDelete: () => void
}

const categoryColors: Record<string, string> = {
  is: 'var(--color-tertiary-container)',
  kisisel: 'var(--color-secondary-container)',
  alisveris: 'var(--color-primary-container)',
}

const categoryTextColors: Record<string, string> = {
  is: 'var(--color-on-tertiary-container)',
  kisisel: 'var(--color-on-secondary-container)',
  alisveris: 'var(--color-on-primary-container)',
}

const categoryLabels: Record<string, string> = {
  is: 'İŞ',
  kisisel: 'KİŞİSEL',
  alisveris: 'ALIŞVERİŞ',
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Az önce'
  if (diffMins < 60) return `${diffMins} dakika önce`
  if (diffHours < 24) return `${diffHours} saat önce`
  if (diffDays === 1) return 'Dün'
  if (diffDays < 7) return `${diffDays} gün önce`
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })
}

export function NoteCard({ note, onClick, onDelete }: NoteCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete()
  }

  return (
    <article
      onClick={onClick}
      className="group relative rounded-2xl p-6 flex flex-col cursor-pointer transition-all duration-300 hover:scale-[1.01]"
      style={{
        backgroundColor: 'var(--color-surface-container-high)',
        border: '1px solid color-mix(in srgb, var(--color-outline-variant) 20%, transparent)',
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {/* Category + Time */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest"
          style={{
            backgroundColor: categoryColors[note.category],
            color: categoryTextColors[note.category],
          }}
        >
          {categoryLabels[note.category]}
        </span>
        <span
          className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: 'var(--color-on-surface-variant)' }}
        >
          {formatRelativeTime(note.updatedAt)}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-xl font-headline font-bold mb-2 line-clamp-2"
        style={{ color: 'var(--color-on-surface)' }}
      >
        {note.title}
      </h3>

      {/* Content preview */}
      <p
        className="text-sm line-clamp-3 leading-relaxed flex-grow"
        style={{ color: 'var(--color-on-secondary-container)' }}
      >
        {note.content}
      </p>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-error/20"
        style={{ color: 'var(--color-error)' }}
        aria-label="Notu sil"
      >
        <span className="material-symbols-outlined text-sm">delete</span>
      </button>
    </article>
  )
}
