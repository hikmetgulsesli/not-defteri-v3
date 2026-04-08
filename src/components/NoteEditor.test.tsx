import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoteEditor } from './NoteEditor'
import type { Note } from '../store/notesStore'

const mockNote: Note = {
  id: 'test123',
  title: 'Toplantı Notları',
  content: 'Elif Yılmaz ile yapılan haftalık değerlendirme toplantısı notları',
  category: 'is',
  createdAt: '2024-05-24T10:00:00.000Z',
  updatedAt: '2024-05-24T14:02:45.012Z',
}

function renderNoteEditor(overrides: Partial<Parameters<typeof NoteEditor>[0]> = {}) {
  const onSave = vi.fn()
  const onCancel = vi.fn()
  const onBack = vi.fn()

  const result = render(
    <NoteEditor
      note={null}
      onSave={onSave}
      onCancel={onCancel}
      onBack={onBack}
      {...overrides}
    />
  )

  return { ...result, onSave, onCancel, onBack }
}

describe('NoteEditor - Create Mode', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders create mode with empty fields', () => {
    renderNoteEditor()
    expect(screen.getByPlaceholderText('Not Başlığı...')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')).toBeInTheDocument()
    expect(screen.getByText('Kaydet')).toBeInTheDocument()
    expect(screen.getByText('İptal')).toBeInTheDocument()
    expect(screen.getByText('Geri Dön')).toBeInTheDocument()
  })

  it('shows all category buttons with correct labels', () => {
    renderNoteEditor()
    expect(screen.getByText('İş')).toBeInTheDocument()
    expect(screen.getByText('Kişisel')).toBeInTheDocument()
    expect(screen.getByText('Alışveriş')).toBeInTheDocument()
  })

  it('selects İş category by default', () => {
    renderNoteEditor()
    const isButton = screen.getByText('İş')
    // The İş button should be fully opaque (opacity 1) when selected
    expect(isButton.closest('button')).toHaveStyle({ opacity: '1' })
  })

  it('allows typing in the title field', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    const titleInput = screen.getByPlaceholderText('Not Başlığı...')
    await user.type(titleInput, 'Yeni Fikir')
    expect(titleInput).toHaveValue('Yeni Fikir')
  })

  it('allows typing in the content field', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.type(contentArea, 'Bu bir test notudur.')
    expect(contentArea).toHaveValue('Bu bir test notudur.')
  })

  it('allows switching categories', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    const kisiselButton = screen.getByText('Kişisel')
    await user.click(kisiselButton)
    // After clicking, Kişisel should have full opacity
    expect(kisiselButton.closest('button')).toHaveStyle({ opacity: '1' })
  })

  it('calls onSave with correct data when form is submitted', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor()
    
    const titleInput = screen.getByPlaceholderText('Not Başlığı...')
    await user.type(titleInput, 'Proje Planı')
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.type(contentArea, 'Ahmet Kaya ile işbirliği projesi')
    
    const saveButton = screen.getByText('Kaydet')
    await user.click(saveButton)
    
    expect(onSave).toHaveBeenCalledTimes(1)
    expect(onSave).toHaveBeenCalledWith(
      'Proje Planı',
      'Ahmet Kaya ile işbirliği projesi',
      'is'
    )
  })

  it('does not save when title is empty', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor()
    
    const saveButton = screen.getByText('Kaydet')
    await user.click(saveButton)
    
    expect(onSave).not.toHaveBeenCalled()
  })

  it('calls onCancel when cancel button is clicked', async () => {
    const user = userEvent.setup()
    const { onCancel } = renderNoteEditor()
    
    await user.click(screen.getByText('İptal'))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('calls onBack when back button is clicked', async () => {
    const user = userEvent.setup()
    const { onBack } = renderNoteEditor()
    
    await user.click(screen.getByText('Geri Dön'))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('shows current date in the date display', () => {
    renderNoteEditor()
    // Should show a date with Turkish format (e.g., "9 Nisan 2026")
    const dateElements = screen.getAllByText(/\d+.*2026/)
    expect(dateElements.length).toBeGreaterThan(0)
  })

  it('renders formatting toolbar buttons', () => {
    renderNoteEditor()
    expect(screen.getByLabelText('Kalın')).toBeInTheDocument()
    expect(screen.getByLabelText('İtalik')).toBeInTheDocument()
    expect(screen.getByLabelText('Altı Çizili')).toBeInTheDocument()
    expect(screen.getByLabelText('Madde İşaretli Liste')).toBeInTheDocument()
    expect(screen.getByLabelText('Numaralı Liste')).toBeInTheDocument()
    expect(screen.getByLabelText('Görsel ekle')).toBeInTheDocument()
    expect(screen.getByLabelText('Bağlantı ekle')).toBeInTheDocument()
  })

  it('renders floating action buttons', () => {
    renderNoteEditor()
    expect(screen.getByLabelText('Dosya ekle')).toBeInTheDocument()
    expect(screen.getByLabelText('Hatırlatıcı ekle')).toBeInTheDocument()
    expect(screen.getByLabelText('Etiket ekle')).toBeInTheDocument()
  })

  it('renders bottom metadata cards', () => {
    renderNoteEditor()
    expect(screen.getByText('Erişim İzinleri')).toBeInTheDocument()
    expect(screen.getByText('Yapay Zeka Yardımı')).toBeInTheDocument()
    expect(screen.getByText('Ortak Çalışan Ekle')).toBeInTheDocument()
    expect(screen.getByText('ÖZET OLUŞTUR')).toBeInTheDocument()
  })
})

describe('NoteEditor - Edit Mode', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('populates fields with existing note data', () => {
    renderNoteEditor({ note: mockNote })
    const titleInput = screen.getByPlaceholderText('Not Başlığı...') as HTMLInputElement
    expect(titleInput.value).toBe('Toplantı Notları')
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...') as HTMLTextAreaElement
    expect(contentArea.value).toBe('Elif Yılmaz ile yapılan haftalık değerlendirme toplantısı notları')
  })

  it('selects the note category', () => {
    renderNoteEditor({ note: mockNote })
    const isButton = screen.getByText('İş')
    expect(isButton.closest('button')).toHaveStyle({ opacity: '1' })
  })

  it('shows note update date in Turkish format', () => {
    renderNoteEditor({ note: mockNote })
    // Date should be formatted from mockNote.updatedAt
    expect(screen.getByText('24 Mayıs 2024')).toBeInTheDocument()
  })

  it('calls onSave with updated data', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor({ note: mockNote })
    
    const titleInput = screen.getByPlaceholderText('Not Başlığı...')
    await user.clear(titleInput)
    await user.type(titleInput, 'Güncellenmiş Not')
    
    await user.click(screen.getByText('Kaydet'))
    
    expect(onSave).toHaveBeenCalledWith(
      'Güncellenmiş Not',
      mockNote.content,
      'is'
    )
  })

  it('can change category of existing note', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor({ note: mockNote })
    
    await user.click(screen.getByText('Alışveriş'))
    await user.click(screen.getByText('Kaydet'))
    
    expect(onSave).toHaveBeenCalledWith(
      mockNote.title,
      mockNote.content,
      'alisveris'
    )
  })

  it('can edit content of existing note', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor({ note: mockNote })
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.clear(contentArea)
    await user.type(contentArea, 'Güncellenmiş içerik')
    
    await user.click(screen.getByText('Kaydet'))
    
    expect(onSave).toHaveBeenCalledWith(
      mockNote.title,
      'Güncellenmiş içerik',
      'is'
    )
  })
})

describe('NoteEditor - Formatting', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('applies bold formatting to selected text', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.type(contentArea, 'Merhaba Dunya')
    
    // Select "Dunya"
    contentArea.setSelectionRange(8, 14)
    await user.click(screen.getByLabelText('Kalın'))
    
    expect(contentArea).toHaveValue('Merhaba **Dunya**')
  })

  it('applies italic formatting to selected text', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.type(contentArea, 'Elif Yılmaz')
    
    contentArea.setSelectionRange(0, 4)
    await user.click(screen.getByLabelText('İtalik'))
    
    expect(contentArea).toHaveValue('_Elif_ Yılmaz')
  })

  it('applies underline formatting to selected text', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.type(contentArea, 'Ahmet Kaya')
    
    contentArea.setSelectionRange(0, 5)
    await user.click(screen.getByLabelText('Altı Çizili'))
    
    expect(contentArea).toHaveValue('__Ahmet__ Kaya')
  })

  it('applies numbered list formatting', async () => {
    const user = userEvent.setup()
    renderNoteEditor()
    
    const contentArea = screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')
    await user.type(contentArea, 'Elif Yılmaz')
    
    contentArea.setSelectionRange(0, 11)
    await user.click(screen.getByLabelText('Numaralı Liste'))
    
    expect(contentArea).toHaveValue('1. Elif Yılmaz')
  })
})

describe('NoteEditor - Edge Cases', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('trims whitespace from title on save', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor()
    
    const titleInput = screen.getByPlaceholderText('Not Başlığı...')
    await user.type(titleInput, '  Boşluklu Başlık  ')
    
    await user.click(screen.getByText('Kaydet'))
    
    expect(onSave).toHaveBeenCalledWith(
      'Boşluklu Başlık',
      '',
      'is'
    )
  })

  it('handles whitespace-only title as invalid', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor()
    
    const titleInput = screen.getByPlaceholderText('Not Başlığı...')
    await user.type(titleInput, '   ')
    
    await user.click(screen.getByText('Kaydet'))
    
    expect(onSave).not.toHaveBeenCalled()
  })

  it('saves with empty content', async () => {
    const user = userEvent.setup()
    const { onSave } = renderNoteEditor()
    
    const titleInput = screen.getByPlaceholderText('Not Başlığı...')
    await user.type(titleInput, 'Başlıklı Not')
    
    await user.click(screen.getByText('Kaydet'))
    
    expect(onSave).toHaveBeenCalledWith('Başlıklı Not', '', 'is')
  })

  it('handles null note gracefully', () => {
    renderNoteEditor({ note: null })
    expect(screen.getByPlaceholderText('Not Başlığı...')).toHaveValue('')
    expect(screen.getByPlaceholderText('Düşüncelerinizi buraya yazın...')).toHaveValue('')
  })

  it('has accessible labels for all interactive elements', () => {
    renderNoteEditor()
    expect(screen.getByLabelText('Not başlığı')).toBeInTheDocument()
    expect(screen.getByLabelText('Not içeriği')).toBeInTheDocument()
    expect(screen.getByLabelText('Geri dön')).toBeInTheDocument()
  })
})
