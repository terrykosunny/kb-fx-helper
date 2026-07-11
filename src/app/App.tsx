import { DashboardPage } from '@/pages/dashboard'
import { useTheme } from '@/shared/lib'
import { Button } from '@/shared/ui'

export function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app-shell min-h-screen">
      <header className="app-header print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-xs tracking-[0.2em] text-kb-yellow uppercase">
              KB Star Banking
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-white">
              외환도우미
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-white/70">
              환전 · 해외송금 · 거래 기록
            </p>
            <Button
              type="button"
              className="bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
              onClick={toggleTheme}
              aria-label="테마 전환"
            >
              {theme === 'dark' ? '라이트 모드' : '다크 모드'}
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <DashboardPage />
      </main>
    </div>
  )
}
