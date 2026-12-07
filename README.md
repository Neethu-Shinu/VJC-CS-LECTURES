# VJC LECTURES — Faculty Curriculum Management System
Static site (HTML5, CSS3, vanilla JS, JSON). No build, no backend.

## Run locally
Browsers block `fetch()` on `file://`, so serve over HTTP: VS Code **Live Server** → "Go Live", or `python -m http.server` in this folder, then open http://localhost:8000.

## Structure
`index/subjects/subject/archive/profile.html`, `css/style.css`, `js/config.js` (all faculty info), `js/app.js`, `assets/`, `materials/`.

## Customise
Edit `js/config.js`. Empty biography/expertise/research/publications/achievements/links stay hidden. Replace `assets/faculty-photo.jpg` and `assets/college-logo.png` with your own files (same names); until then a placeholder/no logo shows. Update `currentAcademicYear` each year — older years appear in the Archive automatically.

## Add a subject (year, branch, semester, modules)
1. Create `materials/<YEAR>/<BRANCH>/<SEM>/<subject-slug>/` with `subject.json`, `materials.json` and folders (`modules/module-01/`, `assignments/`, …).
2. Add an entry to `materials/academic-index.json`:
`{"id":"2027-2028-ec-s4-signals","academicYear":"2027-2028","branch":"EC","semester":"S4","name":"Signals","code":"","modules":5,"path":"materials/2027-2028/EC/S4/signals/"}`
3. In `subject.json` list modules: `{"id":"module-01","title":"Official title"}` (any number).
New years, branches and semesters appear in filters automatically.

## Add a material
Put the file in the subject folder, then add to `materials.json`:
`{"title":"Lecture 1","category":"Lecture Notes","module":"module-01","file":"modules/module-01/lecture1.pdf","description":"optional"}`
Omit `module` (or use `null`) for general resources. Previews: PDF, images, txt, md, py/c/cpp/java/js/sql (shown as plain text, never executed). Other types download.
Remove/rename: delete or rename the file and edit its `materials.json` entry.

## Troubleshooting
"Could not load data" → not served over HTTP, or invalid JSON (check commas) or wrong `path`. Missing file → check `file` path is relative to the subject folder.
