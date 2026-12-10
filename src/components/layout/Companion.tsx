import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db'
import { useProfile } from '@/hooks/useProfile'
import { useClock } from '@/hooks/useClock'
import { PixelSprite, AVATARS } from '@/components/ui/PixelSprite'
import { Button } from '@/components/ui/StudentButton'
import { setCompanion } from '@/services/profile'
export function Companion() {
  const profile = useProfile()
  const tasks = useLiveQuery(() => db.assignments.toArray(), []) ?? []
  const { parts } = useClock()
  const active = tasks.filter(t => t.status !== 'completed')
  const overdue = active.some(t => `${t.dueDate}T${t.dueTime}` < `${parts.dateISO}T${String(parts.hour).padStart(2,'0')}:${String(parts.minute).padStart(2,'0')}`)
  const message = overdue ? 'Waspada! Ada quest yang melewati batas waktu!' : active.some(t => t.dueDate === parts.dateISO) ? 'Fokus! Selesaikan quest hari ini untuk menjaga streak.' : active.length === 0 ? 'Area aman! Waktunya istirahat atau tingkatkan levelmu.' : 'Satu quest lagi, satu langkah menuju level berikutnya!'
  return <div className="mx-3 mb-5 border-t-2 border-border pt-4"><p className="pixel-font text-[10px] text-muted">YOUR COMPANION</p><div className="mt-3 flex items-center gap-2"><PixelSprite avatarId={profile?.avatarId} className="h-14 w-14 shrink-0" /><p className="text-[11px] leading-relaxed text-ink">{message}</p></div><div className="mt-3 flex justify-between gap-2">{AVATARS.map(a => <Button key={a.id} size="icon-sm" variant={profile?.avatarId === a.id ? 'soft' : 'ghost'} aria-label={`Pilih ${a.name}`} title={a.name} onClick={() => void setCompanion(a.id)}><PixelSprite avatarId={a.id} className="h-7 w-7" /></Button>)}</div></div>
}
