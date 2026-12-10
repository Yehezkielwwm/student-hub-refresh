import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/schedule/SchedulePage'
export const Route = createFileRoute('/schedule')({
  head: () => ({ meta: [{ title: 'Schedule · Student Hub' }, { name: 'description', content: 'Schedule di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Schedule · Student Hub' }, { property: 'og:description', content: 'Schedule di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
