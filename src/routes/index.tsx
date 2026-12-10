import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/dashboard/DashboardPage'
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Overview · Student Hub' }, { name: 'description', content: 'Overview di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Overview · Student Hub' }, { property: 'og:description', content: 'Overview di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
