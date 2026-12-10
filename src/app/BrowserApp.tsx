import { useEffect, useState } from 'react'
import { Outlet } from '@tanstack/react-router'
import { ThemeProvider } from './ThemeProvider'
import { ClockProvider } from '@/hooks/useClock'
import { ToastViewport } from './ToastViewport'
import { AppShell } from '@/components/layout/AppShell'
import { ensureDatabase } from '@/db'
import { createWelcomeNotification } from '@/db/seed'

export default function BrowserApp() {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => { void ensureDatabase().then(createWelcomeNotification).then(() => setReady(true)).catch(() => setError('Penyimpanan lokal tidak tersedia. Izinkan penyimpanan browser lalu muat ulang.')) }, [])
  if (!ready) return <div className="flex min-h-screen items-center justify-center bg-bg text-ink">{error || 'Menyiapkan Student Hub…'}</div>
  return <ThemeProvider><ClockProvider><AppShell><Outlet /></AppShell><ToastViewport /></ClockProvider></ThemeProvider>
}
