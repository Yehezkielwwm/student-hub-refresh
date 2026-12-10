import Papa from 'papaparse'
import type { Weekday } from '@/types/models'
export const SCHEDULE_TEMPLATE = 'day,start_time,end_time,subject,room\nMonday,08:00,09:30,Matematika,R-201\nTuesday,10:00,11:30,Informatika,Lab Komputer\n'
export interface CsvScheduleRow { line: number; day: string; weekday: Weekday | undefined; startTime: string; endTime: string; subject: string; room: string; error: string }
const DAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday']
const REQUIRED = ['day','start_time','end_time','subject','room']
function normalizeDay(value: string): Weekday | undefined {
 const day = value.trim().toLowerCase()
 const n = /^[1-7]$/.test(day) ? Number(day)%7 : DAYS.indexOf(day)
 return n >= 0 && n <= 6 ? n as Weekday : undefined
}
export function parseScheduleCsv(text: string): { rows: CsvScheduleRow[]; error: string } {
 const result = Papa.parse<string[]>(text.replace(/^\uFEFF/,''), { skipEmptyLines: 'greedy' })
 const [head,...data] = result.data
 const headers = head?.map(v => v.trim().toLowerCase()) ?? []
 if (REQUIRED.some(h => !headers.includes(h))) return { rows: [], error: 'Header wajib: day,start_time,end_time,subject,room' }
 if (result.errors.length) return { rows: [], error: 'CSV tidak valid. Periksa tanda kutip dan pemisah koma.' }
 const get = (row: string[], key: string) => (row[headers.indexOf(key)] ?? '').trim()
 const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/
 const rows = data.map((row,i) => {
  const day = get(row,'day'), weekday = normalizeDay(day), startTime=get(row,'start_time'),endTime=get(row,'end_time'),subject=get(row,'subject'),room=get(row,'room')
  const error = row.length !== headers.length ? 'Jumlah kolom tidak sesuai header.' : weekday === undefined ? 'Hari tidak valid.' : !time.test(startTime) || !time.test(endTime) ? 'Jam harus HH:mm (00:00–23:59).' : endTime <= startTime ? 'Jam selesai harus setelah jam mulai.' : !subject ? 'Mata pelajaran wajib diisi.' : ''
  return { line:i+2,day,weekday,startTime,endTime,subject,room,error }
 })
 return { rows,error: rows.length ? '' : 'Tambahkan minimal satu baris jadwal.' }
}
