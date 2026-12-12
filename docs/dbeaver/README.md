# KyConnect schema — open in DBeaver

## Option A (fastest): open the SQLite database

File: `kyconnect.db` (72 tables + foreign keys)

1. Open **DBeaver**
2. **Database → New Database Connection → SQLite**
3. Path: browse to  
   `chari/Kyconnect/docs/dbeaver/kyconnect.db`
4. **Finish** / **Connect**
5. Expand connection → **Tables**
6. Select all tables (or the schema) → right‑click → **View Diagram**  
   (or **ER Diagram**)

You can now review entities, columns, and FK lines in DBeaver’s ER viewer.

---

## Option B: PostgreSQL SQL script

File: `kyconnect_schema_postgres.sql`

1. Connect to a PostgreSQL instance in DBeaver
2. Open the SQL file → **Execute SQL Script**
3. Refresh → schema **`kyconnect`**
4. Right‑click schema **`kyconnect`** → **View Diagram**

---

## Files

| File | Purpose |
|---|---|
| `kyconnect.db` | Ready SQLite DB for DBeaver |
| `kyconnect_schema_sqlite.sql` | SQLite DDL source |
| `kyconnect_schema_postgres.sql` | PostgreSQL DDL (`CREATE SCHEMA kyconnect`) |
