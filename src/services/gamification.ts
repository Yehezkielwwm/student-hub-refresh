import { db, createDefaultProfile } from '@/db'
import { getZonedParts } from '@/lib/time'
import { toast } from '@/stores/toast-store'
import type { Priority } from '@/types/models'
export function questReward(priority: Priority) { return priority === 'high' ? 50 : 25 }
export function levelForXp(xp: number) { return Math.floor(Math.max(0, xp) / 200) + 1 }
export function nextStreak(streak: number, last: string | undefined, today: string) {
 if (last === today) return streak
 const yesterday = new Date(`${today}T12:00:00Z`); yesterday.setUTCDate(yesterday.getUTCDate()-1)
 return last === yesterday.toISOString().slice(0,10) ? streak + 1 : 1
}
// Caller includes profile in its assignment transaction; rewards and status commit together.
export async function changeQuestXp(delta: number) {
 const p = await db.profile.get('me') ?? createDefaultProfile()
 const xp = Math.max(0, (p.xp ?? 0) + delta)
 const level = levelForXp(xp)
 const today = getZonedParts(new Date(), p.prefs.timezone).dateISO
 await db.profile.put({ ...p, xp, level, streak: delta > 0 ? nextStreak(p.streak ?? 0,p.lastActiveDate,today) : p.streak ?? 0, ...(delta > 0 ? { lastActiveDate: today } : {}), updatedAt: new Date().toISOString() })
 return level > (p.level ?? 1) ? level : 0
}
export function notifyLevel(level: number) { if (level) toast.success(`LEVEL UP! Kamu mencapai Level ${level}!`) }
