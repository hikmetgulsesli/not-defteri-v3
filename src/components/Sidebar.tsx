import type { Category } from '../store/notesStore'

interface SidebarProps {
  activeCategory: Category | 'all'
  onCategoryChange: (category: Category | 'all') => void
  onNewNote: () => void
  onSettings: () => void
}

const categoryIcons: Record<Category | 'all', string> = {
  all: 'grid_view',
  is: 'work',
  kisisel: 'person',
  alisveris: 'shopping_cart',
}

const categoryLabels: Record<Category | 'all', string> = {
  all: 'Tümü',
  is: 'İş',
  kisisel: 'Kişisel',
  alisveris: 'Alışveriş',
}

export function Sidebar({ activeCategory, onCategoryChange, onNewNote, onSettings }: SidebarProps) {
  const categories: (Category | 'all')[] = ['is', 'kisisel', 'alisveris']

  return (
    <aside className="h-screen w-64 flex-col fixed left-0 top-0 bg-surface flex flex-col p-6 gap-8 font-headline z-50"
           style={{ backgroundColor: 'var(--color-surface)' }}>
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-tertiary to-surface-container-highest flex items-center justify-center shadow-xl"
             style={{ background: 'linear-gradient(135deg, var(--color-tertiary), var(--color-surface-container-highest))' }}>
          <span className="material-symbols-outlined text-surface" style={{ color: 'var(--color-surface)', fontVariationSettings: "'FILL' 1" }}>edit_note</span>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-primary-fixed">Nocturnal Editor</h1>
          <p className="text-xs" style={{ color: 'var(--color-secondary-dim)' }}>Dijital Arşiv</p>
        </div>
      </div>

      {/* New Note Button */}
      <button
        onClick={onNewNote}
        className="w-full py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
        style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)' }}
      >
        <span className="material-symbols-outlined">add</span>
        Yeni Not Oluştur
      </button>

      {/* Category Navigation */}
      <nav className="flex flex-col gap-2 flex-grow">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 font-semibold text-sm cursor-pointer"
            style={{
              backgroundColor: activeCategory === cat ? 'color-mix(in srgb, var(--color-primary) 5%, transparent)' : 'transparent',
              color: activeCategory === cat ? 'var(--color-primary)' : 'var(--color-secondary-dim)',
              borderRight: activeCategory === cat ? '2px solid var(--color-tertiary)' : '2px solid transparent',
            }}
          >
            <span className="material-symbols-outlined"
                  style={{ fontVariationSettings: activeCategory === cat ? "'FILL' 1" : "'FILL' 0" }}>
              {categoryIcons[cat]}
            </span>
            <span>{categoryLabels[cat]}</span>
          </button>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-2 mt-auto pt-6"
           style={{ borderTop: '1px solid color-mix(in srgb, var(--color-outline-variant) 10%, transparent)' }}>
        <button
          onClick={onSettings}
          className="flex items-center gap-3 px-4 py-2 rounded-lg transition-colors cursor-pointer"
          style={{ color: 'var(--color-secondary-dim)' }}
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm font-medium">Ayarlar</span>
        </button>
      </div>
    </aside>
  )
}
