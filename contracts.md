# API Contracts (Frontend ↔ Backend)

Scope: Replace src/mock/mock.js with Mongo-backed APIs. All routes prefixed with /api. Frontend must use process.env.REACT_APP_BACKEND_URL.

Base URL: ${REACT_APP_BACKEND_URL}/api

Entities
- Hero
  - GET /hero → 200 { name, tagline, roles[], ctaPrimary{label,target}, ctaSecondary{label,target} }
- Skills
  - GET /skills → 200 [ { key, title, items: [ { name, level } ], notes } ]
- Projects
  - GET /projects → 200 [ { id, title, summary, tags[], color, details, links? { github?, live? } } ]
- Gallery
  - GET /gallery → 200 [ { id, title, tone, category } ]
- Contact
  - POST /contact body: { name, email, message, interest } → 201 { id, name, email, message, interest, createdAt }

Notes
- Seed-on-first-request: If collections are empty, backend seeds defaults matching Aman’s brief so the app is not hollow.
- Colors: Use Bigfish palette (pink/purple/blue) for projects.
- Error handling: 4xx for validation; 5xx for DB errors; return {detail} message.

Frontend Integration Plan
- Create src/lib/api.js with axios helpers using REACT_APP_BACKEND_URL.
- Update Home.jsx: replace mock imports with API calls; preserve UI/UX and animations.
- Contact form: replace localStorage mock with POST /contact; show success/error toast.
- Layout: set GitHub URL.

Testing
- Backend first via deep_testing_backend_v2: hero, skills, projects, gallery (GET) and contact (POST).
- Then frontend tests on nav, animated hero roles, tabs interaction, project dialog, contact submission toast.