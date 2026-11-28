# Lessons

- 2026-11-28: never exec a script that deletes folders from stdin or another cwd; `__file__`-relative paths resolve wrong. Run the script file itself, or print and assert the destination before any rmtree (a stdin run of omxlabs/tools/sync_suite.py wiped this repo; it now refuses paths outside omxlabs).
