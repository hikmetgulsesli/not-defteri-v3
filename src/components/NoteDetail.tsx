interface NoteDetailProps {
  onBack: () => void
}

export function NoteDetail({ onBack }: NoteDetailProps) {
  return (
    <main className="ml-64 pt-16 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--color-tertiary) 10%, transparent)',
            filter: 'blur(120px)',
          }}
        />
        <div
          className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--color-surface-container-highest) 30%, transparent)',
            filter: 'blur(120px)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl px-6 py-12">
        <div
          className="p-8 md:p-12 rounded-xl flex flex-col items-center text-center space-y-8"
          style={{
            backgroundColor: 'rgba(10, 24, 57, 0.8)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Error Icon */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full scale-150"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--color-error) 20%, transparent)',
                filter: 'blur(48px)',
              }}
            />
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center relative"
              style={{
                backgroundColor: 'var(--color-surface-container-highest)',
                border: '1px solid color-mix(in srgb, var(--color-error) 20%, transparent)',
              }}
            >
              <span
                className="material-symbols-outlined text-5xl"
                style={{ color: 'var(--color-error)' }}
              >
                error
              </span>
            </div>
          </div>

          {/* Header */}
          <div className="space-y-4">
            <h1
              className="font-headline text-3xl md:text-4xl font-extrabold tracking-tighter"
              style={{ color: 'var(--color-on-surface)' }}
            >
              Bir hata oluştu
            </h1>
            <p
              className="font-body max-w-md mx-auto text-lg leading-relaxed"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              İstediğiniz işlemi şu an gerçekleştiremiyoruz. Lütfen bağlantınızı kontrol edip tekrar deneyin.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 w-full justify-center pt-4">
            <button
              onClick={() => window.location.reload()}
              className="font-label font-semibold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
              }}
            >
              <span className="material-symbols-outlined text-[20px]">refresh</span>
              Tekrar Dene
            </button>
            <button
              onClick={onBack}
              className="font-label font-semibold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-secondary-container)',
                color: 'var(--color-on-secondary-container)',
              }}
            >
              <span className="material-symbols-outlined text-[20px]">support_agent</span>
              Destek Al
            </button>
          </div>

          {/* Footer Link */}
          <div className="pt-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 transition-colors duration-300 cursor-pointer"
              style={{ color: 'var(--color-on-surface-variant)' }}
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span className="font-headline font-bold text-sm tracking-tight">
                The Nocturnal Editor&apos;a Dön
              </span>
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
