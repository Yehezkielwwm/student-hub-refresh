import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db, ensureDatabase, createDefaultProfile, clearAllData } from '@/db'
import { createAssignment, setAssignmentStatus, updateAssignment } from '@/services/assignments'
import { questReward, levelForXp, nextStreak } from '@/services/gamification'
import { importScheduleFromCsv } from '@/services/schedule'
import { useToastStore } from '@/stores/toast-store'
import { parseScheduleCsv } from '@/lib/schedule-csv'
const base = { title:'Latihan',subjectId:'math',dueDate:'2026-12-12',dueTime:'10:00',priority:'medium' as const,status:'not_started' as const }
const csv = 'day,start_time,end_time,subject,room\nMonday,08:00,09:00,Matematika,A\nTuesday,08:00,09:00,Fisika,B\n3,08:00,09:00,matematika,C\nThursday,08:00,09:00,Kimia,D\n7,08:00,09:00,Biologi,E'
beforeEach(async () => { await clearAllData(); await db.subjects.clear();await db.schedule.clear();await db.assignments.clear() })
describe('Quest rules', () => {
 it('rewards normal and low priority 25 XP',()=>{expect(questReward('medium')).toBe(25);expect(questReward('low')).toBe(25)})
 it('rewards high priority 50 XP',()=>{expect(questReward('high')).toBe(50)})
 it('gains one level each 200 XP',()=>{expect(levelForXp(199)).toBe(1);expect(levelForXp(200)).toBe(2);expect(levelForXp(400)).toBe(3)})
 it('preserves old profiles while filling RPG defaults',async()=>{const old=createDefaultProfile();delete old.xp;delete old.level;delete old.streak;delete old.avatarId;old.name='Wisnu';await db.profile.put(old);await ensureDatabase();expect(await db.profile.get('me')).toMatchObject({name:'Wisnu',xp:0,level:1,streak:0,avatarId:'scholar-cat'})})
 it('persists XP on completion and reverses it without farming',async()=>{const id=await createAssignment(base);await setAssignmentStatus(id,'completed');await setAssignmentStatus(id,'completed');expect((await db.profile.get('me'))?.xp).toBe(25);await setAssignmentStatus(id,'in_progress');expect((await db.profile.get('me'))?.xp).toBe(0);await setAssignmentStatus(id,'completed');expect((await db.profile.get('me'))?.xp).toBe(25)})
 it('reverses original award even after changing priority',async()=>{const id=await createAssignment({...base,priority:'high',status:'completed'});await updateAssignment(id,{...base,priority:'low',status:'completed'});await setAssignmentStatus(id,'in_progress');expect((await db.profile.get('me'))?.xp).toBe(0)})
 it('persists level two and notifies on reaching 200 XP',async()=>{await db.profile.update('me',{xp:150,level:1});useToastStore.setState({toasts:[]});await createAssignment({...base,priority:'high',status:'completed'});expect(await db.profile.get('me')).toMatchObject({xp:200,level:2});expect(useToastStore.getState().toasts.length).toBe(1)})
 it('does not deduct legacy completed tasks which never awarded XP',async()=>{await db.profile.update('me',{xp:50});const id=await createAssignment(base);await db.assignments.update(id,{status:'completed'});await setAssignmentStatus(id,'in_progress');expect((await db.profile.get('me'))?.xp).toBe(50)})
 it('increments streak once per consecutive day and resets after a gap',()=>{expect(nextStreak(2,'2026-12-09','2026-12-10')).toBe(3);expect(nextStreak(3,'2026-12-10','2026-12-10')).toBe(3);expect(nextStreak(3,'2026-12-08','2026-12-10')).toBe(1)})
})
describe('Schedule CSV rules',()=>{
 it('imports 5 rows and automatically creates missing subjects case-insensitively',async()=>{expect(await importScheduleFromCsv(csv)).toEqual({schedules:5,subjects:4});expect(await db.schedule.count()).toBe(5);expect(await db.subjects.count()).toBe(4);expect((await db.schedule.toArray()).find(s=>s.weekday===0)?.startTime).toBe('08:00')})
 it('rejects invalid hours and days before any write',async()=>{const bad='day,start_time,end_time,subject,room\nWrong,25:00,26:00,Math,A';expect(parseScheduleCsv(bad).rows[0]?.error).not.toBe('');await expect(importScheduleFromCsv(bad)).rejects.toThrow();expect(await db.schedule.count()).toBe(0)})
 it('supports quoted subject names and case-insensitive headers',()=>{const p=parseScheduleCsv('DAY,START_TIME,END_TIME,SUBJECT,ROOM\nMonday,08:00,09:00,"Art, Design",');expect(p.rows[0]).toMatchObject({subject:'Art, Design',weekday:1,error:''})})
 it('rolls back all rows and subjects when schedules overlap',async()=>{await expect(importScheduleFromCsv(csv+'\nMonday,08:30,09:30,New,A')).rejects.toThrow();expect(await db.schedule.count()).toBe(0);expect(await db.subjects.count()).toBe(0)})
})
