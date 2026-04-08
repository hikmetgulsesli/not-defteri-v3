import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App, { exportThemeData, importThemeData } from './App'

const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    removeItem: vi.fn((key: string) => { delete store[key] }),
    clear: vi.fn(() => { store = {} })
  }
})()

Object.defineProperty(window, 'localStorage', { value: localStorageMock })
Object.defineProperty(window, 'confirm', vi.fn(() => true))

describe('Ayarlar Export/Import', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('exportThemeData', () => {
    it('theme ve language verisini disari aktarir', () => {
      const result = exportThemeData('dark', 'tr')
      const parsed = JSON.parse(result)
      expect(parsed.theme).toBe('dark')
      expect(parsed.language).toBe('tr')
      expect(parsed.exportedAt).toBeDefined()
    })

    it('JSON formatinda validasyon yapilabilir cikti verir', () => {
      const result = exportThemeData('light', 'en')
      expect(() => JSON.parse(result)).not.toThrow()
      const parsed = JSON.parse(result)
      expect(parsed.theme).toBe('light')
      expect(parsed.language).toBe('en')
    })
  })

  describe('importThemeData', () => {
    it('valid JSON verisini parse eder', () => {
      const json = JSON.stringify({ theme: 'dark', language: 'tr' })
      const result = importThemeData(json)
      expect(result).toEqual({ theme: 'dark', language: 'tr' })
    })

    it('gecerli olmayan JSON\'da null dondurur', () => {
      expect(importThemeData('not valid json')).toBeNull()
      expect(importThemeData('')).toBeNull()
      expect(importThemeData('{}')).toBeNull()
    })

    it('eksik alanlarda null dondurur', () => {
      expect(importThemeData(JSON.stringify({ theme: 'dark' }))).toBeNull()
      expect(importThemeData(JSON.stringify({ language: 'tr' }))).toBeNull()
    })
  })

  describe('App Settings Page', () => {
    it('ayarlar sayfasina gecer', () => {
      render(<App />)
      const settingsBtn = screen.getByRole('button', { name: /ayarlar/i })
      fireEvent.click(settingsBtn)
      expect(screen.getByText(/gorunum/i)).toBeDefined()
    })

    it('tema toggle calisir', () => {
      render(<App />)
      const settingsBtn = screen.getByRole('button', { name: /ayarlar/i })
      fireEvent.click(settingsBtn)
      const koyuBtn = screen.getByText('Koyu')
      fireEvent.click(koyuBtn)
      expect(localStorageMock.setItem).toHaveBeenCalledWith('not-defteri-theme', expect.any(String))
    })

    it('dil degistiginde localStorage güncellenir', () => {
      render(<App />)
      const settingsBtn = screen.getByRole('button', { name: /ayarlar/i })
      fireEvent.click(settingsBtn)
      const englishBtn = screen.getByText('English')
      fireEvent.click(englishBtn)
      expect(localStorageMock.setItem).toHaveBeenCalledWith('not-defteri-language', 'en')
    })

    it('export butonu varligini kontrol eder', () => {
      render(<App />)
      const settingsBtn = screen.getByRole('button', { name: /ayarlar/i })
      fireEvent.click(settingsBtn)
      const exportBtn = screen.getByText(/veri disari aktar/i)
      expect(exportBtn).toBeDefined()
    })

    it('import butonu varligini kontrol eder', () => {
      render(<App />)
      const settingsBtn = screen.getByRole('button', { name: /ayarlar/i })
      fireEvent.click(settingsBtn)
      const importLabel = document.querySelector('label')
      expect(importLabel).toBeDefined()
    })

    it('clear all butonu varligini kontrol eder', () => {
      render(<App />)
      const settingsBtn = screen.getByRole('button', { name: /ayarlar/i })
      fireEvent.click(settingsBtn)
      const clearBtn = screen.getByText(/tum verileri temizle/i)
      expect(clearBtn).toBeDefined()
    })
  })

  describe('Notes List', () => {
    it('uygulama basligini gosterir', () => {
      render(<App />)
      expect(screen.getByText('Not Defteri')).toBeDefined()
    })

    it('yeni not olusturma butonu vardir', () => {
      render(<App />)
      const newNoteBtn = screen.getByRole('button', { name: /yeni not/i })
      expect(newNoteBtn).toBeDefined()
    })

    it('bos durum mesajini gosterir', () => {
      render(<App />)
      expect(screen.getByText(/henuz not yok/i)).toBeDefined()
    })
  })
})
