import { useState, useRef, useCallback } from 'react'
import type { Note, Category } from '../store/notesStore'

interface NoteEditorProps {
  note?: Note | null
  onSave: (title: string, content: string, category: Category) => void
  onCancel: () => void
  onBack: () => void
}

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'is', label: 'İş' },
  { value: 'kisisel', label: 'Kişisel' },
  { value: 'alisveris', label: 'Alışveriş' },
]

const categoryContainerColors: Record<Category, string> = {
  is: 'var(--color-tertiary-container)',
  kisisel: 'var(--color-secondary-container)',
  alisveris: 'var(--color-primary-container)',
}

const categoryTextColors: Record<Category, string> = {
  is: 'var(--color-on-tertiary-container)',
  kisisel: 'var(--color-on-secondary-container)',
  alisveris: 'var(--color-on-primary-container)',
}

const categoryRingColors: Record<Category, string> = {
  is: 'color-mix(in srgb, var(--color-tertiary) 20%, transparent)',
  kisisel: 'color-mix(in srgb, var(--color-secondary) 20%, transparent)',
  alisveris: 'color-mix(in srgb, var(--color-primary) 20%, transparent)',
}

type FormatAction = 'bold' | 'italic' | 'underline' | 'list_bulleted' | 'list_numbered'

const FORMAT_TOOLS: { icon: string; action: FormatAction; label: string }[] = [
  { icon: 'format_bold', action: 'bold', label: 'Kalın' },
  { icon: 'format_italic', action: 'italic', label: 'İtalik' },
  { icon: 'format_underlined', action: 'underline', label: 'Altı Çizili' },
]

const LIST_TOOLS: { icon: string; action: FormatAction; label: string }[] = [
  { icon: 'format_list_bulleted', action: 'list_bulleted', label: 'Madde İşaretli Liste' },
  { icon: 'format_list_numbered', action: 'list_numbered', label: 'Numaralı Liste' },
]

function formatDateTurkish(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function NoteEditor({ note, onSave, onCancel, onBack }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title ?? '')
  const [content, setContent] = useState(note?.content ?? '')
  const [category, setCategory] = useState<Category>(note?.category ?? 'is')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSave(title.trim(), content.trim(), category)
  }, [title, content, category, onSave])

  const handleFormatClick = useCallback((action: FormatAction) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end)

    let newText: string
    let newCursorPos: number

    switch (action) {
      case 'bold':
        newText = content.substring(0, start) + `**${selectedText}**` + content.substring(end)
        newCursorPos = start + 2 + selectedText.length + 2
        break
      case 'italic':
        newText = content.substring(0, start) + `_${selectedText}_` + content.substring(end)
        newCursorPos = start + 1 + selectedText.length + 1
        break
      case 'underline':
        newText = content.substring(0, start) + `__${selectedText}__` + content.substring(end)
        newCursorPos = start + 2 + selectedText.length + 2
        break
      case 'list_bulleted': {
        const lines = selectedText.split('\n')
        const bulleted = lines.map((line: string) => `• ${line}`).join('\n')
        newText = content.substring(0, start) + bulleted + content.substring(end)
        newCursorPos = start + bulleted.length
        break
      }
      case 'list_numbered': {
        const lines = selectedText.split('\n')
        const numbered = lines.map((line: string, i: number) => `${i + 1}. ${line}`).join('\n')
        newText = content.substring(0, start) + numbered + content.substring(end)
        newCursorPos = start + numbered.length
        break
      }
    }

    setContent(newText)
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(newCursorPos, newCursorPos)
    }, 0)
  }, [content])

  const handleContentChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value)
  }, [])

  const isEditing = !!note

  return (
    <main className="flex-1 md:ml-64 p-6 md:p-12 lg:p-16 max-w-5xl mx-auto w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 cursor-pointer transition-colors"
            style={{ color: 'var(--color-on-surface-variant)' }}
            aria-label="Geri dön"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="font-label text-sm font-medium">Geri Dön</span>
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 rounded-lg font-label text-sm font-semibold cursor-pointer transition-colors"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-8 py-2 rounded-lg font-label text-sm font-bold shadow-lg cursor-pointer transition-all"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                boxShadow: '0 4px 16px color-mix(in srgb, var(--color-primary) 10%, transparent)',
              }}
            >
              Kaydet
            </button>
          </div>
        </div>

        {/* Form Canvas */}
        <div className="space-y-12">
          {/* Title Input */}
          <div className="space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Not Başlığı..."
              className="w-full bg-transparent border-none p-0 text-4xl md:text-6xl font-headline font-extrabold tracking-tight focus:ring-0 focus:outline-none"
              style={{ color: 'var(--color-on-surface)' }}
              aria-label="Not başlığı"
            />
            {/* Date + Category Row */}
            <div
              className="flex flex-wrap items-center gap-4 py-2"
              style={{
                borderTop: '1px solid color-mix(in srgb, var(--color-outline-variant) 15%, transparent)',
                borderBottom: '1px solid color-mix(in srgb, var(--color-outline-variant) 15%, transparent)',
              }}
            >
              <div
                className="flex items-center gap-2 px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--color-surface-container-low)',
                  color: 'var(--color-on-surface-variant)',
                }}
              >
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                <span className="text-xs font-label">
                  {isEditing ? formatDateTurkish(note.updatedAt) : formatDateTurkish(new Date().toISOString())}
                </span>
              </div>
              <div
                className="h-4 w-px"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-outline-variant) 30%, transparent)' }}
              />
              <div className="flex items-center gap-3">
                <span
                  className="text-xs font-label uppercase tracking-widest font-bold"
                  style={{ color: 'var(--color-on-surface-variant)' }}
                >
                  Kategori:
                </span>
                <div className="flex gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className="px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                      style={{
                        backgroundColor: categoryContainerColors[cat.value],
                        color: categoryTextColors[cat.value],
                        opacity: category === cat.value ? 1 : 0.6,
                        boxShadow: category === cat.value ? `0 0 0 2px ${categoryRingColors[cat.value]}` : 'none',
                      }}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Formatting Toolbar + Editor */}
          <div className="relative group">
            {/* Formatting Toolbar */}
            <div
              className="flex items-center gap-1 mb-6 p-1.5 rounded-xl w-fit"
              style={{
                backgroundColor: 'var(--color-surface-container-low)',
                border: '1px solid color-mix(in srgb, var(--color-outline-variant) 10%, transparent)',
              }}
            >
              {FORMAT_TOOLS.map(tool => (
                <button
                  key={tool.action}
                  type="button"
                  onClick={() => handleFormatClick(tool.action)}
                  className="p-2 rounded-lg transition-colors cursor-pointer"
                  style={{ color: 'var(--color-on-surface-variant)' }}
                  aria-label={tool.label}
                  title={tool.label}
                >
                  <span className="material-symbols-outlined">{tool.icon}</span>
                </button>
              ))}
              <div
                className="w-px h-6 mx-1"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-outline-variant) 20%, transparent)' }}
              />
              {LIST_TOOLS.map(tool => (
                <button
                  key={tool.action}
                  type="button"
                  onClick={() => handleFormatClick(tool.action)}
                  className="p-2 rounded-lg transition-colors cursor-pointer"
                  style={{ color: 'var(--color-on-surface-variant)' }}
                  aria-label={tool.label}
                  title={tool.label}
                >
                  <span className="material-symbols-outlined">{tool.icon}</span>
                </button>
              ))}
              <div
                className="w-px h-6 mx-1"
                style={{ backgroundColor: 'color-mix(in srgb, var(--color-outline-variant) 20%, transparent)' }}
              />
              <button
                type="button"
                className="p-2 rounded-lg transition-colors cursor-pointer"
                style={{ color: 'var(--color-on-surface-variant)' }}
                aria-label="Görsel ekle"
                title="Görsel ekle"
              >
                <span className="material-symbols-outlined">image</span>
              </button>
              <button
                type="button"
                className="p-2 rounded-lg transition-colors cursor-pointer"
                style={{ color: 'var(--color-on-surface-variant)' }}
                aria-label="Bağlantı ekle"
                title="Bağlantı ekle"
              >
                <span className="material-symbols-outlined">link</span>
              </button>
            </div>

            {/* Editor Area */}
            <div
              className="min-h-[400px] w-full rounded-3xl p-8 transition-all"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--color-surface-container-low) 30%, transparent)',
                border: '1px solid color-mix(in srgb, var(--color-outline-variant) 5%, transparent)',
              }}
            >
              <textarea
                ref={textareaRef}
                value={content}
                onChange={handleContentChange}
                placeholder="Düşüncelerinizi buraya yazın..."
                rows={16}
                className="w-full min-h-[400px] bg-transparent border-none p-0 text-lg leading-relaxed resize-none font-body focus:ring-0 focus:outline-none"
                style={{ color: 'var(--color-on-surface)' }}
                aria-label="Not içeriği"
              />
            </div>

            {/* Floating Side Actions */}
            <div className="hidden lg:flex flex-col gap-4 absolute -right-16 top-24">
              <button
                type="button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer"
                style={{
                  backgroundColor: 'var(--color-surface-container-high)',
                  color: 'var(--color-on-surface-variant)',
                }}
                title="Dosya Ekle"
                aria-label="Dosya ekle"
              >
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <button
                type="button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer"
                style={{
                  backgroundColor: 'var(--color-surface-container-high)',
                  color: 'var(--color-on-surface-variant)',
                }}
                title="Hatırlatıcı"
                aria-label="Hatırlatıcı ekle"
              >
                <span className="material-symbols-outlined">alarm</span>
              </button>
              <button
                type="button"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer"
                style={{
                  backgroundColor: 'var(--color-surface-container-high)',
                  color: 'var(--color-on-surface-variant)',
                }}
                title="Etiketle"
                aria-label="Etiket ekle"
              >
                <span className="material-symbols-outlined">label</span>
              </button>
            </div>
          </div>

          {/* Bottom Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
            {/* Permissions Card */}
            <div
              className="p-6 rounded-2xl transition-colors group"
              style={{ backgroundColor: 'var(--color-surface-container-high)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--color-tertiary) 10%, transparent)',
                    color: 'var(--color-tertiary)',
                  }}
                >
                  <span className="material-symbols-outlined text-sm">visibility</span>
                </div>
                <h4 className="font-headline font-bold text-sm" style={{ color: 'var(--color-on-surface)' }}>
                  Erişim İzinleri
                </h4>
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--color-on-surface-variant)' }}>
                Bu not şu anda yalnızca sizin tarafınızdan görülebilir. Paylaşmak için bir yöntem seçin.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                  style={{ color: 'var(--color-tertiary)' }}
                >
                  Ortak Çalışan Ekle
                </button>
              </div>
            </div>

            {/* AI Help Card */}
            <div
              className="p-6 rounded-2xl transition-colors group"
              style={{ backgroundColor: 'var(--color-surface-container-high)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--color-primary) 10%, transparent)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                </div>
                <h4 className="font-headline font-bold text-sm" style={{ color: 'var(--color-on-surface)' }}>
                  Yapay Zeka Yardımı
                </h4>
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--color-on-surface-variant)' }}>
                Yazınızı özetleyebilir veya anahtar noktaları çıkarabilirim.
              </p>
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest)',
                  color: 'var(--color-primary-dim)',
                  borderColor: 'color-mix(in srgb, var(--color-outline-variant) 20%, transparent)',
                }}
              >
                <span className="material-symbols-outlined text-xs">magic_button</span>
                ÖZET OLUŞTUR
              </button>
            </div>
          </div>
        </div>
      </form>
    </main>
  )
}
