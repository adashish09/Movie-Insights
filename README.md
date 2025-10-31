# Movie Insights Dashboard + ML

## Overview
Full-stack project:
- MySQL (database)
- Node/Express (backend API)
- React (frontend)
- Python/Flask (ML prediction service)

## Quick start

### 1. Database
1. Run `database/schema.sql` and `database/sample-data.sql` in MySQL Workbench or `mysql` CLI.
2. Ensure DB `movie_insights` exists.

### 2. Backend
```bash
cd backend
npm install
# set env vars DB_PASSWORD (optional) or edit backend/db.js
node server.js
