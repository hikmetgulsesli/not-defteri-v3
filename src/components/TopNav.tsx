import { useState } from 'react'

interface TopNavProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  isDark?: boolean
}

export function TopNav({ searchQuery, onSearchChange, isDark = true }: TopNavProps) {
  const [focused, setFocused] = useState(false)

  return (
    <header
      className="fixed top-0 right-0 h-16 flex items-center justify-between px-8 z-40"
      style={{
        width: 'calc(100% - 16rem)',
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 80%, transparent)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Search Bar */}
      <div
        className="flex items-center px-4 py-2 rounded-full w-96 transition-all"
        style={{
          backgroundColor: focused ? 'var(--color-surface-container-high)' : 'var(--color-surface-container-low)',
          outline: focused ? '1px solid color-mix(in srgb, var(--color-tertiary) 30%, transparent)' : '1px solid transparent',
        }}
      >
        <span className="material-symbols-outlined text-on-surface-variant text-lg mr-2"
              style={{ color: 'var(--color-on-surface-variant)' }}>search</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Notlarda ara..."
          className="bg-transparent border-none focus:ring-0 text-sm w-full"
          style={{ color: 'var(--color-on-surface)', outline: 'none' }}
          aria-label="Notlarda ara"
        />
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-4">
        <button
          className="p-2 transition-colors cursor-pointer rounded-lg"
          style={{ color: 'var(--color-secondary)' }}
          aria-label="Tema değiştir"
        >
          <span className="material-symbols-outlined">{isDark ? 'dark_mode' : 'light_mode'}</span>
        </button>
        <button
          className="p-2 transition-colors cursor-pointer rounded-lg relative"
          style={{ color: 'var(--color-secondary)' }}
          aria-label="Bildirimler"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span
            className="absolute top-1 right-1 w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--color-tertiary)' }}
          />
        </button>
      </div>
    </header>
  )
}
