import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/assignments/AssignmentsPage'
export const Route = createFileRoute('/assignments')({
  head: () => ({ meta: [{ title: 'Quest Log · Student Hub' }, { name: 'description', content: 'Quest Log di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'Quest Log · Student Hub' }, { property: 'og:description', content: 'Quest Log di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
