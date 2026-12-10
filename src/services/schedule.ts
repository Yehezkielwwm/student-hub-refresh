import { db } from '@/db'
import type { NewScheduleInput, ScheduleSlot } from '@/types/models'
import { toMinutes } from '@/lib/time'
import { nowISO, uid } from '@/lib/utils'

function validate(input: NewScheduleInput) {
  if (!input.subjectId) throw new Error('Pilih mata pelajaran terlebih dahulu.')
  if (toMinutes(input.endTime) <= toMinutes(input.startTime)) {
    throw new Error('Jam selesai harus lebih lambat dari jam mulai.')
  }
}

export async function findOverlappingSlot(input: NewScheduleInput, excludeId?: string) {
  const slots = await db.schedule.where('weekday').equals(input.weekday).toArray()
  const start = toMinutes(input.startTime)
  const end = toMinutes(input.endTime)
  return slots.find((slot) => {
    if (slot.id === excludeId) return false
    const slotStart = toMinutes(slot.startTime)
    const slotEnd = toMinutes(slot.endTime)
    return start < slotEnd && end > slotStart
  })
}

export async function createScheduleSlot(input: NewScheduleInput): Promise<string> {
  validate(input)
  const timestamp = nowISO()
  const id = uid()
  await db.schedule.add({
    id,
    subjectId: input.subjectId,
    weekday: input.weekday,
    startTime: input.startTime,
    endTime: input.endTime,
    room: input.room?.trim() || undefined,
    createdAt: timestamp,
    updatedAt: timestamp,
  })
  return id
}

export async function updateScheduleSlot(id: string, input: NewScheduleInput) {
  validate(input)
  await db.schedule.update(id, {
    subjectId: input.subjectId,
    weekday: input.weekday,
    startTime: input.startTime,
    endTime: input.endTime,
    room: input.room?.trim() || undefined,
    updatedAt: nowISO(),
  })
}

export async function deleteScheduleSlot(id: string) {
  await db.schedule.delete(id)
}

export function sortSlots(slots: ScheduleSlot[]) {
  return [...slots].sort((a, b) => {
    if (a.weekday !== b.weekday) return a.weekday - b.weekday
    return toMinutes(a.startTime) - toMinutes(b.startTime)
  })
}

export async function importScheduleFromCsv(text: string) {
  const { parseScheduleCsv } = await import('@/lib/schedule-csv')
  const { SUBJECT_COLORS } = await import('@/lib/constants')
  const parsed = parseScheduleCsv(text)
  if (parsed.error || parsed.rows.some(row => row.error)) throw new Error(parsed.error || 'Perbaiki semua baris yang tidak valid sebelum import.')
  return db.transaction('rw', db.subjects, db.schedule, async () => {
    const subjects = await db.subjects.toArray()
    const byName = new Map(subjects.map(s => [s.name.trim().toLowerCase(),s.id]))
    const existing = await db.schedule.toArray()
    const created: ScheduleSlot[] = []
    let newSubjects = 0
    for (const row of parsed.rows) {
      if (row.weekday === undefined) throw new Error('Hari tidak valid.')
      const overlap = [...existing,...created].some(s => s.weekday === row.weekday && row.startTime < s.endTime && row.endTime > s.startTime)
      if (overlap) throw new Error(`Baris ${row.line}: jadwal bentrok. Tidak ada data yang diubah.`)
      const key = row.subject.trim().toLowerCase()
      let subjectId = byName.get(key)
      const timestamp = nowISO()
      if (!subjectId) {
        subjectId = uid()
        await db.subjects.add({ id:subjectId,name:row.subject,color:SUBJECT_COLORS[(subjects.length+newSubjects)%SUBJECT_COLORS.length] ?? 'var(--accent)',description:'',createdAt:timestamp,updatedAt:timestamp })
        byName.set(key,subjectId);newSubjects++
      }
      created.push({ id:uid(),subjectId,weekday:row.weekday,startTime:row.startTime,endTime:row.endTime,...(row.room ? { room:row.room } : {}),createdAt:timestamp,updatedAt:timestamp })
    }
    await db.schedule.bulkAdd(created)
    return { schedules:created.length, subjects:newSubjects }
  })
}
