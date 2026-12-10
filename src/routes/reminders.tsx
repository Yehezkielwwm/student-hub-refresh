import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/reminders/RemindersPage'
export const Route = createFileRoute('/reminders')({
  head: () => ({ meta: [{ title: 'Reminders · Student Hub' }, { name: 'description', content: 'Reminders di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Reminders · Student Hub' }, { property: 'og:description', content: 'Reminders di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
