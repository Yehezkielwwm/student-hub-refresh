# Student Hub — Semi-Pixel RPG Edition

Imported from the supplied Student-Hub-main archive. Feature, service, model, and Dexie modules are retained; routing and browser initialization are adapted to the Lovable TanStack Start host. The original GitHub Pages workflow is not the deployment target of this project.

## Local data

All academic records, file bytes, preferences, XP and companions stay in the browser's `student-hub` IndexedDB database. No Cloud database, account system, or external OCR is used. Data belongs to its browser and website origin: a ZIP of source code does not include records from the original deployed site's IndexedDB.

To transfer existing data, open the original website → Settings → Export backup (JSON). Open this website → Settings → Import backup → Pulihkan data. Backups include uploaded files and profile pictures. Restore replaces this origin's current data; keep a backup before restoring. Legacy profiles receive RPG defaults without clearing records.

## Updates

- Shared semi-pixel components, light/dark themes, four selectable companions and HUD.
- Completing normal/low quests earns 25 XP; high priority earns 50 XP. Each 200 XP gains a level. Reopening reverses the actual recorded award; legacy completed records never deduct unearned XP.
- Daily completion streak follows the selected profile timezone.
- Schedule import accepts file or pasted CSV, validates rows, creates missing subjects case-insensitively, and imports in a single transaction. Overlaps reject the whole import to retain the existing scheduling rule.
- Original schedules, subjects, assignments, files/folders, reminders, analytics, settings and JSON backup workflows are preserved.

## Development

`bun install`, then `bun run dev`. The supported host handles production builds.

## Tests

`bunx vitest run src/test/student-rules.test.ts src/test/app-routing.test.tsx --maxWorkers=2`

Manual browser verification covered schedule import, assignment completion/reversal and refresh persistence, Dashboard completion, detail routes, file upload, reminder creation, backup export/restore including file bytes, light/dark themes, and desktop/mobile layouts. Existing user records and production domain cutover remain pending until the original site's backup is supplied/restored and the project is published.
