import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/subjects/SubjectsPage'
export const Route = createFileRoute('/subjects/')({
  head: () => ({ meta: [{ title: 'My Subjects · Student Hub' }, { name: 'description', content: 'My Subjects di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'My Subjects · Student Hub' }, { property: 'og:description', content: 'My Subjects di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
