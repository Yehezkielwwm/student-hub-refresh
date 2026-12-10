import { Plus, Swords, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/StudentButton'
import { PixelSprite } from '@/components/ui/PixelSprite'
import { useProfile } from '@/hooks/useProfile'
export function StudyBanner({ name, onNewQuest }: { name: string; onNewQuest: () => void }) {
 const profile = useProfile()
 return <section className="study-banner relative -mx-4 -mt-6 overflow-hidden px-4 py-8 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
  <div className="relative z-10 max-w-lg"><p className="pixel-font mb-3 flex items-center gap-2 text-xs text-accent"><Swords className="h-4 w-4" /> A NEW DAY. A NEW QUEST.</p><h1 className="text-3xl leading-snug text-ink">Student Hub</h1><p className="mt-3 text-base font-bold text-ink">Siap naik level, {name}?</p><p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">Mulai petualangan belajarmu. Selesaikan quest, kumpulkan XP, dan buat hari ini berarti.</p><Button className="mt-5" icon={<Plus className="h-4 w-4" />} onClick={onNewQuest}>Quest baru</Button></div>
  <div className="absolute bottom-0 right-3 hidden h-full w-[38%] items-end justify-center md:flex" aria-hidden="true"><svg viewBox="0 0 260 200" className="absolute bottom-0 w-full text-accent" shapeRendering="crispEdges"><path d="M0 170h20v-10h30v-15h25v15h40v-20h20v20h30v-30h35v15h25v15h35v40H0z" fill="currentColor" opacity=".15"/><path d="M185 70h30v60h-30zM175 55h50v25h-50zM195 35h10v25h-10zM20 105h45v45H20zM15 95h55v15H15z" fill="currentColor" opacity=".2"/><path d="M0 180h260v20H0z" fill="currentColor" opacity=".35"/></svg><PixelSprite avatarId={profile?.avatarId} className="relative mb-4 h-40 w-40" /><Sparkles className="absolute right-10 top-8 h-6 w-6 text-warning" /></div>
 </section>
}
