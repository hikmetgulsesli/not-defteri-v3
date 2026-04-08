import { useState } from 'react'
import type { Note, Category } from '../store/notesStore'

interface NoteFormProps {
  note?: Note | null
  onSave: (title: string, content: string, category: Category) => void
  onCancel: () => void
}

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'is', label: 'İş' },
  { value: 'kisisel', label: 'Kişisel' },
  { value: 'alisveris', label: 'Alışveriş' },
]

export function NoteForm({ note, onSave, onCancel }: NoteFormProps) {
  const [title, setTitle] = useState(note?.title ?? '')
  const [content, setContent] = useState(note?.content ?? '')
  const [category, setCategory] = useState<Category>(note?.category ?? 'is')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSave(title.trim(), content.trim(), category)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 mb-6 text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
        <span>Arşiv</span>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span>{note ? 'Notu Düzenle' : 'Yeni Not'}</span>
      </div>

      <h1 className="text-4xl font-extrabold font-headline tracking-tight mb-10" style={{ color: 'var(--color-on-surface)' }}>
        Not {note ? 'Düzenleyici' : 'Oluştur'}
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl p-10 relative overflow-hidden"
        style={{ backgroundColor: 'var(--color-surface-container-low)' }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 w-full h-1"
          style={{ background: 'linear-gradient(to right, color-mix(in srgb, var(--color-tertiary) 40%, transparent))' }}
        />

        <div className="space-y-12">
          {/* Title */}
          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest font-bold" style={{ color: 'var(--color-on-surface-variant)' }}>
              Başlık
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Fikirlerinizi buraya dökün..."
              className="w-full bg-transparent border-none p-0 text-3xl font-headline font-bold focus:outline-none resize-none"
              style={{ color: 'var(--color-on-surface)' }}
              aria-label="Not başlığı"
            />
          </div>

          {/* Category Selection */}
          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest font-bold" style={{ color: 'var(--color-on-surface-variant)' }}>
              Kategori Seçin
            </label>
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map(cat => (
                <label key={cat.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={cat.value}
                    checked={category === cat.value}
                    onChange={() => setCategory(cat.value)}
                    className="hidden peer"
                  />
                  <span
                    className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all border active:scale-95 inline-block"
                    style={{
                      backgroundColor: category === cat.value ? getCategoryBg(cat.value) : 'var(--color-surface-container)',
                      color: category === cat.value ? getCategoryText(cat.value) : 'var(--color-secondary-dim)',
                      borderColor: 'color-mix(in srgb, var(--color-outline-variant) 10%, transparent)',
                      borderWidth: '1px',
                    }}
                  >
                    {cat.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest font-bold" style={{ color: 'var(--color-on-surface-variant)' }}>
              İçerik
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Zihninizdekileri yazmaya başlayın..."
              rows={10}
              className="w-full rounded-xl p-6 text-on-surface placeholder-on-surface-variant/10 focus:ring-1 resize-none font-body leading-relaxed border-none focus:outline-none"
              style={{
                backgroundColor: 'var(--color-surface-container)',
                color: 'var(--color-on-surface)',
                outline: '1px solid color-mix(in srgb, var(--color-tertiary) 20%, transparent)',
              }}
              aria-label="Not içeriği"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-on-surface-variant)' }}>
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>Son düzenleme: {note ? formatDate(note.updatedAt) : 'Az önce'}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onCancel}
                className="px-8 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                style={{ color: 'var(--color-on-surface-variant)' }}
              >
                İptal
              </button>
              <button
                type="submit"
                className="px-10 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-xl cursor-pointer transition-all active:scale-95"
                style={{
                  backgroundColor: 'var(--color-primary)',
                  color: 'var(--color-on-primary)',
                }}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>save</span>
                Kaydet
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

function getCategoryBg(cat: Category): string {
  const map: Record<Category, string> = {
    is: 'var(--color-tertiary-container)',
    kisisel: 'var(--color-secondary-container)',
    alisveris: 'var(--color-primary-container)',
  }
  return map[cat]
}

function getCategoryText(cat: Category): string {
  const map: Record<Category, string> = {
    is: 'var(--color-on-tertiary-container)',
    kisisel: 'var(--color-on-secondary-container)',
    alisveris: 'var(--color-on-primary-container)',
  }
  return map[cat]
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleString('tr-TR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
