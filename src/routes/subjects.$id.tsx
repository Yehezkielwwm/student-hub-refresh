import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/subjects/SubjectDetailPage'
export const Route = createFileRoute('/subjects/$id')({
  head: () => ({ meta: [{ title: 'Subject Details · Student Hub' }, { name: 'description', content: 'Subject Details di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Subject Details · Student Hub' }, { property: 'og:description', content: 'Subject Details di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
