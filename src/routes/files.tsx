import { createFileRoute } from '@tanstack/react-router'
import Page from '@/features/files/FilesPage'
export const Route = createFileRoute('/files')({
  head: () => ({ meta: [{ title: 'File Manager · Student Hub' }, { name: 'description', content: 'File Manager di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:title', content: 'File Manager · Student Hub' }, { property: 'og:description', content: 'File Manager di Student Hub: kelola aktivitas akademik dan progres belajarmu, tersimpan lokal.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Page,
})
