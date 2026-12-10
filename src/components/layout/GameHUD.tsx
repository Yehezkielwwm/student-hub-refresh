import { Flame } from 'lucide-react'
import { useProfile } from '@/hooks/useProfile'
import { Progress } from '@/components/ui/StudentProgress'
import { PixelSprite } from '@/components/ui/PixelSprite'
export function GameHUD() {
  const profile = useProfile()
  const xp = profile?.xp ?? 0
  return <div className="flex items-center gap-2" aria-label="Game HUD">
    <PixelSprite avatarId={profile?.avatarId} className="hidden h-10 w-10 sm:block" />
    <div className="w-24 sm:w-36"><div className="mb-1 flex justify-between text-[10px]"><span className="pixel-font text-ink">LV. {profile?.level ?? 1}</span><span className="text-muted" data-testid="hud-xp">{xp % 200}/200 XP</span></div><Progress value={(xp % 200)/2} /></div>
    <span className="flex items-center gap-1 text-xs font-bold text-warning" title="Daily streak"><Flame className="h-4 w-4" />{profile?.streak ?? 0}<span className="hidden sm:inline">hari</span></span>
  </div>
}
