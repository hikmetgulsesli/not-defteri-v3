import { useState } from 'react'
import { exportNotes, clearAllNotes, importNotesFromJson } from '../store/notesStore'

interface SettingsProps {
  onBack: () => void
  isDark?: boolean
  onThemeChange?: (isDark: boolean) => void
}

export function Settings({ onBack, isDark = true, onThemeChange }: SettingsProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [importError, setImportError] = useState('')

  const handleExport = () => {
    const json = exportNotes()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `not-defteri-archive-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const json = ev.target?.result as string
        const parsed = JSON.parse(json)
        if (!parsed.notes || !Array.isArray(parsed.notes)) {
          setImportError('Geçersiz dosya biçimi. Lütfen dışa aktarılan bir JSON dosyası seçin.')
          return
        }
        setImportError('')
        importNotesFromJson(json)
        alert('Veriler başarıyla içe aktarıldı!')
      } catch {
        setImportError('Dosya okunamadı. Lütfen geçerli bir JSON dosyası seçin.')
      }
    }
    reader.readAsText(file)
  }

  const handleClearHistory = () => {
    clearAllNotes()
    setShowClearConfirm(false)
  }

  const handleBackClick = () => {
    onBack()
  }

  return (
    <div className="max-w-5xl mx-auto p-12">
      {/* Page Header */}
      <div className="mb-12 flex items-center gap-4">
        <button
          onClick={handleBackClick}
          className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all hover:bg-surface-container-high"
          style={{ color: 'var(--color-on-surface-variant)' }}
          aria-label="Geri dön"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-5xl font-extrabold tracking-tight font-headline mb-2" style={{ color: 'var(--color-on-surface)' }}>
          Ayarlar
        </h2>
        <p className="text-lg" style={{ color: 'var(--color-on-surface-variant)' }}>
          Dijital çalışma alanınızı kişiselleştirin ve verilerinizi yönetin.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="md:col-span-7 space-y-8">
          {/* Theme Selection */}
          <section
            className="rounded-2xl p-8 transition-all"
            style={{ backgroundColor: 'var(--color-surface-container-low)' }}
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold font-headline" style={{ color: 'var(--color-on-surface)' }}>
                  Tema Seçimi
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-on-surface-variant)' }}>
                  Nocturnal Editor'un görünümünü değiştirin.
                </p>
              </div>
              <span className="material-symbols-outlined text-tertiary" style={{ color: 'var(--color-tertiary)' }}>palette</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => onThemeChange?.(false)}
                className="group relative flex flex-col gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer"
                style={{
                  borderColor: !isDark ? 'var(--color-tertiary)' : 'color-mix(in srgb, var(--color-outline-variant) 20%, transparent)',
                }}
              >
                <div className="w-full h-24 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                  <div className="w-3/4 h-2 bg-slate-200 rounded mb-2" />
                  <div className="w-1/2 h-2 bg-slate-200 rounded" />
                </div>
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-semibold">Açık Tema</span>
                  <div
                    className="w-5 h-5 rounded-full border-2"
                    style={{ borderColor: 'var(--color-outline-variant)' }}
                  />
                </div>
              </button>
              <button
                onClick={() => onThemeChange?.(true)}
                className="group relative flex flex-col gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer"
                style={{
                  borderColor: isDark ? 'var(--color-tertiary)' : 'color-mix(in srgb, var(--color-outline-variant) 20%, transparent)',
                  backgroundColor: 'var(--color-surface-container-high)',
                }}
              >
                <div
                  className="w-full h-24 rounded-lg p-3 overflow-hidden"
                  style={{ backgroundColor: '#0f172a' }}
                >
                  <div className="w-3/4 h-2 bg-slate-800 rounded mb-2" />
                  <div className="w-1/2 h-2 bg-slate-800 rounded" />
                </div>
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-semibold">Koyu Tema</span>
                  <div
                    className="w-5 h-5 rounded-full border-4"
                    style={{ backgroundColor: 'var(--color-on-tertiary)', borderColor: 'var(--color-tertiary)' }}
                  />
                </div>
              </button>
            </div>
          </section>

          {/* Category Management */}
          <section
            className="rounded-2xl p-8"
            style={{ backgroundColor: 'var(--color-surface-container-low)' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-headline" style={{ color: 'var(--color-on-surface)' }}>
                Kategori Yönetimi
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full border"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--color-tertiary-container) 20%, transparent)',
                  color: 'var(--color-tertiary)',
                  borderColor: 'color-mix(in srgb, var(--color-tertiary) 20%, transparent)',
                }}
              >
                <span className="material-symbols-outlined text-sm">work</span>
                <span className="text-sm font-medium">İş</span>
              </div>
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full border"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--color-secondary-container) 20%, transparent)',
                  color: 'var(--color-secondary)',
                  borderColor: 'color-mix(in srgb, var(--color-secondary) 20%, transparent)',
                }}
              >
                <span className="material-symbols-outlined text-sm">person</span>
                <span className="text-sm font-medium">Kişisel</span>
              </div>
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full border"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--color-primary-container) 20%, transparent)',
                  color: 'var(--color-on-primary-container)',
                  borderColor: 'color-mix(in srgb, var(--color-primary-container) 40%, transparent)',
                }}
              >
                <span className="material-symbols-outlined text-sm">shopping_cart</span>
                <span className="text-sm font-medium">Alışveriş</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="md:col-span-5 space-y-8">
          {/* Data & Security */}
          <section
            className="rounded-2xl p-8 flex flex-col gap-6"
            style={{ backgroundColor: 'var(--color-surface-container-low)' }}
          >
            <h3 className="text-xl font-bold font-headline" style={{ color: 'var(--color-on-surface)' }}>
              Veri ve Güvenlik
            </h3>
            <div className="space-y-4">
              <button
                onClick={handleExport}
                className="w-full flex items-center justify-between p-4 rounded-xl transition-all group cursor-pointer"
                style={{ backgroundColor: 'var(--color-surface-container-high)' }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: 'color-mix(in srgb, var(--color-primary) 10%, transparent)', color: 'var(--color-primary)' }}
                  >
                    <span className="material-symbols-outlined">download</span>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm" style={{ color: 'var(--color-on-surface)' }}>Verileri Dışa Aktar</p>
                    <p className="text-xs" style={{ color: 'var(--color-on-surface-variant)' }}>JSON formatında indir</p>
                  </div>
                </div>
                <span className="material-symbols-outlined" style={{ color: 'var(--color-on-surface-variant)' }}>chevron_right</span>
              </button>

              <label className="w-full flex items-center justify-between p-4 rounded-xl transition-all group cursor-pointer"
                    style={{ backgroundColor: 'var(--color-surface-container-high)' }}>
                <div className="flex items-center gap-4">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: 'color-mix(in srgb, var(--color-tertiary) 10%, transparent)', color: 'var(--color-tertiary)' }}
                  >
                    <span className="material-symbols-outlined">upload</span>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm" style={{ color: 'var(--color-on-surface)' }}>Verileri İçe Aktar</p>
                    <p className="text-xs" style={{ color: 'var(--color-on-surface-variant)' }}>Mevcut JSON dosyasını yükle</p>
                  </div>
                </div>
                <span className="material-symbols-outlined" style={{ color: 'var(--color-on-surface-variant)' }}>chevron_right</span>
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>

              {importError && (
                <p className="text-xs px-4" style={{ color: 'var(--color-error)' }}>{importError}</p>
              )}
            </div>

            <div
              className="pt-6"
              style={{ borderTop: '1px solid color-mix(in srgb, var(--color-outline-variant) 10%, transparent)' }}
            >
              {showClearConfirm ? (
                <div className="flex flex-col gap-3">
                  <p className="text-sm" style={{ color: 'var(--color-error)' }}>Tüm notlar silinecek. Emin misiniz?</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowClearConfirm(false)}
                      className="flex-1 py-2 px-4 rounded-lg text-sm font-semibold cursor-pointer transition-all"
                      style={{ color: 'var(--color-on-surface-variant)' }}
                    >
                      Vazgeç
                    </button>
                    <button
                      onClick={handleClearHistory}
                      className="flex-1 py-2 px-4 rounded-lg text-sm font-semibold cursor-pointer transition-all"
                      style={{ backgroundColor: 'var(--color-error)', color: 'var(--color-on-error)' }}
                    >
                      Evet, Sil
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer"
                  style={{ color: 'var(--color-error)' }}
                >
                  <span className="material-symbols-outlined">delete_sweep</span>
                  <div className="text-left">
                    <p className="font-semibold text-sm">Geçmişi Temizle</p>
                    <p className="text-xs" style={{ color: 'var(--color-error)' }}>Tüm notları siler</p>
                  </div>
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
