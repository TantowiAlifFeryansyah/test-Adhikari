# Node.js JWT + Postgres API

Includes:

- Authentication management (Register, Login) with JWT
- Content Management: list (search + paginate), CRUD
- Postgres as database
- Knex for DB connection (no migrations shipped, simple SQL file provided)
- OpenAPI (openapi.yaml)

How to use:

1. Copy `.env.example` to `.env` and update values.
2. Install dependencies: `npm install`
3. Create database and run the SQL script in `db/schema.sql` to create tables:
   `psql -h $DB_HOST -U $DB_USER -d $DB_NAME -f db/schema.sql`
4. Start server:
   `npm run dev` (requires nodemon) or `npm start`
5. API runs on `http://localhost:4000`

Files of interest:

- index.js (app bootstrap)
- app.js (express app)
- routes/auth.js
- routes/content.js
- controllers/\*
- db/knex.js
- db/schema.sql
- openapi.yaml (API documentation)

Create JWT Secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
