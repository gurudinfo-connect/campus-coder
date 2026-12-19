# CampusCoder 10 — Fixed Course Catalogue

The visible catalogue ends at Django Framework. There are 20 original course cards. The full Python, SQL and Java handbooks have been moved into the earlier matching course cards (Python Complete Course, SQL and Databases, Full Stack Java Course); handbook lesson IDs and earlier course lessons remain intact. Earlier material appears after handbook chapters. The remaining catalogue entries are archived in SQLite to preserve old student history; they are inaccessible from all course/lesson/progress and management APIs. Staff can edit existing courses' lessons but cannot create additional course cards. The older seed files remain for migration compatibility. On restart the one-time catalogue migration is not repeated. Back up the old database and stop both servers before copying it to this version.

The following historical sections describe previous versions and their original catalogue counts; the V10 catalogue change above supersedes those counts and course-creation instructions. Ports and runtime requirements remain unchanged.

# CampusCoder 6 — HTML, CSS and SQL Interactive Learning

React / Vite frontend, Node.js backend, SQLite database and Capacitor configuration. The learning content is original CampusCoder material stored in the local database. W3Schools' public subject catalogue was used as a subject-coverage reference, not as a source of copied notes or exercises. No scraping, iframe embedding of external tutorial sites, or external tutorial buttons are required for the included chapters.

## Contents and scope

- 93 course entries: 76 standalone subjects and 17 existing learning tracks.
- 173 newly written standalone chapters, 74 previous standalone lessons (247 total), with 37 new practice exercises added to the old HTML/CSS/JavaScript lessons.
- 672 published lesson pages including reuse in tracks. Every seeded published lesson has notes and a practice exercise with a revealable solution. Many examples are snippets requiring their respective runtime or framework setup, not standalone programs. Browser playgrounds are provided only for selected web examples; other exercises are self-assessed, not automatically scored.
- The 441 remaining empty original outline records are retained as drafts, accessible in the staff content management area, not counted as published chapters. Tracks are restructured from selected local subject chapters. This is not a comprehensive end-to-end textbook or an exact reproduction of every W3Schools chapter or exercise. Less-developed subjects start with two or three original chapters. No new video library is bundled.
- Existing accounts and completed lesson IDs are preserved by the additive learning-v3 migration. Backup the database before upgrading. Demo credentials are local-only.

## Windows setup (PowerShell)

Install a supported Node.js version with node:sqlite (Node 22.16+; tested using 22.16). Extract the archive, open its CampusCoder_Rebuilt folder in VS Code, and open two terminals.

Backend:

```powershell
cd backend
Copy-Item .env.example .env
notepad .env
```

Set DEMO_MODE=1 for the local demonstration; keep PORT=8000 and HOST=127.0.0.1. Save the file, then:

```powershell
npm start
```

Frontend, from the project root in a new terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5175. The frontend proxies API requests to http://127.0.0.1:8000. The backend creates its data/campuscoder.sqlite database automatically. It uses built-in Node modules, so no backend npm install is needed. Check http://localhost:8000/api/health for API health.

Demo accounts (only when DEMO_MODE=1 and for local use):

| Role | Email | Password |
|---|---|---|
| Student | student@campuscoder.test | StudentDemo!2026 |
| Faculty | faculty@campuscoder.test | FacultyDemo!2026 |
| Administrator | admin@campuscoder.test | AdminDemo!2026 |

Do not deploy these demo credentials publicly.

## Upgrading a previous CampusCoder installation

1. Stop both servers and back up the entire old project, including backend/data/campuscoder.sqlite and any SQLite sidecar files if present.
2. Extract this archive into a new folder. Copy the old database and backend/.env into the corresponding new paths. If DB_PATH is configured, ensure it points at the intended copied database, not the original. Keep any custom frontend/.env settings as appropriate. Do not overwrite the new bundled JSON files with old data files.
3. Start the new backend. The idempotent migration adds chapters and preserves accounts/progress. Start the frontend as above.
4. Sign in and verify course counts and previously completed lessons. If migrating custom faculty content, verify it independently.

## Frontend and mobile

The course library, course overview, chapter navigator, previous/next controls, lesson notes, example panels, and progress tracking run inside CampusCoder. Each newly authored chapter has an embedded exercise with a revealable solution. Staff can create and edit courses and add approved video and material URLs. The app does not bundle new videos or automatically grade all exercises. Native Android/iOS setup requires Capacitor platform dependencies, native SDKs, and an API reachable by the device; no APK is bundled. For local web, use the provided ports.

## Validation performed

On Node 22.16, a fresh database was created; student sign-in, listing all 93 courses, fetching all 672 published lesson pages, notes/practice presence, marking progress, and staff route restrictions passed. Upgrade from the previous learning-v2 database preserved an existing completion record. Backend JavaScript and frontend JSX syntax checks passed. A full React dependency install/browser build, native mobile build, and execution of every educational example have not been verified in this environment.

## Curriculum editing

backend/data/learning-v3.json contains the original new subject lessons, track mappings and additions to legacy lessons. The versioned migration loads it once. Use the faculty/admin interface to update existing installed content; simply editing the JSON after migration does not reload it. Keep source-controlled curriculum migrations additive and preserve lesson IDs.

## HTML5 handbook update

The HTML standalone course (`html-tutorial`) now contains 111 ordered topics in nine sections, extracted from the supplied 50-page CC Learning HTML5 handbook. Its course overview includes the cover study instructions and course map. Topic content includes the handbook's examples, expected results, practices, eight milestone projects, 20-question quiz and answer key, six labs, capstone, interview preparation and technical lookup. The chapter headings and text were retained, with PDF page furniture removed and code escaped for safe display. The quiz is self-assessed; the handbook's example media files and practice endpoints are not bundled. Some examples require files, permissions, or a separate practice server. The handbook's Python static server command is preserved as instructional text, not an application dependency; use a different free port when CampusCoder's backend is running on 8000.

Migration `html-handbook-v1` runs automatically on first backend start. Old standalone HTML lessons and progress remain in the database as archived records. Completion is copied for unambiguous equivalent titles only; other old completion records are retained but do not count toward the revised course. Other courses and career tracks are unchanged. Back up your SQLite file before upgrading, and copy the old database into `backend/data/campuscoder.sqlite` before the first start if you want to retain accounts and progress. Do not copy a live database while the old server is running.

Tested: previous-version database upgrade, all 111 chapter API responses and their exact ordering, mapped completion preservation, unchanged other-course lesson counts, and idempotent restart. React JSX syntax checked; browser/native runtime not tested.

## Version 5: HTML5 and CSS interactive handbook courses

- HTML: 111 chapters from the supplied 50-page handbook; existing HTML lesson IDs and progress retained on upgrade.
- CSS: 135 topics from the supplied 87-page handbook, in nine ordered sections; previous CSS lesson rows are archived, and completion is transferred only for unique exact title matches.
- Both courses have separate editable HTML/CSS/JavaScript workspaces, a sandboxed output preview, practice tasks, handbook knowledge checks, and self-assessed quizzes (HTML 20, CSS 25). CSS's ten exercise solutions are from the handbook; the twelve HTML exercise examples are additional CampusCoder suggested solutions, not quoted from the handbook.
- CSS examples that only contain stylesheet rules use added sample HTML fixtures. The original source notes remain in the lesson. Exercises with local files, multiple documents, permissions, Sass, storage, or a backend may need to be completed locally. The embedded preview intentionally blocks external resources and real submissions. Some exercises are open-ended and use a manual completion checklist, not automated code grading.
- Edits, exercise checkmarks and quiz scores are page-local; the existing authenticated Mark lesson complete action persists progress. Existing other courses are unchanged.
- Upgrade: stop both servers and back up the old `backend/data/campuscoder.sqlite` (and WAL/SHM if present; preferably use a SQLite backup after clean shutdown). Copy the backed-up database and .env into the new project, but do not replace the bundled JSON data. Restart backend and frontend. Migrations run on startup; custom edits to the prior HTML handbook notes are replaced by the new source notes. Original CSS lesson rows are retained as archived records.
- Verified: migration from v4, all 246 HTML/CSS lesson API responses, exact HTML lesson ID and progress retention, other course lesson counts, Node syntax and JSX transpilation. Full browser/native testing not performed in this environment.


## Version 6: SQL & DBMS interactive handbook

- The standalone SQL course (library-48) now has 57 ordered chapter pages from the 60-page handbook: 2 setup lessons, 51 core lessons across 10 modules, 2 project/report lessons, final assessment and answer key. The first three source pages are included in the handbook overview. The MySQL and Oracle examples are preserved as instructional text, with PDF line breaks and page furniture normalized.
- The separate SQL workspace uses a fresh in-memory SQLite database for every Run SQL request, populated with the handbook's sample departments, students, courses and enrollments. It supports a limited SQL teaching subset; SQL scripts can include compatible data changes, table/view/index operations and transactions. Changes persist only within a single run. The original SQL and engine-specific behavior remain in the notes. SQLite adaptations are explicitly labeled; MySQL/Oracle-only syntax, privileges, stored procedures, sequences, triggers and certain functions need a separately configured native client. SQLite results may differ from MySQL/Oracle in data types and semantics.
- The authenticated API executes queries in a separate subprocess, limits time, script length, row output and concurrent runs, disables extensions and blocks file attachment and administrative operations. This is intended for a local college demonstration, not a hardened public multi-user SQL execution service. Do not expose it publicly without a separately sandboxed execution service and security review.
- The final assessment includes 10 theory and 5 SQL questions, answer reveal and a self-assessed score out of 50. Query edits, exercise completion and marks are page-local; lesson completion uses the existing persistent progress API.
- Migration sql-handbook-v1 archives old standalone SQL lessons, preserves old rows and transfers exact-title completions. HTML/CSS and other courses/tracks are unchanged. Back up the database and copy it before starting the new backend.
- Verified on Node 22.16: upgrade from v5, all 57 chapter APIs, other course counts, HTML completion, authenticated SQL endpoint, sample results and rollback, denied ATTACH/PRAGMA and absent users table. All 51 supplied SQL workspace starter scripts were exercised: 50 completed and the invalid foreign-key insert intentionally returned a constraint error. JSX transpilation passed. Full React runtime/mobile builds, native MySQL/Oracle execution and production security testing are not verified.

## Version 7: JavaScript interactive handbook

- The standalone JavaScript course (`javascript-tutorial`) contains 57 chapter pages from the 60-page supplied handbook: 1 setup page, 49 ordered lessons in five groups, 3 applied labs, 2 capstone pages, 1 assessment and 1 answer-key page. Cover and course map appear in the course overview. Notes, code, expected results, exercises, solutions and best-practice text are extracted from the supplied PDF and formatted for the application.
- 55 chapter pages have editable example workspaces and practice tasks. All 49 core exercises have the original handbook solution. The final assessment includes 20 questions and a self-assessed score. Exercise edits and scores are page-local; lesson completion persists through the existing API.
- JavaScript workspaces open on the JavaScript tab and capture console logs, warnings, errors, assertions and asynchronous rejections inside an opaque sandboxed iframe. External network connections, real submissions and same-origin storage are intentionally unavailable. Data URLs supply offline JSON fixtures for the Fetch and AJAX previews. External script and dashboard previews combine separate files; the module preview is an explicitly labeled single-file adaptation. Temporal support depends on the browser; storage and history examples may behave differently in the sandbox. Open-ended exercises are self-checked, not automatically graded.
- `javascript-labs/` contains separate runnable local files for setup, external scripts, Fetch, AJAX, modules, Fetch/filter and the dashboard. To run the actual HTTP examples, open a separate terminal in the relevant lab directory and use a static server on port 8080 (e.g. `python -m http.server 8080` if Python is available, or another trusted static server). Python is not an application dependency. Do not expose the demo to the public Internet; arbitrary learner scripts may cause a browser tab to hang, and preview isolation is not a hardened public code-execution service.
- Migration `javascript-handbook-v1` archives old standalone JavaScript lessons and keeps their progress records; it transfers progress only for unique exact-title matches. HTML, CSS, SQL, other subjects and career tracks remain unchanged. Back up the stopped database before upgrading. Existing frontend/backend ports remain 5175/8000.
- Verified: upgrade from v6, all 57 JavaScript chapter API responses against the extracted content and practice data, unchanged counts/IDs for the 92 other courses, HTML completion preservation, idempotent restart and new JS completion persistence. All 55 starter JavaScript scripts parsed; JSX transpilation passed. Selected isolated preview documents were exercised in Chromium (console, DOM click, timers, offline Fetch/AJAX, module adaptation, Canvas example, Fetch/filter lab and dashboard completion). The full React application and native mobile build were not run; examples involving native permissions, real network or persistence require separate local testing.

## Version 8 — Python handbook

Python (library-29) now contains 37 chapter pages from the 40-page supplied handbook: 30 core chapter pages (24 syllabus lessons, with seven sections for functions), setup, two labs, two capstone pages and assessment/answers. Original text and code are stored in `backend/data/python-handbook.json`. Existing Python rows are archived, and uniquely matching completion titles are migrated. Other courses are unchanged. Back up the SQLite database before updating.

The Python editor uses Pyodide 0.27.7 in a worker created from a sandboxed opaque-origin iframe. It does not send student code to the Node.js server. The first runtime load needs access to `https://cdn.jsdelivr.net/pyodide/v0.27.7/full/`. Supply one stdin value per line before running. Stop/timeout removes the worker; each run starts fresh and file writes are virtual. Native multithreading requires local CPython; use Download .py or the bundled `python-labs/` scripts. The capstone's second workspace includes both parts of the script. No Django or Python backend is added. Browser runtime loading is not validated in an offline environment; the 35 supplied starter scripts were executed under local CPython. Assessments are self-graded and editor changes are temporary.

## Version 9 — Java handbook

Java now includes 143 chapter pages: 138 topics across 14 original syllabus modules, JDK setup, two capstone pages, a 20-question assessment and answer key. The 140 practice tasks retain the handbook prompts and self-check solutions. The previous five handbook courses are unchanged. `java-labs/` has 141 independent Main.java starter files (including setup and two complete capstone workspaces). Each lesson includes the original snippet and expected console output, plus an editable complete source file. Quiz grading remains self-assessed; exercise edits are temporary. Video lessons are text-based plans, not supplied video assets.

### Java practice: local JDK (default)

Install JDK 17 or later (21 recommended). From a separate practice directory, download Main.java from the lesson editor or open one of the folders in `java-labs/`. Verify `java -version` and `javac -version`. Run:

```powershell
javac --release 17 Main.java
java Main
```

Use a separate directory for each lesson, and do not execute code you do not trust. Expected output in the app is the handbook's answer, not simulated execution of modified code.

### Optional in-app Java compiler (local demonstration only)

Requires Docker running Linux containers. Download the image explicitly:

```powershell
docker pull eclipse-temurin:21-jdk
```

In `backend/.env` set `DEMO_MODE=1`, `HOST=127.0.0.1`, `JAVA_PRACTICE_DOCKER=1`, and restart the backend. The Compile & run control then submits code and standard input to a fresh restricted container. It uses no host mounts or network, a read-only root filesystem, temporary working directories, resource/time/output limits, and a non-root account. It does not directly execute student Java on the Node.js host. Docker runtime integration could not be tested in the build environment; use local JDK mode if unavailable. Do not expose this demo runner publicly. A production runner requires separately hardened infrastructure, per-user quotas and operational security review. Container files are ephemeral and external-network examples cannot work in this mode.

Back up the previous SQLite database before upgrading. Java handbook migration archives previous standalone Java lessons and copies completion for exact unique title matches; other courses and existing progress records are kept.

## V11 — React and Next.js curriculum
- 68 original in-app chapters: React/ES6/JSX/forms/routing/styling/hooks, code-completion exercises, 20-question self-assessment, dashboard capstone and five introductory Next.js chapters. These are independently written lessons, not verbatim W3Schools content. No external tutorial redirects.
- Existing 20-course catalogue remains fixed with Django last. React's previous lesson rows are archived, matching-title completion is copied, and other courses retain IDs. New React chapters use sequence numbers in the existing source-order columns (not PDF pages).
- Install frontend dependencies with `npm install`. `npm run dev` and `npm run build` automatically generate the React preview runtime from local dependencies. The preview uses Babel for JSX and React 19 in a sandboxed iframe without same-origin permission and with a restrictive CSP. It is intended for trusted local practice; infinite loops can still hang the browser. No student source is sent to the backend. React Router uses MemoryRouter. Next.js, Sass, CSS Modules and external import examples need a separate local project; notes include commands. `react-labs/` contains standalone React App.jsx files.
- All course reading pages share the improved chapter navigation, progress indicator and example layout. Original six handbooks are unchanged. Other courses have their existing content, not newly expanded end-to-end curricula. React exercises and quiz results are temporary; completion persists. No accredited certificate or video files are supplied.
- npm registry access was unavailable in the build environment, so the Vite build and actual React preview were not tested here. Run npm install and test locally before presenting.


## Version 12.0 — permanent catalogue boundary
The published catalogue is an explicit list of 20 course slugs, ending in Django Framework. Every backend start repairs archived flags; all course and lesson API access uses the published_courses view, and the frontend independently filters and orders returned cards. Historical extra-course records and progress are preserved in SQLite but no longer published. Stop old backend AND frontend processes before running this version. Verify http://localhost:8000/api/health returns version 12.0 and publishedCourses 20. Back up the database before upgrading; do not delete it to fix the catalogue.
