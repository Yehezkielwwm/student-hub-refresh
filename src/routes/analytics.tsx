import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/analytics/AnalyticsPage'
export const Route = createFileRoute('/analytics')({
  head: () => ({ meta: [{ title: 'Analytics · Student Hub' }, { name: 'description', content: 'Analytics di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Analytics · Student Hub' }, { property: 'og:description', content: 'Analytics di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
