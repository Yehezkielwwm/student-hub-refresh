import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/settings/SettingsPage'
export const Route = createFileRoute('/settings')({
  head: () => ({ meta: [{ title: 'Settings · Student Hub' }, { name: 'description', content: 'Settings di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Settings · Student Hub' }, { property: 'og:description', content: 'Settings di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
