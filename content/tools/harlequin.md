---
license: MIT
language: Python
---

## Features
- Data catalog: Browse databases, schemas, tables, views and columns with their types.
- Query editor: Multiple tabs, autocomplete, syntax highlighting and formatting.
- Results viewer: Scrolls through large result sets, and exports to CSV, Parquet or JSON.
- DuckDB built in: Query CSV, Parquet and JSON files from disk with no setup.
- SQLite built in: Open any `.db` file with `-a sqlite`.
- Adapters: Plug-ins for Postgres, MySQL/MariaDB, ODBC and many community-maintained databases.
- Config profiles: Save connections in a config file, with environment variables for secrets.
- hsql: A companion CLI for scripts and agents, with read-only mode and timeouts.

## Strengths
- A proper SQL IDE that runs anywhere you have a terminal, including over SSH.
- With DuckDB, ad-hoc analysis of a pile of files takes seconds to set up.
- Themes, custom keybindings and a file browser for local and remote files.
- Actively maintained, with frequent releases.

## Watch out for
- Mainly maintained by one person, who has asked for more maintainers.
- Adapters are separate packages and must be installed into the same environment.
- The Homebrew formula is community-maintained and bundles several adapters, so it's larger.
- No visual query builder or ER diagrams; it's for people who write SQL.

## Alternatives
- DBeaver or DataGrip: Full GUI database IDEs.
- pgcli and litecli: Lighter REPLs with autocomplete for Postgres and SQLite.
- The DuckDB CLI: Fine for quick one-off queries.

## In depth
### Install

```bash
uv tool install harlequin
uv tool install 'harlequin[postgres,mysql]'   # with adapters
```

### Open things

```bash
harlequin                          # in-memory DuckDB
harlequin analytics.duckdb         # a DuckDB file
harlequin -a sqlite app.db         # a SQLite file
harlequin -a postgres "postgresql://user@localhost/mydb"
```

In DuckDB you can query files directly:

```sql
select status, count(*) from 'logs/*.parquet' group by all;
```

### hsql for scripts and agents

```bash
hsql -P dev -c "select * from users limit 10"
hsql --catalog-search customer_id
hsql --read-only --timeout 30 -P prod -c "select count(*) from orders"
```
