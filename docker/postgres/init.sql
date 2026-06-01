-- AetherRoom Database Initialization
-- This runs automatically when the PostgreSQL container starts for the first time.

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable pg_trgm for full-text search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- The actual schema is managed by Prisma migrations.
-- This file handles database-level setup only.

SELECT 'AetherRoom database initialized successfully.' AS status;
