# ERD & Table Specification

Entities:
1. users
   - id (PK) - serial
   - email - varchar, unique, not null
   - password_hash - varchar, not null
   - full_name - varchar
   - role - varchar (user/admin)
   - created_at, updated_at - timestamps

2. contents
   - id (PK) - serial
   - title - varchar, not null
   - slug - varchar, unique, not null
   - body - text
   - status - varchar (draft/published)
   - meta - jsonb
   - author_id - FK -> users.id
   - created_at, updated_at

Relationships:
- users (1) --- (M) contents (author_id)

Notes:
- index on contents.title and slug for faster search.
- Use full text search or external search (e.g. pg_trgm) for production if needed.
