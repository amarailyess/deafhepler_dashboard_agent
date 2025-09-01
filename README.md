# DeafHelper Dashboard (minimal)

This repository contains a minimal Express.js based admin dashboard to manage "services" and "terms" as described in `description.md`.

Features implemented:
- CRUD for services (title, description, image, video)
- CRUD for terms (title, description, image)
- File uploads stored in `public/uploads`
- Lightweight SQLite DB at `data/dashboard.db`

How to run (Windows PowerShell):

```powershell
cd c:\deafhelper\dashboard
npm install
npm start
```

Open http://localhost:3000 in your browser.

Notes:
- This is a minimal starter. Authentication, RBAC, validations, search, CSV export, and cloud storage (GCP/AWS) are left for next steps.
