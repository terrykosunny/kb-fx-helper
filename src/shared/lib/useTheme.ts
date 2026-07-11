import { useEffect, useState } from 'react'

const STORAGE_KEY = 'kb-fx-theme'

export type ThemeMode = 'light' | 'dark'

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark')
  window.localStorage.setItem(STORAGE_KEY, mode)
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => readInitialTheme())

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return {
    theme,
    toggleTheme: () => {
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
    },
  }
}
